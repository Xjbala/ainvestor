import { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, ChevronRight, CircleDollarSign, GitBranch, ShieldCheck, Sparkles } from 'lucide-react';
import './InvestmentTheory.css';

type ChapterId = 'principle' | 'models' | 'margin' | 'decision';

const chapters: Array<{ id: ChapterId; index: string; title: string; caption: string }> = [
    { id: 'principle', index: '01', title: '安全边际', caption: '先保护下行，再追求复利' },
    { id: 'models', index: '02', title: '价值模型', caption: '让内在价值可计算、可追溯' },
    { id: 'margin', index: '03', title: '风险缓冲', caption: '把价格与价值之间的距离量化' },
    { id: 'decision', index: '04', title: '投资决策', caption: '模型、风险与会议共同收敛' },
];

const modelCards = [
    { key: 'DCF', label: 'DCF', name: '现金流折现', description: '将未来自由现金流折算到今天。', color: 'amber', formula: 'EV = Σ PV(FCF) + PV(TV)' },
    { key: 'RIM', label: 'RIM', name: '剩余收益', description: '从账面价值出发，累加未来超额收益。', color: 'olive', formula: 'V₀ = B₀ + Σ PV(RI)' },
    { key: 'RELATIVE', label: 'PE / PB', name: '相对估值', description: '用行业可比公司的市场定价校准结果。', color: 'blue', formula: '价值 = 指标 × 可比倍数' },
    { key: 'SOTP', label: 'SOTP', name: '分部估值', description: '拆分业务单元，分别估值后汇总。', color: 'rose', formula: 'V = Σ V(segment)' },
];

const favoriteBooks = [
    {
        title: '证券分析',
        author: '本杰明·格雷厄姆 · 戴维·多德',
        label: 'VALUE / 01',
        note: '内在价值与安全边际的理论源头',
        coverClass: 'book-cover-ash',
    },
    {
        title: '聪明的投资者',
        author: '本杰明·格雷厄姆',
        label: 'VALUE / 02',
        note: '把市场先生与投资纪律带进决策',
        coverClass: 'book-cover-olive',
    },
    {
        title: '彼得·林奇的\n成功投资',
        author: '彼得·林奇',
        label: 'PRACTICE / 03',
        note: '从身边机会出发寻找成长企业',
        coverClass: 'book-cover-coral',
    },
    {
        title: '战胜华尔街',
        author: '彼得·林奇',
        label: 'PRACTICE / 04',
        note: '用研究和常识建立投资组合',
        coverClass: 'book-cover-ink',
        href: 'https://read.douban.com/ebook/49024208/?dcs=contributor-5469',
    },
];

