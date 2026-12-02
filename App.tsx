import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Heart, Menu, Search, SlidersHorizontal, X, Scale, Zap, Fuel, Car, ExternalLink } from 'lucide-react';
import { heroIds, models, powerNotes, site, type Model } from './content';

import VersionChoice from './VersionChoice';
import { byKey, compareLimit, compareStorage, matchesTrim, readComparison, unrestricted, versions, type Version } from './versions';

const ComparisonTable = lazy(() => import('./ComparisonTable'));

type Filter = '全部车型' | '电混' | '纯电' | '燃油';
const validIds = new Set(models.map(m => m.id));
function restore(key: string, max: number): string[] {
  try { const value: unknown = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? [...new Set(value.filter((v): v is string => typeof v === 'string' && validIds.has(v)))].slice(0, max) : []; } catch { return []; }
}
function useStoredSelection(key: string, max: number) {
  const [ids, setIds] = useState<string[]>(() => restore(key, max));
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(ids)); } catch { /* Browsing still works when storage is unavailable. */ } }, [key, ids]);
  return [ids, setIds] as const;
}
function useRoute() {
  const [route, setRoute] = useState(() => location.hash.slice(1) || '/');
  useEffect(() => { const update = () => setRoute(location.hash.slice(1) || '/'); window.addEventListener('hashchange', update); return () => window.removeEventListener('hashchange', update); }, []);
  return route;
}
function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: .4 }}>{children}</motion.div>;
}
function Brand() { return <span className="brand"><span className="wordmark">LYNK <span>&</span> CO</span><span className="brand-caption">领克 · 车型展厅</span></span>; }
function OfficialLink({ model, children, className = 'btn btn-yellow' }: { model?: Model; children?: ReactNode; className?: string }) { return <a className={className} href={model?.official || site.official} target="_blank" rel="noopener noreferrer">{children || '前往官方车型页'}<ArrowUpRight size={17} /></a>; }

