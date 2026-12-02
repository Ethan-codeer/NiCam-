import { formatReleaseDate } from "./releaseDate";
import { useState } from 'react';
import { Columns2, ArrowUpRight } from 'lucide-react';
import { equipment, equipmentMatches, equipmentUrl, type Equipment } from './data';
import { referencePrice } from './referencePrice';
import { CameraArt } from './CameraArt';
import { comparisonPath, MAX_COMPARISON } from './compareSelection';
import './ComparePage.css';
import { areEqualComparisonValues, buildSpecificationComparison, filterSpecificationComparison, isEqualSpecificationRow } from './comparisonModel';
const val = (value: number | null, unit = '') => value === null ? '—' : `${value}${unit}`;

function EquipmentPicker({ index, current, selectedIds, onSelect }: { index: number; current?: Equipment; selectedIds: string[]; onSelect: (id: string) => void }) {
  const [query, setQuery] = useState('');
  const matches = equipment.filter(item => (!selectedIds.includes(item.id) || item.id === current?.id) && equipmentMatches(item, query));
  return <div className="compare-picker">
    <label htmlFor={`compare-search-${index}`}>{current ? '替换器材' : `选择第 ${index + 1} 件器材`}</label>
    <input id={`compare-search-${index}`} type="search" placeholder="搜索相机、镜头或品牌" value={query} onChange={event => setQuery(event.target.value)} />
    <select aria-label={current ? `替换 ${current.name}` : `添加第 ${index + 1} 件对比器材`} value={current?.id ?? ''} onChange={event => { if (event.target.value) { onSelect(event.target.value); setQuery(''); } }}>
      <option value="">{matches.length ? `从 ${matches.length} 件器材中选择` : '没有匹配器材'}</option>
      {matches.map(camera => <option key={camera.id} value={camera.id}>{camera.name}</option>)}
    </select>
  </div>;
}

