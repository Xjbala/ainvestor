import { AlertTriangle, ArrowLeft, ArrowUpRight, CheckCircle2, CircleHelp, Database, GitBranch } from 'lucide-react';
import './AIMode.css';

interface ValuationTraceViewProps {
    ticker?: string;
    method: string;
    methods: Array<{ method: string; price: number | null; note?: string }>;
    currentPrice?: number | null;
    blendedPrice?: number | null;
    traceItems?: Array<Record<string, unknown>>;
    traceLoading?: boolean;
    onBack: () => void;
    onOpenExpert?: () => void;
}

const labels: Record<string, string> = { DCF: 'DCF 现金流折现', RI: '剩余收益 RIM', RIM: '剩余收益 RIM', RELATIVE: '相对估值', SOTP: 'SOTP 分部估值' };

export function ValuationTraceView({ ticker, method, methods, currentPrice, blendedPrice, traceItems, traceLoading, onBack, onOpenExpert }: ValuationTraceViewProps) {
    const active = methods.find((item) => item.method === method) || methods.find((item) => item.method === 'RI') || methods[0];
    const activeLabel = labels[active?.method || method] || method;
    const price = active?.price ?? null;
    const upside = price != null && currentPrice ? ((price - currentPrice) / currentPrice) * 100 : null;
    const isRim = active?.method === 'RI' || active?.method === 'RIM';
    const steps = isRim
        ? [['01', '当前账面价值', '从每股账面价值 BPS 出发，建立估值锚点。'], ['02', '预测 EPS / DPS / BPS / ROE', '基于增长率与股利支付率预测未来盈利和账面价值。'], ['03', '剩余收益 RI', 'RI = EPS − 股权成本 × 期初 BPS，提取超过资本成本的收益。'], ['04', '折现与终值', '将预测期 RI 和永续阶段终值折现回今天。'], ['05', '每股内在价值', 'BPS + 预测期 RI 现值 + 终值现值，形成 RIM 估值。']]
        : [['01', '基准财务数据', '读取 Agent 估值工具返回的结构化财务输入和模型假设。'], ['02', '预测与模型计算', '按当前模型的增长、倍数或分部假设计算未来价值。'], ['03', '折现 / 可比校准', '将未来价值折算至当前时点，或用行业可比定价校准。'], ['04', '风险与分歧检查', '结合 WACC、终值占比、方法分歧和风险门控。'], ['05', '模型隐含价值', '输出该方法的隐含价，并参与综合公允价融合。']];

    return (
        <section className="ai-trace-page" aria-label="AI 估值链路">
            <div className="ai-trace-topbar"><button className="ai-trace-back" onClick={onBack}><ArrowLeft size={16} /> 返回 AI 分析</button><span>AI 估值链路 / {ticker || '—'}</span><span className="ai-trace-source"><CheckCircle2 size={14} /> 结构化结果优先</span></div>
            <div className="ai-trace-hero"><div><span className="ai-report-eyebrow">METHOD TRACE · {active?.method || method}</span><h1>{activeLabel}</h1><p>点击 AI 分析中的方法结果进入这里，查看模型如何从输入走向隐含价值。当前 AI 输出若未携带完整中间值，会明确标记数据可用性。</p></div><div className="ai-trace-price"><span>模型隐含价</span><strong>{price != null ? `¥${price.toFixed(2)}` : '—'}</strong>{upside != null && <em className={upside >= 0 ? 'positive' : 'negative'}>{upside >= 0 ? '+' : ''}{upside.toFixed(1)}% vs 当前价</em>}</div></div>
            <div className="ai-trace-layout"><div className="ai-trace-steps">{steps.map(([index, title, description]) => <article key={index} className="ai-trace-step"><span className="ai-trace-index">{index}</span><div><h3>{title}</h3><p>{description}</p></div><CircleHelp size={15} /></article>)}<section className="ai-trace-audit"><div className="ai-trace-audit-heading"><Database size={16} /><strong>指标取数可用性</strong><span>{traceLoading ? '正在读取结构化估值结果…' : traceItems?.length ? '已读取同一估值工具的结构化审计数据' : '当前仅有 AI 工具摘要'}</span></div>{traceLoading ? <div className="ai-trace-summary-only"><Database size={16} /><span>正在读取模型输入、报告期和取数条件…</span></div> : traceItems?.length ? <div className="ai-trace-audit-grid">{traceItems.map((item, index) => <div key={`${String(item.key || 'item')}-${index}`}><b>{String(item.label || item.key || '指标')}</b><strong>{item.value == null ? '—' : String(item.value)} {item.unit ? String(item.unit) : ''}</strong><small>{String(item.subject_code || '派生指标')} · {String(item.report_date || '—')} · {String(item.status || '已取数')}</small></div>)}</div> : <div className="ai-trace-summary-only"><AlertTriangle size={16} /><span>AI 输出没有逐科目数值、报告期和回退记录，本页不补造中间值。下方隐含价仅是 Agent 工具摘要；打开专家模式可查看完整取数审计。</span></div>}</section></div><aside className="ai-trace-aside"><div className="ai-trace-aside-title"><GitBranch size={17} /> 当前融合上下文</div><div className="ai-trace-context-row"><span>综合公允价</span><b>{blendedPrice != null ? `¥${blendedPrice.toFixed(2)}` : '—'}</b></div><div className="ai-trace-context-row"><span>当前价格</span><b>{currentPrice != null ? `¥${currentPrice.toFixed(2)}` : '—'}</b></div><div className="ai-trace-method-list">{methods.map((item) => <div key={item.method} className={item.method === active?.method ? 'active' : ''}><span>{labels[item.method] || item.method}</span><b>{item.price != null ? `¥${item.price.toFixed(2)}` : '—'}</b></div>)}</div><div className="ai-trace-note"><CircleHelp size={14} /><span>AI 模式展示 Agent 工具输出摘要。要查看完整科目来源和逐年中间值，请进入专家模式。</span></div>{onOpenExpert && <button className="ai-trace-expert-link" onClick={onOpenExpert}>打开专家模式完整模型 <ArrowUpRight size={15} /></button>}</aside></div>
        </section>
    );
}
