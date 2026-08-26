import { useState } from 'react';
import { ChevronDown, ChevronRight, CircleHelp } from 'lucide-react';
import { ValuationDataTrace } from './ValuationDataTrace';

/* eslint-disable @typescript-eslint/no-explicit-any */
interface RIMTracePanelProps { data: any; }

const money = (value: unknown, digits = 2) => {
    const n = Number(value);
    return Number.isFinite(n) ? `¥${n.toFixed(digits)}` : '—';
};
const pct = (value: unknown) => {
    const n = Number(value);
    return Number.isFinite(n) ? `${(n * 100).toFixed(2)}%` : '—';
};

export function RIMTracePanel({ data }: RIMTracePanelProps) {
    const [open, setOpen] = useState(true);
    const detail = data?.valuation?.calculation_detail;
    const params = data?.parameters || {};
    const valuation = data?.valuation || {};
    if (!detail) return null;

    const eps = Array.isArray(detail.projected_eps) ? detail.projected_eps : [];
    const dps = Array.isArray(detail.projected_dps) ? detail.projected_dps : [];
    const bps = Array.isArray(detail.projected_bps) ? detail.projected_bps : [];
    const roe = Array.isArray(detail.projected_roe) ? detail.projected_roe : [];
    const ri = Array.isArray(detail.projected_ri) ? detail.projected_ri : [];
    const pvRi = Array.isArray(detail.pv_projected_ri_detail) ? detail.pv_projected_ri_detail : [];
    const factors = Array.isArray(detail.discount_factors) ? detail.discount_factors : [];
    const intrinsic = Number(valuation.intrinsic_value_per_share || 0);

    return (
        <section className="dcf-trace-panel rim-trace-panel" aria-label="剩余收益估值计算链路">
            <button className="dcf-trace-heading" type="button" onClick={() => setOpen((value) => !value)}>
                <span className="dcf-trace-heading-main">
                    {open ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                    <span><strong>剩余收益链路追踪</strong><small>从当前账面价值到每股内在价值的可验证过程</small></span>
                </span>
                <span title="每个中间值来自 RIM 结构化返回"><CircleHelp size={16} /></span>
            </button>
            {open && <div className="dcf-trace-body">
                <div className="dcf-trace-assumptions">
                    <span>股权成本 {pct(params.cost_of_equity)}</span><span>预测增长 {pct(params.growth_rate)}</span><span>股利支付率 {pct(params.payout_ratio)}</span><span>永续增长 {pct(params.terminal_growth_rate)}</span><span>预测期 {params.projection_years ?? '—'} 年</span>
                </div>
                <ValuationDataTrace items={data?.data_trace} title="RIM 指标与取数审计" />
                <div className="dcf-trace-flow">
                    <article className="dcf-trace-step"><div className="dcf-trace-step-index">01</div><div><h4>当前账面价值</h4><p>RIM 从每股账面价值出发，而不是从现金流出发。</p><code>B₀ = 归母股东权益 {money(data?.inputs?.shareholders_equity)} ÷ 总股本 {money(data?.inputs?.shares_outstanding)} = {money(detail.current_bps)}</code><div className="dcf-trace-result">EPS = 净利润 {money(data?.inputs?.net_income)} ÷ 总股本 = <strong>{money(detail.current_eps, 3)}</strong> · ROE = EPS ÷ BPS = <strong>{pct(detail.current_roe)}</strong></div></div></article>
                    <article className="dcf-trace-step dcf-trace-step-wide"><div className="dcf-trace-step-index">02</div><div className="dcf-trace-step-content"><h4>预测盈利与剩余收益</h4><p>RIₜ = EPSₜ −（股权成本 × 期初 BPSₜ）；留存收益更新下一期账面价值。</p><div className="dcf-trace-table-wrap"><table className="dcf-trace-table"><thead><tr><th>期间</th><th>EPS</th><th>DPS</th><th>BPS</th><th>ROE</th><th>RI</th><th>RI现值</th></tr></thead><tbody>{eps.map((value: number, index: number) => <tr key={index}><td>T{index + 1}</td><td>{money(value, 3)}</td><td>{money(dps[index], 3)}</td><td>{money(bps[index])}</td><td>{pct(roe[index])}</td><td>{money(ri[index], 3)}</td><td>{money(pvRi[index], 3)}</td></tr>)}</tbody></table></div><div className="dcf-trace-result">预测期剩余收益现值 = <strong>{money(valuation.pv_forecast_ri)}</strong></div></div></article>
                    <article className="dcf-trace-step"><div className="dcf-trace-step-index">03</div><div><h4>终值与折现</h4><p>终值假设剩余收益在永续阶段按增长率延续，再按股权成本折现。</p><code>TV = RIₙ × (1 + g) ÷ (r − g)</code><div className="dcf-trace-result">终值现值 = <strong>{money(valuation.pv_terminal_value)}</strong> · 折现因子 T1 = <strong>{Number(factors[0] || 0).toFixed(4)}</strong></div></div></article>
                    <article className="dcf-trace-step dcf-trace-step-final"><div className="dcf-trace-step-index">04</div><div className="dcf-trace-step-content"><h4>价值桥接</h4><div className="dcf-trace-bridge"><span>每股内在价值</span><b>{money(detail.current_bps)} + {money(valuation.pv_forecast_ri)} + {money(valuation.pv_terminal_value)} = ¥{intrinsic.toFixed(2)}</b><span>安全边际</span><b className="dcf-trace-highlight">{data?.margin_of_safety?.margin_percent != null ? `${Number(data.margin_of_safety.margin_percent).toFixed(1)}%` : '—'}</b></div><div className="dcf-trace-result">数据来源：利润表、资产负债表、当前价格和 RIM 参数</div></div></article>
                </div>
            </div>}
        </section>
    );
}