export default function ComparePage({ compared, compareIds, diff, setDiff, setSelection }: { compared: Equipment[]; compareIds: string[]; diff: boolean; setDiff: (value: boolean) => void; setSelection: (value: string[]) => void }) {
  const [copyStatus, setCopyStatus] = useState('');
  const [specQuery, setSpecQuery] = useState('');
  const specificationGroups = buildSpecificationComparison(compared);
  const visibleGroups = filterSpecificationComparison(specificationGroups, specQuery, diff);
  const totalSpecs = specificationGroups.reduce((total, group) => total + group.rows.length, 0);
  const visibleSpecs = visibleGroups.reduce((total, group) => total + group.rows.length, 0);
  const update = (ids: string[]) => { setSelection(ids); window.location.hash = comparisonPath(ids); };
  const bodies = compared.filter(camera => "megapixels" in camera);
  const hasLenses = bodies.length < compared.length;
  const rows: [string, (camera: Equipment) => string][] = [
    ['品牌', c => c.brand], ['发行／公布日期', c => [formatReleaseDate(c), c.releaseDate?.kind === 'announcement' ? '公布' : '', c.releaseDate?.region].filter(Boolean).join(' · ')], ['器材类型', c => c.type], ['画幅', c => c.format],
  ];
  if (bodies.some(c => c.digital !== false)) rows.push(['有效像素', c => "megapixels" in c && c.digital !== false ? val(c.megapixels, ' MP') : '不适用']);
  if (bodies.length) rows.push(
    ['宽度', c => "width" in c ? val(c.width, ' mm') : '—'],
    ['高度', c => "height" in c ? val(c.height, ' mm') : '—'],
    ['厚度', c => "depth" in c ? val(c.depth, ' mm') : '—'],
  );
  if (hasLenses) rows.push(
    ['镜头卡口', c => "mount" in c ? c.mount : '—'],
    ['焦距', c => "mount" in c ? c.focalLength : '—'],
    ['最大光圈', c => "mount" in c ? c.aperture : '—'],
  );
  const differs = (read: (camera: Equipment) => string) => compared.length > 1 && !areEqualComparisonValues(compared.map(read));
  const slots = Array.from({ length: MAX_COMPARISON }, (_, index) => compared[index]);
  const maxWidth = Math.max(160, ...bodies.map(camera => camera.width ?? 0));
  const maxHeight = Math.max(130, ...bodies.map(camera => camera.height ?? 0));
  const scale = Math.min(180 / maxWidth, 130 / maxHeight);
  const shareUrl = typeof window === 'undefined' ? `#${comparisonPath(compareIds)}` : `${window.location.href.split('#')[0]}#${comparisonPath(compareIds)}`;
  return <>
    <div className="page-intro"><span className="eyebrow">SIDE BY SIDE / 器材对比</span><h1>不同器材，同一把标尺。</h1><p>从全部器材中选择最多三件器材，比较详细参数与人民币参考价。</p></div>
    <div className="compare-control">
      <label><input type="checkbox" checked={diff} onChange={event => setDiff(event.target.checked)} /> 隐藏相同项</label>
      <span>{compared.length} / 3 件</span>
      <button onClick={() => update([])}>清空对比</button>
      <button disabled={!compared.length} onClick={async () => { try { await navigator.clipboard.writeText(shareUrl); setCopyStatus('对比链接已复制'); } catch { setCopyStatus('请复制下方对比链接'); } }}>复制对比链接</button>
      <span role="status">{copyStatus}</span>
    </div>
    {compared.length > 0 && <label className="compare-share">分享链接<input aria-label="对比分享链接" readOnly value={shareUrl} onFocus={event => event.target.select()} /></label>}
    {!compared.length && <div className="empty compare-empty"><Columns2 size={38} /><h2>选择器材，开始比较。</h2><p>搜索全部器材，选择第一件器材开始，最多同时比较三件。</p></div>}
    <div className="compare-slots">{slots.map((camera, index) => <div className="compare-slot" key={index}>
      <span className="eyebrow">器材 0{index + 1}</span>
      {camera && <><CameraArt camera={camera} /><a className="compare-slot-name" href={equipmentUrl(camera)}>{camera.name}</a><span className="verification-badge">{camera.verification === 'verified' ? '已核对官方资料' : '资料待核验'}</span></>}
      <EquipmentPicker index={index} current={camera} selectedIds={compareIds} onSelect={id => { const ids = compared.map(item => item.id); if (camera) ids[index] = id; else ids.push(id); update(ids); }} />
      {camera && <button className="compare-remove" aria-label={`移除 ${camera.name}`} onClick={() => update(compared.filter(item => item.id !== camera.id).map(item => item.id))}>移除 ×</button>}
    </div>)}</div>
    {!!compared.length && <>
      <p className="note">已核验器材采用官方规格；待核验条目请结合资料来源确认。尺寸是否包含突出部件因资料口径不同，请查阅原始规格。— 表示未知，不代表零。</p>
      {bodies.length > 0 && <div className="size-diagram"><span className="eyebrow">BODY BOUNDS / 机身外接矩形尺寸示意 · 同一比例</span>
        <svg viewBox={`0 0 ${bodies.length * 240} 220`} role="img" aria-label="相机机身宽高比例示意">{bodies.map((camera, index) => <g key={camera.id} transform={`translate(${index * 240 + 25} 20)`}>
          {camera.width !== null && camera.height !== null ? <><rect y={135 - camera.height * scale} width={camera.width * scale} height={camera.height * scale} fill={['#c4cec0', '#d7c9b5', '#bbc9cf'][index]} stroke="#92704d" /><text y="177" fontSize="11" fill="#76776f">{camera.width} × {camera.height} mm</text></> : <text y="90" fontSize="12" fill="#76776f">尺寸未知</text>}
          <text y="157" fontSize="12" fill="#242724">{camera.name}</text>
        </g>)}</svg>
      </div>}
      <div className="comparison-wrap"><table className="comparison"><thead><tr><th>器材档案</th>{compared.map(camera => <th key={camera.id}><a href={equipmentUrl(camera)}>{camera.name}</a></th>)}</tr></thead><tbody>
        {rows.filter(([, read]) => !diff || compared.length < 2 || differs(read)).map(([label, read]) => <tr key={label} className={differs(read) ? 'different' : ''}><th>{label}</th>{compared.map(camera => <td key={camera.id}>{read(camera)}</td>)}</tr>)}
        <tr><th>人民币参考价</th>{compared.map(camera => {
          const price = referencePrice(camera.id);
          return <td key={camera.id}>{price.sourceUrl
            ? <><a className="source" href={price.sourceUrl} target="_blank" rel="noreferrer">{price.label}</a><small className="compare-price-basis">{price.detail}</small></>
            : price.label}</td>;
        })}</tr>
        <tr><th>资料来源</th>{compared.map(camera => <td key={camera.id}><a className="source" href={camera.sourceUrl} target="_blank" rel="noreferrer">延伸阅读 / 参考来源 <ArrowUpRight size={13} /></a></td>)}</tr>
      </tbody></table></div>
      <section className="compare-specifications" aria-labelledby="compare-spec-title">
        <div className="compare-spec-heading"><div><span className="eyebrow">COMPLETE SPECIFICATIONS / 完整参数</span><h2 id="compare-spec-title">逐项对照，查看全部细节。</h2></div><span role="status">显示 {visibleSpecs} / {totalSpecs} 项</span></div>
        <p className="note">相同含义的参数按统一栏目排列；原始栏目、名称、测试条件及来源保留在各单元格中。未提供的项目标为「未提供」，不等同于不支持。隐藏相同项会保留缺失或未知的项目。</p>
        <label className="compare-spec-search">筛选详细参数<input type="search" value={specQuery} onChange={event => setSpecQuery(event.target.value)} placeholder="搜索参数、数值或测试条件" /></label>
        <nav className="compare-spec-jumps" aria-label="参数分组导航">{visibleGroups.map((group, index) => <a key={group.key} href={`#compare-spec-${index}`} onClick={event => { event.preventDefault(); document.getElementById(`compare-spec-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>{group.title}<small>{group.rows.length}</small></a>)}</nav>
        {!visibleGroups.length && <p className="compare-spec-empty">{totalSpecs ? '没有符合当前筛选条件的参数。可修改搜索或关闭「隐藏相同项」。' : '所选器材暂未提供详细参数。'}</p>}
        {visibleGroups.map((group, index) => <section className="compare-spec-group" id={`compare-spec-${index}`} key={group.key} aria-labelledby={`compare-spec-heading-${index}`}>
          <h3 id={`compare-spec-heading-${index}`}>{group.title}<span>{group.rows.length} 项</span></h3>
          <div className="compare-spec-scroll" role="region" aria-label={`${group.title}参数对比，可横向滚动`} tabIndex={0}>
            <table className="compare-spec-table"><caption className="compare-visually-hidden">{group.title}：{compared.map(camera => camera.name).join('、')}</caption><thead><tr><th scope="col">参数</th>{compared.map(camera => <th scope="col" key={camera.id}><a href={equipmentUrl(camera)}>{camera.name}</a></th>)}</tr></thead><tbody>
              {group.rows.map(row => <tr key={row.key} className={isEqualSpecificationRow(row) ? 'equal' : 'different'}><th scope="row">{row.label}</th>{row.cells.map((cell, cameraIndex) => <td key={compared[cameraIndex].id}>{cell ? <>
                <div className="compare-spec-value">{cell.value}</div>
                {cell.condition && <p className="compare-spec-condition"><b>适用条件</b>{cell.condition}</p>}
                <details className="compare-spec-origin"><summary>原始栏目与来源</summary><p>{cell.originalGroup} / {cell.originalLabel}</p><a className="source" href={cell.sourceUrl || compared[cameraIndex].sourceUrl} target="_blank" rel="noreferrer">{compared[cameraIndex].name} · 参数来源 <ArrowUpRight size={13} /></a></details>
              </> : <span className="compare-spec-missing">未提供</span>}</td>)}</tr>)}
            </tbody></table>
          </div>
        </section>)}
      </section>
    </>}
  </>;
}