export default function App() {
  const route = useRoute();
  const reduced = useReducedMotion();
  const [saved, setSaved] = useStoredSelection('lynkco-showcase-saved-v1', models.length);
  const [compare, setCompare] = useState<string[]>(() => {
    try {
      return readComparison(localStorage.getItem(compareStorage), localStorage.getItem('lynkco-showcase-compare-v1'), sessionStorage.getItem('lynkco-comparison-trims-v1'));
    } catch { return []; }
  });
  useEffect(() => {
    try { localStorage.setItem(compareStorage, JSON.stringify(compare)); } catch { /* Allow browsing with storage disabled. */ }
  }, [compare]);
  const [menu, setMenu] = useState(false);
  const [notice, setNotice] = useState('');
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  useEffect(() => {
    setMenu(false); window.scrollTo({ top: 0, behavior: 'instant' });
    const id = route.split('/')[2];
    document.title = `${models.find(m => m.id === id)?.name || site.name} · LYNK & CO`;
    if (!first.current) main.current?.focus({ preventScroll: true });
    first.current = false;
  }, [route]);
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 3500); return () => clearTimeout(timer); }, [notice]);
  useEffect(() => { const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); }; window.addEventListener('keydown', escape); return () => window.removeEventListener('keydown', escape); }, []);
  const toggleSave = (id: string) => setSaved(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
  const toggleCompare = (key: string) => {
    if (!byKey.has(key)) return;
    if (!compare.includes(key) && compare.length >= compareLimit) {
      setNotice('最多对比 3 个版本，请先移除一个。');
      return;
    }
    setCompare(current => {
      if (current.includes(key)) return current.filter(item => item !== key);
      return current.length < compareLimit ? [...current, key] : current;
    });
  };
  const replaceVersion = (oldKey: string, newKey: string) => {
    if (!byKey.has(newKey)) return;
    setCompare(current => current.includes(newKey) ? current : current.map(key => key === oldKey ? newKey : key));
  };
  const actions = { saved, compare, toggleSave, toggleCompare };
  const activeModel = route.startsWith('/model/') ? models.find(m => m.id === route.split('/')[2]) : undefined;
  let page: ReactNode;
  if (route === '/' || route === '/models') page = <>{route === '/' && <Hero />}<Inventory {...actions} full={route === '/models'} />{route === '/' && <><Philosophy /><Explore /></>}</>;
  else if (route === '/saved') page = <section className="section wrap page-top"><SectionHead eyebrow="YOUR SHORTLIST" title="喜欢的，留给下一程。" text="收藏保存在当前浏览器，随时回来继续探索。" /><div className="result-line"><span>{saved.length} 款心动车型</span><a href="#/models">继续探索 <ArrowRight size={16} /></a></div>{saved.length ? <div className="car-grid">{models.filter(m => saved.includes(m.id)).map(m => <ModelCard key={m.id} model={m} {...actions} />)}</div> : <Empty title="你的心动清单，等第一位主角。" text="点亮车型卡片上的爱心，把喜欢的车型留在这里。" />}</section>;
  else if (route === '/compare') page = <Comparison {...actions} replaceVersion={replaceVersion} />;
  else if (activeModel) page = <Detail key={activeModel.id} model={activeModel} {...actions} />;
  else if (route === '/about') page = <><div className="page-top"><Philosophy /></div><section className="section wrap about"><span className="eyebrow">ABOUT THIS SHOWROOM</span><h1>让选车，回到喜欢本身。</h1><p>这是一个独立的、非官方领克车型展示作品。我们把领克中国官网车型导航中的全部车型放进同一个展厅，让你按动力和车身形式浏览，收藏喜欢的车型，再并排比较。</p><p>车型名称、基本定位和图片参考领克中国官网，资料整理于 {site.sourceDate}。车辆配置因年款、版本而异；最新售价、续航、权益及试驾安排，请以对应官方车型页面为准。</p><p>本站不接受订单或收集试驾信息，与领克品牌不存在官方隶属或授权关系。领克品牌名称及车型图片的权利归原权利人所有。</p><a href={site.credit} target="_blank" rel="noopener noreferrer" className="text-link">Design inspiration · VibeFather <ArrowUpRight size={17} /></a></section></>;
  else page = <section className="section wrap page-top"><Empty title="这条路，还没开通。" text="没有找到这款车型或页面，回到展厅继续看看吧。" /></section>;
  return <>
    <a className="skip" href="#main" onClick={e => { e.preventDefault(); main.current?.focus(); }}>跳至主要内容</a>
    <header className="header"><div className="header-inner"><a href="#/" className="home-link" aria-label="领克车型展厅首页"><Brand /></a><nav className="desktop-nav" aria-label="主导航"><a href="#/models" aria-current={route === '/models' ? 'page' : undefined}>探索车型</a><a href="#/compare" aria-current={route === '/compare' ? 'page' : undefined}>车型对比{compare.length > 0 && <span className="nav-count">{compare.length}</span>}</a><a href="#/about" aria-current={route === '/about' ? 'page' : undefined}>不止于车</a></nav><div className="header-tools"><a href="#/saved" className="saved-link" aria-label={`我的收藏，${saved.length} 款`}><Heart size={18} /><span>我的收藏</span>{saved.length > 0 && <b>{saved.length}</b>}</a><OfficialLink className="header-official">领克官网</OfficialLink><button className="icon-btn menu-toggle" aria-label={menu ? '关闭菜单' : '打开菜单'} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button></div></div>{menu && <nav id="mobile-nav" className="mobile-nav" aria-label="手机导航"><a href="#/models">探索车型 <ArrowUpRight /></a><a href="#/compare">车型对比 <span>{compare.length}</span></a><a href="#/saved">我的收藏 <span>{saved.length}</span></a><a href="#/about">不止于车 <ArrowUpRight /></a><OfficialLink className="text-link">领克官网</OfficialLink></nav>}</header>
    <main id="main" ref={main} tabIndex={-1}><motion.div key={route} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .18 }}>{page}</motion.div></main>
    <footer className={`footer ${compare.length && route !== '/compare' ? 'with-tray' : ''}`}><div className="wrap"><div className="footer-top"><a href="#/" aria-label="返回首页"><Brand /></a><p>不止于车。<br /><span>更是你想去的生活。</span></p><a href="#/models" className="round-arrow" aria-label="探索全部车型"><ArrowUpRight /></a></div><div className="footer-bottom"><p>独立非官方展示作品 · 图片及品牌权利归原权利人<br />车型信息以领克官网为准 · 资料整理 {site.sourceDate}</p><div><a href="#/about">关于展厅</a><a href={site.credit} target="_blank" rel="noopener noreferrer">Design by VibeFather ↗</a></div></div></div></footer>
    <AnimatePresence>{compare.length > 0 && route !== '/compare' && <motion.aside className="compare-tray" aria-label="已选对比车型" initial={reduced ? false : { y: 110, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 110, opacity: 0 }} transition={{ duration: .24 }}><div className="tray-label"><Scale size={20} /><span>车型对比 <b>{compare.length}/3</b></span></div><div className="tray-items">{compare.map(key => {
      const { model, trim } = byKey.get(key)!;
      return <div className="tray-item" key={key}><img src={model.image} alt="" />
        <span title={model.name + ' ' + trim.name}>{model.number} {model.suffix}<small>{trim.name}</small></span>
        <button className="icon-btn" aria-label={'移除对比 ' + model.name + ' ' + trim.name} onClick={() => toggleCompare(key)}><X size={15} /></button>
      </div>;
    })}</div><a className="btn btn-yellow" href="#/compare">开始对比 <ArrowRight size={17} /></a></motion.aside>}</AnimatePresence>
    <div className={`toast ${notice ? 'visible' : ''}`} role="status" aria-live="polite">{notice}</div>
  </>;
}

