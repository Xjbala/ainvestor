import { AlertTriangle, CheckCircle2, Database, GitBranch } from 'lucide-react';

/* eslint-disable @typescript-eslint/no-explicit-any */
interface ValuationDataTraceProps {
    items?: any[];
    title?: string;
}

function formatValue(value: unknown, unit?: string): string {
    const number = Number(value);
    if (!Number.isFinite(number)) return '—';
    const suffix = unit === '%' ? '%' : unit ? ` ${unit}` : '';
    const display = Math.abs(number) >= 100000000
        ? `${(number / 100000000).toFixed(2)} 亿`
        : Math.abs(number) >= 10000
            ? `${(number / 10000).toFixed(2)} 万`
            : number.toLocaleString('zh-CN', { maximumFractionDigits: 4 });
    return `${display}${suffix}`;
}

function statusLabel(status: string): string {
    if (status === 'fallback') return '回退取数';
    if (status === 'missing') return '缺失 / 按 0';
    if (status === 'derived') return '派生计算';
    return '已取数';
}

export function ValuationDataTrace({ items, title = '指标与取数审计' }: ValuationDataTraceProps) {
    if (!Array.isArray(items) || items.length === 0) return null;

    return (
        <section className="valuation-data-trace" aria-label={title}>
            <div className="valuation-data-trace-heading">
                <div><Database size={16} /><strong>{title}</strong><span>逐项核对模型输入与派生指标</span></div>
                <span className="valuation-data-trace-legend"><CheckCircle2 size={13} /> 数据状态可追溯</span>
            </div>
            <div className="valuation-data-trace-table-wrap">
                <table className="valuation-data-trace-table">
                    <thead><tr><th>指标</th><th>实际值</th><th>公式 / 来源</th><th>报告期</th><th>取数条件</th><th>状态</th></tr></thead>
                    <tbody>
                        {items.map((item, index) => {
                            const status = String(item?.status || 'available');
                            const isAlert = status === 'missing' || status === 'fallback';
                            return (
                                <tr key={`${item?.key || 'trace'}-${index}`} className={isAlert ? `trace-${status}` : ''}>
                                    <td><b>{item?.label || item?.key || '—'}</b><small>{item?.subject_code ? `${item.subject_code} · ${item.subject_name || ''}` : item?.subject_name || '派生指标'}</small></td>
                                    <td className="trace-value">{formatValue(item?.value, item?.unit)}</td>
                                    <td><code>{item?.formula || '—'}</code>{item?.source && <small className="trace-source"><GitBranch size={11} />{item.source}</small>}</td>
                                    <td>{item?.report_date || '—'}<small>{item?.report_type || '—'} / {item?.report_period || '—'}</small></td>
                                    <td className="trace-condition">{item?.condition || '—'}</td>
                                    <td><span className={`trace-status trace-status-${status}`}>{isAlert && <AlertTriangle size={12} />}{statusLabel(status)}</span></td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
