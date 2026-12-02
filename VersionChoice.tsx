import { useState, type ReactNode } from 'react';
import { Check, Scale } from 'lucide-react';
import type { Version } from './versions';

type Props = {
  choices: Version[];
  compare: string[];
  toggleCompare: (key: string) => void;
  children: ReactNode;
};

export default function VersionChoice({ choices, compare, toggleCompare, children }: Props) {
  const [chosenKey, setChosenKey] = useState('');
  const version = choices.find(item => item.key === chosenKey)
    ?? choices.find(item => compare.includes(item.key))
    ?? choices[0];
  const selected = compare.includes(version.key);
  const fullName = version.model.name + ' ' + version.trim.name;
  return <>
    <div className="version-choice">
      <label>
        <span>配置版本</span>
        {choices.length === 1
          ? <strong>{version.trim.name}</strong>
          : <select className="trim-select" aria-label={version.model.name + ' 配置版本'} value={version.key}
              onChange={event => setChosenKey(event.target.value)}>
              {choices.map(item => <option value={item.key} key={item.key}>{item.trim.name}</option>)}
            </select>}
      </label>
      <div className="version-facts">
        <span>{version.priceType} <b>{version.trim.price}</b></span>
        <span>{version.seats} 座</span>
        {version.range != null && <span>CLTC 纯电 {version.range} km</span>}
      </div>
    </div>
    <div className="card-actions">
      {children}
      <button className={selected ? 'selected' : ''} aria-pressed={selected}
        aria-label={(selected ? '移除对比 ' : '加入对比 ') + fullName} onClick={() => toggleCompare(version.key)}>
        {selected ? <Check size={16} /> : <Scale size={16} />}{selected ? '已选对比' : '加入对比'}
      </button>
    </div>
  </>;
}
