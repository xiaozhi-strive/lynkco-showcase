import { Fragment, useState } from 'react';
import { ArrowUpRight, ChevronDown, X } from 'lucide-react';
import { compareLimit, hasDifference, versions, type Version } from './versions';
import type { Groups } from './spec-summary';
import snapshot from './specifications.json';
import VehicleImage from './VehicleImage';

const sheets: Record<string, { title: string; url: string; groups: Groups }> = snapshot.models;

type Props = { columns: Version[]; toggle: (key: string) => void; replace: (oldKey: string, newKey: string) => void };
type Field = { label: string; values: (string | null | undefined)[] };
const topics: Record<string, string> = {
  '车型概览': '概览与空间', '基本参数': '概览与空间', '动力系统': '动力与续航', '电池、电机与充电': '动力与续航',
  '底盘系统': '底盘与操控', '极致操控': '底盘与操控', '驾驶辅助': '安全与驾驶辅助', '安全防护系统': '安全与驾驶辅助',
  '内部配置': '舒适与座舱', '空调与空气质量': '舒适与座舱', '智能座舱': '舒适与座舱',
  '外部配置': '外观与选装', '个性化选装': '外观与选装', '选装包': '外观与选装',
};

export default function ComparisonTable({ columns: selected, toggle, replace }: Props) {
  const columns = selected.map(version => ({ ...version, sheet: sheets[version.slug] }));
  const [onlyDifferent, setOnlyDifferent] = useState(false);
  const [topic, setTopic] = useState('');
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});
  const filtering = onlyDifferent && columns.length > 1;
  const keys = new Set(columns.map(column => column.key));
  const groupNames = [...new Set(columns.flatMap(({ sheet }) => Object.keys(sheet.groups)))];
  const overview: Field[] = [
    { label: '价格', values: columns.map(v => v.trim.price + '（' + v.priceType + '）') },
    { label: '车身形式', values: columns.map(v => v.model.category) },
    { label: '动力类型', values: columns.map(v => v.model.power) },
    { label: '车型定位', values: columns.map(v => v.model.tagline) },
    { label: '出行灵感', values: columns.map(v => v.model.sceneLabel) },
    { label: '车型亮点', values: columns.map(v => v.model.features.join(' · ')) },
  ];
  const groups = [
    { name: '车型概览', fields: overview },
    ...groupNames.map(name => {
      const labels = [...new Set(columns.flatMap(({ sheet }) => Object.keys(sheet.groups[name] ?? {})))];
      return { name, fields: labels.map(label => ({
        label, values: columns.map(({ sheet, index }) => sheet.groups[name]?.[label]?.[index]),
      })) };
    }),
  ];
  const topicOptions = [...new Set(groups.map(group => topics[group.name] ?? group.name))];
  const selectedTopic = topicOptions.includes(topic) ? topic : '';
  const visible = groups.filter(group => !selectedTopic || (topics[group.name] ?? group.name) === selectedTopic)
    .map(group => ({ ...group, fields: filtering ? group.fields.filter(field => hasDifference(field.values)) : group.fields }))
    .filter(group => group.fields.length);
  const count = visible.reduce((sum, group) => sum + group.fields.length, 0);

  return <>
    <div className="compare-filters">
      <label className="diff-toggle"><input type="checkbox" checked={filtering} disabled={columns.length < 2}
        onChange={event => { setOnlyDifferent(event.target.checked); setOverrides({}); }} />只看差异</label>
      <label>配置分类<select value={selectedTopic} onChange={event => { setTopic(event.target.value); setOverrides({}); }}>
        <option value="">全部分类</option>{topicOptions.map(name => <option key={name}>{name}</option>)}
      </select></label>
      <span role="status">{count} 项{filtering ? '差异' : '参数'}</span>
    </div>
    <p className="compare-note spec-note">参数核对于 {snapshot.checkedAt}。淡黄色标出已知配置差异。“资料未列”表示来源未提供对应值。</p>
    {columns.length > 1 && <p className="swipe-note">左右滑动表格可查看各版本</p>}
    <div className="comparison-scroll" tabIndex={0} role="region" aria-label="车型版本参数对比，可横向滚动">
      <table className="comparison" data-columns={columns.length}>
        <caption className="sr-only">所选车型及版本的参数配置</caption>
        <thead><tr><th scope="col">车型与版本</th>
          {columns.map(({ key, model, sheet, trim }, index) => {
            const choices = versions.get(model.id)!;
            const available = choices.filter(v => !keys.has(v.key));
            return <th scope="col" key={key}>
              <div className="compare-photo"><VehicleImage model={model} alt={model.name} />
                <button className="save-button" aria-label={'移除 ' + model.name + ' ' + trim.name} onClick={() => toggle(key)}><X size={16} /></button>
              </div>
              <a className="compare-name" href={'#/model/' + model.id}>{model.number} <small>{model.suffix}</small></a>
              <p className="spec-source-title">{sheet.title}</p>
              {choices.length === 1 ? <strong className="single-trim">{trim.name}</strong>
                : <select className="trim-select" aria-label={'第 ' + (index + 1) + ' 列 ' + model.name + ' 配置版本'} value={key}
                    onChange={event => replace(key, event.target.value)}>
                    {choices.map(v => <option key={v.key} value={v.key} disabled={v.key !== key && keys.has(v.key)}>{v.trim.name}</option>)}
                  </select>}
              {trim.description && <p className="spec-source-title">{trim.description}</p>}
              {columns.length < compareLimit && available.length > 0 &&
                <select className="trim-select add-version" aria-label={'为第 ' + (index + 1) + ' 列添加同车系版本'} value="" onChange={event => toggle(event.target.value)}>
                  <option value="" disabled>＋ 添加同车系版本</option>
                  {available.map(v => <option key={v.key} value={v.key}>{v.trim.name}</option>)}
                </select>}
              <a className="text-link spec-source" href={trim.url || sheet.url} target="_blank" rel="noopener noreferrer">
                {trim.url ? '汽车之家历史配置' : '领克官方配置表'} <ArrowUpRight size={14} />
              </a>
            </th>;
          })}
        </tr></thead>
        {visible.map(({ name, fields }, i) => {
          const open = overrides[name] ?? (filtering || !!selectedTopic || name === '车型概览' || name === '基本参数');
          return <Fragment key={name}>
            <tbody><tr><th className="spec-group" colSpan={columns.length + 1}>
              <button aria-expanded={open} aria-controls={'spec-group-' + i}
                onClick={() => setOverrides(current => ({ ...current, [name]: !open }))}>
                {name} <small>{fields.length} 项</small><ChevronDown size={16} />
              </button>
            </th></tr></tbody>
            <tbody id={'spec-group-' + i} hidden={!open}>
              {open && fields.map(({ label, values }) => {
                const different = hasDifference(values);
                return <tr key={label} className={different ? 'different' : undefined}>
                  <th scope="row">{label}{different && <span>有差异</span>}</th>
                  {values.map((value, index) => <td key={columns[index].key} className={value == null ? 'unlisted' : undefined}>{value ?? '资料未列'}</td>)}
                </tr>;
              })}
            </tbody>
          </Fragment>;
        })}
        <tbody>
          {!count && <tr><td colSpan={columns.length + 1}>当前分类下没有已确认的差异。</td></tr>}
          <tr><th scope="row">配置与权益</th>{columns.map(v => <td key={v.key}><a className="text-link" href={v.model.official} target="_blank" rel="noopener noreferrer">官网查看 <ArrowUpRight size={14} /></a></td>)}</tr>
        </tbody>
      </table>
    </div>
  </>;
}