function Hero() {
  const [index, setIndex] = useState(0);
  const model = models.find(m => m.id === heroIds[index])!;
  const reduced = useReducedMotion();
  return <section className="hero" aria-label="精选车型"><AnimatePresence mode="wait"><motion.img key={model.id} className="hero-photo" src={model.image} alt={`${model.name} 实车外观`} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }} /></AnimatePresence><div className="hero-scrim" /><div className="hero-topline"><span><i /> DIFFERENT BY DESIGN</span><span>CHINA COLLECTION / 01—{String(models.length).padStart(2, '0')}</span></div><div className="hero-content wrap"><p className="eyebrow">LYNK & CO · 生而不同</p><h1>不止于车，<br /><span>自有不同。</span></h1><p className="hero-intro">{site.intro}</p><a className="btn btn-yellow" href="#/models">探索全部车型 <ArrowUpRight size={19} /></a></div><div className="hero-bottom wrap"><div className="hero-caption"><span className="hero-number">{model.number}</span><div><span>{model.suffix || 'LYNK & CO'}</span><p>{model.tagline}</p><a href={`#/model/${model.id}`}>探索这款车 <ArrowUpRight size={14} /></a></div></div><div className="hero-switch" aria-label="切换精选车型">{heroIds.map((id, i) => <button key={id} className={i === index ? 'active' : ''} aria-label={`展示${models.find(m => m.id === id)!.name}`} aria-pressed={i === index} onClick={() => setIndex(i)}><span>{models.find(m => m.id === id)!.number} {models.find(m => m.id === id)!.suffix}</span><i /></button>)}</div><a className="hero-scroll" href="#/models" aria-label="探索车型"><ArrowDown size={18} /></a></div></section>;
}
function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) { return <div className="section-head"><div><span className="eyebrow">{eyebrow}</span><h1 className="section-title">{title}</h1></div>{text && <p>{text}</p>}</div>; }
type Actions = { saved: string[]; compare: string[]; toggleSave: (id: string) => void; toggleCompare: (id: string) => void };
function Inventory({ full, ...actions }: Actions & { full: boolean }) {
  const [filter, setFilter] = useState<Filter>('全部车型');
  const [body, setBody] = useState('全部车身');
  const [query, setQuery] = useState('');
  const [limits, setLimits] = useState(unrestricted);
  const normalize = (text: string) => text.normalize('NFKC').toLowerCase().replace(/[\s-]+/g, '');
  const categories = [...new Set(models.map(m => m.category))];
  const matchingModels = models.filter(m => (filter === '全部车型' || m.power === filter) && (body === '全部车身' || m.category === body) && normalize(`${m.name} ${m.tagline}`).includes(normalize(query)));
  const filtered = matchingModels.map(model => ({
    model, choices: versions.get(model.id)!.filter(version => matchesTrim(version, limits)),
  })).filter(result => result.choices.length > 0);
  const matchCount = filtered.reduce((sum, result) => sum + result.choices.length, 0);
  const clear = () => { setFilter('全部车型'); setBody('全部车身'); setQuery(''); setLimits(unrestricted); };
  return <section className={`section lineup wrap ${full ? 'page-top' : ''}`} id="models"><Reveal><SectionHead eyebrow="FIND YOUR LYNK / 探索车型" title="每一种生活，都有回响。" text="从都市通勤到全家远行，找到你的出发方式。" /></Reveal><div className="filter-bar"><div className="filter-tabs" aria-label="动力类型">{(['全部车型', '电混', '纯电', '燃油'] as Filter[]).map(f => <button className={filter === f ? 'active' : ''} aria-pressed={filter === f} key={f} onClick={() => setFilter(f)}>{f}{f === '全部车型' && <span>{String(models.length).padStart(2, '0')}</span>}</button>)}</div><div className="filter-tools"><label className="search-field"><Search size={17} /><input type="search" aria-label="搜索车型" placeholder="搜索车型" value={query} onChange={e => setQuery(e.target.value)} /></label><label className="body-select"><SlidersHorizontal size={15} /><select value={body} onChange={e => setBody(e.target.value)} aria-label="车身类型"><option>全部车身</option>{categories.map(category => <option key={category}>{category}</option>)}</select></label></div></div>
    <div className="trim-filters" role="group" aria-label="按配置版本筛选">
      <label>预算上限（万元）<input type="number" min="0" step="0.01" placeholder="不限" value={limits.budget}
        onChange={e => setLimits({ ...limits, budget: e.target.value })} /></label>
      <label>座位数<select value={limits.seats} onChange={e => setLimits({ ...limits, seats: e.target.value })}>
        <option value="">不限</option>{[2, 5, 6, 7].map(n => <option value={n} key={n}>{n} 座</option>)}
      </select></label>
      <label>CLTC 纯电续航下限（km）<input type="number" min="0" step="1" placeholder="不限" value={limits.range}
        onChange={e => setLimits({ ...limits, range: e.target.value })} /></label>
    </div>
    <div className="result-line"><span role="status" aria-live="polite">{filtered.length} 个车系 · {matchCount} 个匹配版本</span>{filter !== '全部车型' || body !== '全部车身' || query || limits.budget || limits.seats || limits.range ? <button className="text-link" onClick={clear}>重置筛选 <X size={14} /></button> : <span>不同姿态 · 同样出众</span>}</div>{filtered.length ? <div className="car-grid">{filtered.map(({ model, choices }) => <ModelCard key={model.id} model={model} choices={choices} {...actions} />)}</div> : <div className="empty"><Search size={32} /><h2>暂时没有匹配的车型</h2><p>试试提高预算、降低续航要求或重置筛选。</p><button className="btn btn-dark" onClick={clear}>重置筛选 <ArrowRight size={16} /></button></div>}<div className="lineup-footnote"><span>01—{String(models.length).padStart(2, '0')} / THE COLLECTION</span><p>收录领克中国官网车型导航中的车型，具体配置与最新权益请查看官方车型页。</p></div></section>;
}
function ModelCard({ model: m, choices = versions.get(m.id)!, saved, compare, toggleSave, toggleCompare }: Actions & { model: Model; choices?: Version[] }) {
  return <Reveal className="model-card"><div className="card-photo"><a href={`#/model/${m.id}`} aria-label={`探索 ${m.name}`}><img src={m.image} alt={`${m.name} 外观`} loading="lazy" width="900" height="506" /></a><span className="card-tag">{m.power === '电混' ? 'EM-P 智能电混' : m.power === '纯电' ? '纯电出行' : '驾驶热爱'}</span><button className={`save-button ${saved.includes(m.id) ? 'selected' : ''}`} aria-label={`${saved.includes(m.id) ? '取消收藏' : '收藏'} ${m.name}`} aria-pressed={saved.includes(m.id)} onClick={() => toggleSave(m.id)}><Heart size={18} fill={saved.includes(m.id) ? 'currentColor' : 'none'} /></button></div><div className="card-content"><div className="card-title"><a href={`#/model/${m.id}`}><span className="car-prefix">LYNK & CO</span><h2>{m.number}<small>{m.suffix}</small></h2></a><span className="scene-tag">{m.sceneLabel}</span></div><p className="card-tagline">{m.tagline}</p><div className="card-specs"><span><Car size={14} />{m.category}</span><span>{m.power === '纯电' ? <Zap size={14} /> : <Fuel size={14} />}{m.power}</span></div><VersionChoice choices={choices} compare={compare} toggleCompare={toggleCompare}><a href={`#/model/${m.id}`}>探索车型 <ArrowUpRight size={17} /></a></VersionChoice></div></Reveal>;
}
function Philosophy() {
  return <section className="philosophy"><div className="wrap"><Reveal><div className="philosophy-head"><span className="eyebrow">MORE THAN A CAR</span><span className="small-index">02 / 不止于车</span></div><div className="philosophy-title"><h2>不被定义，<br />自成风格<span>。</span></h2><p>一台车，可以是生活的延伸。<br />是你看世界的角度，<br />也是你与世界相遇的方式。</p></div></Reveal><div className="power-grid">{powerNotes.map((n, i) => <Reveal key={n.name} className="power-card"><div className="power-top"><span>0{i + 1}</span>{i === 0 ? <Fuel /> : i === 1 ? <Zap /> : <Car />}</div><span className="eyebrow">{n.en}</span><h3>{n.title}</h3><p>{n.body}</p><a href={`#/model/${n.model}`}>感受{n.name} <ArrowUpRight size={18} /></a></Reveal>)}</div></div></section>;
}
function Explore() { const model = models.find(m => m.id === '07gt')!; return <section className="explore wrap"><div><span className="eyebrow">YOUR NEXT CHAPTER</span><h2>下一段故事，<br />由你驾驶。</h2><p>喜欢，从了解开始。选择心仪的车型，<br />前往领克官网，探索更多配置与试驾信息。</p><OfficialLink>去官网，开启下一程</OfficialLink></div><a className="explore-image" href={`#/model/${model.id}`}><img src={model.image} alt="领克 07 GT 与山野远行" loading="lazy" /><span>GO YOUR OWN WAY. <ArrowUpRight /></span></a></section>; }
function Empty({ title, text }: { title: string; text: string }) { return <div className="empty"><Car size={38} strokeWidth={1} /><h2>{title}</h2><p>{text}</p><a className="btn btn-dark" href="#/models">探索车型 <ArrowRight size={17} /></a></div>; }
function Detail({ model: m, ...actions }: Actions & { model: Model }) {
  const [slide, setSlide] = useState(0);
  const pictures = [m.image, m.scene];
  return <><section className="detail-top wrap page-top"><a className="back" href="#/models"><ArrowLeft size={16} />返回车型展厅</a><div className="detail-heading"><div><span className="eyebrow">LYNK & CO / {m.sceneLabel}</span><h1>{m.number} <small>{m.suffix}</small></h1><p>{m.tagline}</p></div><button className={`btn btn-outline ${actions.saved.includes(m.id) ? 'is-saved' : ''}`} onClick={() => actions.toggleSave(m.id)} aria-pressed={actions.saved.includes(m.id)}><Heart size={18} fill={actions.saved.includes(m.id) ? 'currentColor' : 'none'} />{actions.saved.includes(m.id) ? '已收藏' : '收藏车型'}</button></div><div className="detail-gallery"><img src={pictures[slide]} alt={`${m.name} ${slide === 0 ? '外观展示' : '场景展示'}`} /><div className="gallery-controls"><span aria-live="polite">0{slide + 1} / 02 · {slide === 0 ? '外观' : '场景'}</span><button aria-label="上一张图片" className="icon-btn" onClick={() => setSlide(1 - slide)}><ChevronLeft size={20} /></button><button aria-label="下一张图片" className="icon-btn" onClick={() => setSlide(1 - slide)}><ChevronRight size={20} /></button></div></div></section><section className="detail-story wrap"><div><span className="eyebrow">MADE FOR YOUR EVERYDAY</span><h2>{m.headline}</h2><p>{m.description}</p><div className="detail-version"><VersionChoice choices={versions.get(m.id)!} compare={actions.compare} toggleCompare={actions.toggleCompare}><OfficialLink model={m} className="text-link">配置与官方权益</OfficialLink></VersionChoice></div></div><dl className="detail-specs"><div><dt>车身形式</dt><dd>{m.category}</dd></div><div><dt>动力类型</dt><dd>{m.power}</dd></div><div><dt>座椅布局</dt><dd>{Array.isArray(m.seats) ? m.seats.join(' / ') : m.seats} 座</dd></div><div><dt>车型亮点</dt><dd className="feature-list">{m.features.map(f => <span key={f}>{f}</span>)}</dd></div></dl></section><div className="wrap detail-source"><ExternalLink size={15} /><p>车型图片及基本信息来源：<a href={m.official} target="_blank" rel="noopener noreferrer">领克官方车型页</a>。不同年款与配置可能存在差异，售价和配置以官网为准。</p></div><section className="section wrap"><SectionHead eyebrow="KEEP EXPLORING" title="也许，你还会喜欢。" /><div className="car-grid related">{models.filter(x => x.id !== m.id && (x.power === m.power || x.category === m.category)).slice(0, 3).map(x => <ModelCard key={x.id} model={x} {...actions} />)}</div></section></>;
}
function Comparison({ compare, toggleCompare, replaceVersion }: Actions & { replaceVersion: (oldKey: string, newKey: string) => void }) {
  const selected = compare.map(key => byKey.get(key)!);
  return <section className="section wrap page-top">
    <SectionHead eyebrow="SIDE BY SIDE" title="放在一起，更懂你的喜欢。" text="最多并排比较 3 个版本，可选择同一车系的不同配置。" />
    {!selected.length
      ? <Empty title="先选几位心动选手。" text="在车型卡片上选择配置版本，再点击「加入对比」。" />
      : <>
          <div className="result-line"><span>{selected.length} / 3 个版本已选</span><a href="#/models">返回车型展厅 <ArrowRight size={16} /></a></div>
          <Suspense fallback={<p role="status">正在载入车型参数…</p>}>
            <ComparisonTable columns={selected} toggle={toggleCompare} replace={replaceVersion} />
          </Suspense>
        </>}
  </section>;
}
