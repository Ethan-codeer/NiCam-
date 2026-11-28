import { describe, expect, it } from 'vitest';
import { cameras, type Camera, type SpecGroup } from './data';
import { areEqualComparisonValues, buildSpecificationComparison, filterSpecificationComparison, isEqualSpecificationRow } from './comparisonModel';
const camera = (id: string, specGroups: SpecGroup[]): Camera => ({ ...cameras[0], id, specGroups });
const group = (title: string, labels: [string, string, string?][]): SpecGroup => ({ id: title, title, rows: labels.map(([label, value, condition], i) => ({ label, value, condition, sourceUrl: `https://example.org/${title}/${i}` })) });
const flat = (selected: Camera[]) => buildSpecificationComparison(selected).flatMap(item => item.rows);

describe('complete specification comparison union', () => {
  it('aligns verified semantic aliases across Nikon, Canon and Sony', () => {
    const rows = flat([
      camera('nikon', [group('传感器与图像', [['类型', 'CMOS'], ['有效像素', '24 MP']]), group('取景系统', [['视野率', '100%']]), group('拍摄驱动', [['连拍速度', '10 fps']])]),
      camera('canon', [group('传感器', [['类型', 'CMOS'], ['有效像素', '24 MP']]), group('取景器', [['视野覆盖率', '100%']]), group('拍摄性能', [['连续拍摄', '10 fps']])]),
      camera('sony', [group('传感器', [['传感器类型', 'CMOS'], ['有效像素', '24 MP']]), group('电子取景器', [['取景视野率', '100%']]), group('连拍与驱动', [['最高连拍速度', '10 fps']])]),
    ]);
    expect(rows).toHaveLength(4);
    expect(rows.every(row => row.cells.every(Boolean))).toBe(true);
    expect(rows.every(isEqualSpecificationRow)).toBe(true);
    expect(rows.find(row => row.label === '取景视野率')?.cells.map(cell => cell?.originalLabel)).toEqual(['视野率', '视野覆盖率', '取景视野率']);
  });

  it('keeps photo and video, generic types, and repeated source fields independent', () => {
    const selected = [camera('a', [group('照片记录', [['记录格式', 'JPEG']]), group('视频记录', [['记录格式', 'XAVC'], ['感光度', '100–12800']]), group('曝光与测光', [['感光度', '100–51200']]), group('快门', [['类型', '机械'], ['类型', '电子']]), group('传感器', [['类型', 'CMOS']])]), camera('b', [group('快门', [['快门类型', '机械']]), group('视频', [['视频格式', 'XAVC']])])];
    const rows = flat(selected);
    expect(rows).toHaveLength(7);
    expect(rows.find(row => row.label === '照片文件格式')?.cells[1]).toBeNull();
    expect(rows.find(row => row.label === '视频文件格式')?.cells.map(cell => cell?.value)).toEqual(['XAVC', 'XAVC']);
    expect(rows.filter(row => row.label.includes('感光度'))).toHaveLength(2);
    expect(rows.filter(row => row.label === '快门类型')).toHaveLength(2);
    expect(rows.find(row => row.cells[0]?.value === '电子')?.cells[1]).toBeNull();
    expect(rows.find(row => row.label === '传感器类型')?.cells[0]?.value).toBe('CMOS');
  });

  it('does not equate ambiguous catch-all labels merely because their values match', () => {
    const rows = flat([camera('a', [group('拍摄与视频', [['其他功能', '支持']])]), camera('b', [group('拍摄与视频', [['其他功能', '支持']])])]);
    expect(rows).toHaveLength(2);
    expect(rows.every(row => row.cells.filter(Boolean).length === 1)).toBe(true);
    expect(rows.every(row => !isEqualSpecificationRow(row))).toBe(true);
  });

  it('normalizes explicit pixel units and formatting while retaining uncertainty', () => {
    expect(areEqualComparisonValues(['24 MP', '2400 万像素', '24百万像素'])).toBe(true);
    expect(areEqualComparisonValues(['100 mm', '100mm'])).toBe(true);
    expect(areEqualComparisonValues(['约24MP', '24MP'])).toBe(false);
    expect(areEqualComparisonValues(['24MP（裁切）', '2400万像素'])).toBe(false);
    expect(areEqualComparisonValues(['—', '—'])).toBe(false);
    expect(areEqualComparisonValues(['待核实', '待核实'])).toBe(false);
  });

  it('hides only fully populated known rows with matching values and conditions', () => {
    const selected = ['a', 'b', 'c'].map((id, i) => camera(id, [group('曝光与测光', [
      ['曝光补偿', i === 2 ? '± ３ EV' : '±3EV'],
      ['测光范围', '0–20 EV', i === 2 ? 'ISO 200' : 'ISO100'],
      ['感光度', '未知'],
      ...(i === 2 ? [] : [['特殊模式', '支持']] as [string, string][]),
    ])]));
    const groups = buildSpecificationComparison(selected);
    expect(isEqualSpecificationRow(groups[0].rows[0])).toBe(true);
    expect(isEqualSpecificationRow(groups[0].rows[1])).toBe(false);
    expect(filterSpecificationComparison(groups, '', true).flatMap(item => item.rows).map(row => row.label)).toEqual(['测光范围', '感光度', '特殊模式']);
    expect(filterSpecificationComparison(groups, 'ISO 200', false)[0].rows).toHaveLength(1);
    expect(filterSpecificationComparison(groups, 'does not match', false)).toEqual([]);
  });

  it('retains test qualifiers embedded in labels and every per-cell source', () => {
    const rows = flat([camera('a', [group('自动对焦', [['对焦检测范围 (ISO 100, f/1.2)', '-6 EV']])]), camera('b', [group('对焦系统', [['对焦工作范围', '-6 EV', 'ISO 100, f/2.0']])])]);
    expect(rows).toHaveLength(1);
    expect(rows[0].cells[0]?.condition).toContain('ISO 100, f/1.2');
    expect(rows[0].cells[1]?.condition).toContain('f/2.0');
    expect(rows[0].cells.every(cell => cell?.sourceUrl.startsWith('https://example.org/'))).toBe(true);
    expect(isEqualSpecificationRow(rows[0])).toBe(false);
  });

  it('preserves all original rows without dropping unmatched fields across the live catalog', () => {
    for (let start = 0; start < cameras.length; start += 3) {
      const selected = cameras.slice(start, start + 3);
      const cells = flat(selected).flatMap(row => row.cells.filter(Boolean));
      const sourceCount = selected.reduce((sum, item) => sum + (item.specGroups ?? []).reduce((count, item) => count + item.rows.length, 0), 0);
      expect(cells.length).toBe(sourceCount);
      for (const item of selected) for (const sourceGroup of item.specGroups ?? []) for (const sourceRow of sourceGroup.rows) {
        expect(cells.some(cell => cell?.originalGroup === sourceGroup.title && cell.originalLabel === sourceRow.label && cell.value === sourceRow.value && cell.sourceUrl === sourceRow.sourceUrl)).toBe(true);
      }
    }
  });
});
