import { useState } from 'react';
import { ChevronDown, ChevronRight, CircleHelp } from 'lucide-react';
import { ValuationDataTrace } from './ValuationDataTrace';

/* eslint-disable @typescript-eslint/no-explicit-any */
interface DCFTracePanelProps {
    data: any;
}

function money(value: unknown): string {
    const n = Number(value);
    if (!Number.isFinite(n)) return '—';
    const abs = Math.abs(n);
    if (abs >= 1e8) return `¥${(n / 1e8).toFixed(2)} 亿`;
    if (abs >= 1e4) return `¥${(n / 1e4).toFixed(2)} 万`;
    return `¥${n.toFixed(2)}`;
}

function percent(value: unknown): string {
    const n = Number(value);
    return Number.isFinite(n) ? `${(n * 100).toFixed(2)}%` : '—';
}

export function DCFTracePanel({ data }: DCFTracePanelProps) {
    const [open, setOpen] = useState(true);
    const detail = data?.valuation?.calculation_detail;
    const inputs = data?.inputs || {};
    const params = data?.parameters || {};
    if (!detail) return null;

    const projected = Array.isArray(detail.projected_fcf) ? detail.projected_fcf : [];
    const pvDetail = Array.isArray(detail.pv_projected_fcf_detail) ? detail.pv_projected_fcf_detail : [];
    const factors = Array.isArray(detail.discount_factors) ? detail.discount_factors : [];
    const pvForecast = Number(data?.valuation?.pv_projected_fcf || 0);
    const pvTerminal = Number(data?.valuation?.pv_terminal_value || 0);
    const enterprise = Number(data?.valuation?.enterprise_value || 0);
    const equity = Number(data?.valuation?.equity_value || 0);
    const perShare = Number(data?.valuation?.intrinsic_value_per_share || 0);

    return (
        <section className="dcf-trace-panel" aria-label="DCF 估值计算链路">
            <button className="dcf-trace-heading" type="button" onClick={() => setOpen((value) => !value)}>
                <span className="dcf-trace-heading-main">
                    {open ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                    <span>
                        <strong>估值链路追踪</strong>
                        <small>从财务科目到每股内在价值的可验证计算过程</small>
                    </span>
                </span>
                <span title="每个中间值均对应当前 DCF 返回结果"><CircleHelp size={16} /></span>
            </button>

            {open && (
                <div className="dcf-trace-body">
                    <div className="dcf-trace-assumptions">
                        <span>预测增长 {percent(params.growth_rate)}</span>
                        <span>WACC {percent(params.discount_rate)}</span>
                        <span>永续增长 {percent(params.terminal_growth_rate)}</span>
                        <span>预测期 {params.projection_years ?? '—'} 年</span>
                    </div>

                    <ValuationDataTrace items={data?.data_trace} title="DCF 指标与取数审计" />

                    <div className="dcf-trace-flow">
                        <article className="dcf-trace-step">
                            <div className="dcf-trace-step-index">01</div>
                            <div>
                                <h4>基准自由现金流</h4>
                                <p>FCFF = 净利润 + 折旧摊销 − 营运资本增加 − 资本支出</p>
                                <code>{money(inputs.net_income)} + {money(inputs.depreciation_amortization)} − {money(inputs.working_capital_increase ?? data?.data_trace?.find((item: any) => item.key === 'working_capital_increase')?.value)} − {money(inputs.capital_expenditure)} = {money(detail.base_fcf)}</code>
                                <div className="dcf-trace-result">经营现金流原值 {money(inputs.operating_cash_flow)} · 资本支出含子公司投资 {money(inputs.subsidiary_investment_cash)}</div>
                            </div>
                        </article>

                        <article className="dcf-trace-step dcf-trace-step-wide">
                            <div className="dcf-trace-step-index">02</div>
                            <div className="dcf-trace-step-content">
                                <h4>预测期现金流与折现</h4>
                                <p>FCFₜ = 基准 FCF × (1 + 增长率)ᵗ；PV = FCFₜ × 折现因子</p>
                                <div className="dcf-trace-table-wrap">
                                    <table className="dcf-trace-table">
                                        <thead><tr><th>期间</th><th>预测 FCF</th><th>折现因子</th><th>现值</th></tr></thead>
                                        <tbody>
                                            {projected.map((fcf: number, index: number) => (
                                                <tr key={index}>
                                                    <td>T{index + 1}</td>
                                                    <td>{money(fcf)}</td>
                                                    <td>{Number(factors[index] ?? 0).toFixed(4)}</td>
                                                    <td>{money(pvDetail[index])}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="dcf-trace-result">预测期现金流现值 = <strong>{money(pvForecast)}</strong></div>
                            </div>
                        </article>

                        <article className="dcf-trace-step">
                            <div className="dcf-trace-step-index">03</div>
                            <div>
                                <h4>终值与终值现值</h4>
                                <p>终值 FCF ÷ (WACC − 永续增长率)，再按预测期折现</p>
                                <code>{money(detail.terminal_fcf)} ÷ ({percent(params.discount_rate)} − {percent(params.terminal_growth_rate)}) = {money(data?.valuation?.terminal_value)}</code>
                                <div className="dcf-trace-result">终值现值 = <strong>{money(pvTerminal)}</strong></div>
                            </div>
                        </article>

                        <article className="dcf-trace-step dcf-trace-step-final">
                            <div className="dcf-trace-step-index">04</div>
                            <div className="dcf-trace-step-content">
                                <h4>价值桥接</h4>
                                <div className="dcf-trace-bridge">
                                    <span>企业价值</span><b>{money(pvForecast)} + {money(pvTerminal)} = {money(enterprise)}</b>
                                    <span>股权价值</span><b>{money(enterprise)} − 净债务 {money(inputs.net_debt)} = {money(equity)}</b>
                                    <span className="dcf-trace-highlight">每股内在价值</span><b className="dcf-trace-highlight">{money(equity)} ÷ {Number(inputs.shares_outstanding || 0).toLocaleString()} 股 = ¥{perShare.toFixed(2)}</b>
                                </div>
                            </div>
                        </article>
                    </div>
                </div>
            )}
        </section>
    );
}