export function InvestmentTheoryPage() {
    const [chapter, setChapter] = useState<ChapterId>('principle');
    const [model, setModel] = useState('RIM');
    const [intrinsicValue, setIntrinsicValue] = useState(182);
    const [currentPrice, setCurrentPrice] = useState(124.8);

    const margin = useMemo(() => ((intrinsicValue - currentPrice) / intrinsicValue) * 100, [intrinsicValue, currentPrice]);
    const marginStatus = margin > 30 ? '较高安全边际' : margin > 10 ? '合理缓冲区间' : '安全边际不足';
    const activeModel = modelCards.find((card) => card.key === model) || modelCards[1];

    return (
        <div className="theory-page">
            <header className="theory-hero">
                <div className="theory-hero-copy">
                    <div className="theory-kicker"><Sparkles size={14} /> VALUE INVESTING / SYSTEM MAP</div>
                    <h1>先保护下行，<br /><em>再追求复利。</em></h1>
                    <p>AI Investor 借鉴价值投资与安全边际原则，把 DCF、RIM、相对估值、SOTP 和风险门控串成一条可解释的决策路径。</p>
                    <div className="theory-hero-actions">
                        <button className="theory-primary-action" onClick={() => setChapter('models')}>探索估值模型 <ArrowUpRight size={16} /></button>
                        <span className="theory-disclaimer">理论依据 × 系统实现</span>
                    </div>
                </div>
                <div className="theory-orbit" aria-hidden="true">
                    <div className="orbit-ring orbit-ring-one" />
                    <div className="orbit-ring orbit-ring-two" />
                    <div className="orbit-ring orbit-ring-three" />
                    <div className="orbit-core"><CircleDollarSign size={25} /><span>内在<br />价值</span></div>
                    <span className="orbit-node node-dcf">DCF</span>
                    <span className="orbit-node node-rim">RIM</span>
                    <span className="orbit-node node-risk">风险</span>
                    <span className="orbit-node node-ai">AI</span>
                </div>
            </header>

            <nav className="theory-chapter-rail" aria-label="理论章节">
                {chapters.map((item) => (
                    <button key={item.id} className={`theory-chapter ${chapter === item.id ? 'active' : ''}`} onClick={() => setChapter(item.id)}>
                        <span className="chapter-index">{item.index}</span>
                        <span><strong>{item.title}</strong><small>{item.caption}</small></span>
                        <ChevronRight size={15} />
                    </button>
                ))}
            </nav>

            <section className="theory-section theory-principle-section">
                <div className="theory-section-label">{chapter === 'principle' ? '当前章节 / 01' : '核心原则'}</div>
                <div className="theory-two-column">
                    <div>
                        <h2>我们借鉴的是<br /><span>安全边际原则</span></h2>
                        <p className="theory-lead">本系统借鉴本杰明·格雷厄姆关于“价格应低于保守估计内在价值”的思想，但不宣称采用完整的格雷厄姆选股体系。</p>
                        <div className="theory-source-note"><BookOpen size={16} /><span><b>理论边界</b> 没有固定低 PE/PB、股息率或流动比率筛选；实际决策由多模型估值、风险 Agent 和投资委员会共同完成。</span></div>
                    </div>
                    <div className="theory-principle-card">
                        <div className="principle-card-top"><ShieldCheck size={20} /><span>系统实现 · Margin of Safety</span></div>
                        <div className="principle-number">{margin.toFixed(1)}<small>%</small></div>
                        <div className="principle-status">{marginStatus}</div>
                        <div className="principle-meter"><span style={{ width: `${Math.min(Math.max(margin, 0), 60) / 60 * 100}%` }} /></div>
                        <div className="principle-formula">(内在价值 − 当前价格) ÷ 内在价值</div>
                        <div className="principle-values"><span>内在价值 <b>¥{intrinsicValue.toFixed(1)}</b></span><span>当前价格 <b>¥{currentPrice.toFixed(1)}</b></span></div>
                    </div>
                </div>
            </section>

            <section className="theory-section theory-model-section">
                <div className="theory-section-heading"><div><div className="theory-section-label">02 / MODEL CONSTELLATION</div><h2>四种模型，互相校准</h2></div><p>没有单一模型是真理。方法分歧本身就是风险信号。</p></div>
                <div className="model-constellation">
                    <div className="model-constellation-center"><span>综合</span><b>公允价</b><small>风险调整后</small></div>
                    {modelCards.map((card, index) => (
                        <button key={card.key} className={`model-orbit-card model-orbit-${index} ${model === card.key ? 'selected' : ''} color-${card.color}`} onClick={() => setModel(card.key)}>
                            <span className={`model-orbit-label color-${card.color}`}>{card.label}</span><strong>{card.name}</strong><small>{card.description}</small><code>{card.formula}</code>
                        </button>
                    ))}
                </div>
                <div className="model-detail-strip"><div className="model-detail-icon color-olive"><GitBranch size={18} /></div><div><span>当前探索</span><strong>{activeModel.label} · {activeModel.name}</strong></div><p>{activeModel.description} <b>{activeModel.formula}</b></p><button onClick={() => setChapter('margin')}>查看安全边际 <ArrowUpRight size={15} /></button></div>
            </section>

            <section className="theory-section theory-interactive-section">
                <div><div className="theory-section-label">03 / INTERACTIVE EXAMPLE</div><h2>拖动价格，理解缓冲</h2><p>这是公式的可视化示例，不代表任何具体股票的投资建议。</p></div>
                <div className="theory-controls"><label>内在价值 <output>¥{intrinsicValue.toFixed(1)}</output><input type="range" min="100" max="260" step="0.1" value={intrinsicValue} onChange={(e) => setIntrinsicValue(Number(e.target.value))} /></label><label>当前价格 <output>¥{currentPrice.toFixed(1)}</output><input type="range" min="60" max="220" step="0.1" value={currentPrice} onChange={(e) => setCurrentPrice(Number(e.target.value))} /></label></div>
            </section>

            <section className="theory-section theory-books-section" aria-labelledby="favorite-books-title">
                <div className="theory-section-heading">
                    <div><div className="theory-section-label">04 / READING ROOM</div><h2 id="favorite-books-title">作者喜欢的书籍</h2></div>
                    <p>这些书构成系统的阅读背景：从价值判断，到研究方法，再到组合实践。</p>
                </div>
                <div className="theory-books-grid">
                    {favoriteBooks.map((book) => {
                        const content = (
                            <>
                                <div className={`book-cover ${book.coverClass}`}>
                                    <span className="book-cover-label">{book.label}</span>
                                    <BookOpen className="book-cover-icon" size={20} />
                                    <strong>{book.title.split('\n').map((line) => <span key={line}>{line}</span>)}</strong>
                                    <span className="book-cover-rule" />
                                    <small>AI INVESTOR<br />READING NOTES</small>
                                </div>
                                <div className="book-card-body">
                                    <div className="book-card-meta"><span>{book.author}</span>{book.href && <ArrowUpRight size={15} aria-hidden="true" />}</div>
                                    <p>{book.note}</p>
                                    {book.href && <span className="book-card-link">打开豆瓣阅读 <ArrowUpRight size={14} aria-hidden="true" /></span>}
                                </div>
                            </>
                        );
                        return book.href ? (
                            <a className="book-card" href={book.href} target="_blank" rel="noreferrer" key={book.title}>
                                {content}
                            </a>
                        ) : (
                            <article className="book-card" key={book.title}>
                                {content}
                            </article>
                        );
                    })}
                </div>
            </section>

            <footer className="theory-footer"><span>AI INVESTOR · METHOD NOTE</span><p>安全边际是系统的风险语言之一，不是单独的买入信号。模型适用性、数据完整度和分析师分歧会共同影响最终评级。</p><button onClick={() => setChapter('decision')}>查看决策路径 <ArrowUpRight size={15} /></button></footer>
        </div>
    );
}
