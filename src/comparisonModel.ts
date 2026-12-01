import type { Equipment, SpecGroup, SpecRow } from './data';

export type ComparisonCell = SpecRow & { originalGroup: string; originalLabel: string };
export type SpecificationComparisonRow = { key: string; label: string; cells: (ComparisonCell | null)[] };
export type SpecificationComparisonGroup = { key: string; title: string; rows: SpecificationComparisonRow[] };
const compact = (value: string) => value.normalize('NFKC').toLowerCase().replace(/\s+/g, '').replace(/[：:]/g, ':');
export const normalizeComparisonValue = (value: string) => {
  const text = compact(value).replace(/[，、]/g, ',').replace(/[×✕]/g, 'x');
  // Convert only a complete, explicit pixel quantity. Approximation markers
  // remain significant; compound specifications and test conditions stay intact.
  const pixels = text.match(/^(约|大约)?(\d+(?:\.\d+)?)(mp|百万像素|万像素|像素)$/);
  if (pixels) return `${pixels[1] ?? ''}${Number(pixels[2]) * ({ mp: 1000000, 百万像素: 1000000, 万像素: 10000, 像素: 1 }[pixels[3]] ?? 1)}像素`;
  return text;
};
const unknown = (value: string) => /^(?:[-—–]|n\/?a|null|)$/i.test(compact(value)) || /未知|不详|待核验|待核实|未提供|未公布|未说明|待确认|暂无|未公开|unknown|notavailable/i.test(compact(value));
export function areEqualComparisonValues(values: string[]): boolean {
  return values.length >= 2 && values.every(value => !unknown(value)) && values.every(value => normalizeComparisonValue(value) === normalizeComparisonValue(values[0]));
}
export function isEqualSpecificationRow(row: SpecificationComparisonRow): boolean {
  if (row.cells.length < 2 || row.cells.some(cell => !cell || unknown(cell.value))) return false;
  const values = row.cells.map(cell => `${normalizeComparisonValue(cell!.value)}\0${normalizeComparisonValue(cell!.condition ?? '')}`);
  return values.every(value => value === values[0]);
}
const groupNames: Record<string, string> = { basic: '基本规格', lens: '镜头系统', sensor: '传感器与影像', still: '照片记录与画质', storage: '存储系统', video: '视频与音频', focus: '自动对焦', exposure: '曝光与测光', shutter: '快门系统', flash: '闪光系统', finder: '取景系统', screen: '显示屏', stabilization: '防抖系统', drive: '拍摄驱动', whitebalance: '白平衡', interface: '连接接口', power: '电源系统', body: '机身与环境', processor: '影像处理器' };
const aliases: Record<string, [string, string]> = {};
function alias(group: string, label: string, alternatives: string[]) { for (const text of [label, ...alternatives]) aliases[compact(text)] = [group, label]; }
alias('basic', '相机类型', ['器材类型']);
alias('lens', '镜头卡口', ['卡口']);
alias('lens', '兼容镜头', ['镜头兼容性']);
alias('sensor', '传感器类型', ['感光元件', '图像传感器', '传感器']);
alias('sensor', '有效像素', ['有效像素数', '有效像素数（约）']);
alias('sensor', '总像素', ['总像素数']);
alias('sensor', '传感器尺寸', []);
alias('sensor', '画幅比例', ['原生画幅比例', '画面比例']);
alias('sensor', '除尘系统', ['传感器清洁', '传感器清洁系统']);
alias('sensor', '彩色滤镜', ['色彩滤镜']);
alias('still', '照片尺寸', ['图像尺寸', '静态图像尺寸']);
alias('still', '照片文件格式', ['画质格式', '静态图像格式', '数据格式']);
alias('still', '色彩空间', []);
alias('still', '照片风格', []);
alias('storage', '存储介质', ['存储卡类型']);
alias('storage', '存储卡插槽', ['双卡槽']);
alias('storage', '双卡记录方式', []);
alias('video', '视频尺寸与帧率', []);
alias('video', '视频文件格式', ['视频格式']);
alias('video', '视频编码', []);
alias('video', '录音格式', ['音频格式']);
alias('video', '麦克风', ['录音装置']);
alias('focus', '对焦系统', ['自动对焦系统', '对焦 / 类型']);
alias('focus', '对焦点', ['自动对焦点']);
alias('focus', '对焦检测范围', ['自动对焦检测范围', '对焦工作范围', '对焦 / 低照度对焦']);
alias('focus', '对焦模式', ['对焦 / 模式']);
alias('focus', '对焦区域', ['自动对焦区域', '对焦 / 对焦区域']);
alias('focus', '对焦辅助灯', []);
alias('exposure', '感光度', ['ISO 感光度', '感光度范围', '感光度（推荐曝光指数）', '感光度 / 静态照片']);
alias('exposure', '曝光补偿', ['曝光补偿 / 静态照片']);
alias('exposure', '测光系统', []);
alias('exposure', '测光模式', ['测光方式']);
alias('exposure', '测光范围', []);
alias('exposure', '曝光模式', []);
alias('exposure', '自动曝光锁定', []);
alias('shutter', '快门类型', ['快门系统']);
alias('shutter', '快门速度', []);
alias('flash', '闪光同步速度', ['快门速度 / 闪光同步速度']);
alias('finder', '取景器', ['取景器类型']);
alias('finder', '取景视野率', ['取景视野率', '视野率', '视野覆盖率']);
alias('finder', '取景放大倍率', ['放大倍率', '取景倍率']);
alias('finder', '眼点', ['眼点距离']);
alias('finder', '屈光度调节', []);
alias('screen', '显示屏', ['显示屏类型', '液晶屏', '后屏']);
alias('screen', '触摸屏', ['触控操作']);
alias('stabilization', '防抖补偿效果', ['防抖 / 补偿效果']);
alias('drive', '连拍速度', ['最高连拍速度', '连续拍摄', '连拍']);
alias('drive', '驱动模式', ['释放模式']);
alias('drive', '自拍定时', ['自拍 / 静态照片']);
alias('whitebalance', '白平衡', []);
alias('interface', 'USB接口', ['电脑接口', '电脑连接', '接口 / 数字接口']);
alias('interface', '耳机接口', ['音频输出']);
alias('interface', '麦克风接口', ['音频输入']);
alias('interface', 'HDMI输出', ['接口 / HDMI 输出']);
alias('interface', '无线网络', ['无线网络 Wi-Fi', '无线局域网', 'Wi-Fi无线连接']);
alias('interface', '蓝牙', ['Bluetooth无线连接']);
alias('power', '电池', ['电池型号']);
alias('power', '照片续航', ['电池续航', '电源 / 照片续航']);
alias('body', '机身尺寸', ['尺寸', '尺寸（宽×高×深）', '外形尺寸（宽×高×深）']);
alias('body', '重量', ['机身重量']);
alias('body', '工作环境', ['使用环境']);
alias('body', '机身材质', ['机身材料']);
alias('body', '三脚架接口', []);
alias('processor', '图像处理器', ['影像处理器']);

function groupContext(group: SpecGroup): string {
  const title = group.title;
  if (/视频|音频/.test(title) && !/拍摄与/.test(title)) return 'video';
  if (/白平衡/.test(title)) return 'whitebalance';
  if (/处理器/.test(title)) return 'processor';
  if (/对焦|焦点/.test(title)) return 'focus';
  if (/传感器|感光|影像/.test(title)) return 'sensor';
  if (/曝光|测光/.test(title)) return 'exposure';
  if (/取景/.test(title) && !/显示与/.test(title)) return 'finder';
  if (/显示屏|液晶/.test(title)) return 'screen';
  if (/防抖/.test(title)) return 'stabilization';
  if (/闪光/.test(title) && !/快门/.test(title)) return 'flash';
  if (/快门/.test(title)) return 'shutter';
  if (/驱动|拍摄性能/.test(title)) return 'drive';
  if (/存储/.test(title) && !/与|连接|接口/.test(title)) return 'storage';
  if (/照片|图像文件|画质/.test(title)) return 'still';
  if (/接口|连接/.test(title) && !/存储与/.test(title)) return 'interface';
  if (/镜头/.test(title)) return 'lens';
  if (/电源/.test(title)) return 'power';
  if (/机身/.test(title) && !/电池与/.test(title)) return 'body';
  if (/基本/.test(title)) return 'basic';
  return `original:${compact(title)}`;
}
function identity(group: SpecGroup, row: SpecRow) {
  const context = groupContext(group);
  let label = row.label.trim();
  // Parenthetical test conditions remain visible and participate in equality.
  const conditioned = label.match(/^(测光范围|对焦检测范围|对焦点)\s*([（(].*)$/);
  const labelCondition = conditioned?.[2] ?? '';
  if (conditioned) label = conditioned[1];
  let field = aliases[compact(label)];
  if (compact(label) === '类型') {
    const labels: Record<string, string> = { sensor: '传感器类型', shutter: '快门类型', finder: '取景器', screen: '显示屏', focus: '对焦系统', storage: '存储介质', stabilization: '防抖类型', processor: '图像处理器', whitebalance: '白平衡类型' };
    if (labels[context]) field = [context, labels[context]];
  }
  if (compact(label) === '分辨率' && ['finder', 'screen'].includes(context)) field = [context, '显示点数'];
  if (compact(label) === '显示点数' && context === 'finder') field = ['finder', '显示点数'];
  if (compact(label) === '记录格式' && ['video', 'still'].includes(context)) field = [context, context === 'video' ? '视频文件格式' : '照片文件格式'];
  // The same label in video and photo contexts is not the same measurement.
  const video = context === 'video' || /视频|音频|录音|麦克风/.test(label) && !/接口/.test(label);
  if (field && context === 'video' && field[0] !== 'video') field = ['video', `视频 · ${field[1]}`];
  else if (field && video && ['exposure', 'still', 'shutter', 'drive'].includes(field[0])) field = ['video', `视频 · ${field[1]}`];
  if (!field && /^(感光度|曝光补偿)\s*\/\s*视频$/.test(label)) field = ['video', `视频 · ${label.split('/')[0].trim()}`];
  const [category, name] = field ?? [context, label];
  return { category, name, key: `${category}:${compact(name)}`, labelCondition, ambiguous: !field && /^(类型|其他功能|设置|工作模式|模式|功能|其他|范围|系统)$/.test(label) };
}

/** Union all selected source rows. Repeated fields keep independent occurrences. */
export function buildSpecificationComparison(cameras: Equipment[]): SpecificationComparisonGroup[] {
  const groups = new Map<string, SpecificationComparisonGroup>();
  const rows = new Map<string, SpecificationComparisonRow>();
  cameras.forEach((camera, cameraIndex) => {
    const occurrences = new Map<string, number>();
    for (const sourceGroup of camera.specGroups ?? []) for (const sourceRow of sourceGroup.rows) {
      const field = identity(sourceGroup, sourceRow);
      const baseKey = field.ambiguous ? `${field.key}:source:${camera.id}:${sourceGroup.id}` : field.key;
      const occurrence = occurrences.get(baseKey) ?? 0;
      occurrences.set(baseKey, occurrence + 1);
      // Duplicate labels in one source group may describe different modes. Keep
      // later occurrences source-specific instead of matching by arbitrary index.
      const key = occurrence ? `${baseKey}:extra:${camera.id}:${sourceGroup.id}:${occurrence}` : baseKey;
      if (!groups.has(field.category)) groups.set(field.category, { key: field.category, title: groupNames[field.category] ?? sourceGroup.title, rows: [] });
      let row = rows.get(key);
      if (!row) { row = { key, label: field.name, cells: cameras.map(() => null) }; rows.set(key, row); groups.get(field.category)!.rows.push(row); }
      row.cells[cameraIndex] = { ...sourceRow, originalGroup: sourceGroup.title, originalLabel: sourceRow.label, condition: [sourceRow.condition, field.labelCondition].filter(Boolean).join(' · ') || undefined };
    }
  });
  return [...groups.values()];
}

export function filterSpecificationComparison(groups: SpecificationComparisonGroup[], query: string, hideEqual: boolean) {
  const needle = compact(query.trim());
  return groups.map(group => ({ ...group, rows: group.rows.filter(row => (!hideEqual || !isEqualSpecificationRow(row)) && (!needle || compact(`${group.title} ${row.label} ${row.cells.map(cell => cell ? `${cell.value} ${cell.condition ?? ''} ${cell.originalLabel}` : '').join(' ')}`).includes(needle))) })).filter(group => group.rows.length);
}
