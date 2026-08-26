import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ValuationTraceView } from './ValuationTraceView';

const baseProps = {
    ticker: '600519',
    method: 'DCF',
    methods: [{ method: 'DCF', price: 182 }],
    currentPrice: 124,
    blendedPrice: 180,
    onBack: () => undefined,
};

describe('ValuationTraceView', () => {
    it('renders structured metric values when the shared valuation tool returns them', () => {
        const markup = renderToStaticMarkup(<ValuationTraceView {...baseProps} traceItems={[{
            key: 'net_income', label: '净利润', value: 1234, unit: '万元', subject_code: 'ISF021',
            report_date: '2025-12-31', status: 'available',
        }]} />);
        expect(markup).toContain('已读取同一估值工具的结构化审计数据');
        expect(markup).toContain('ISF021');
        expect(markup).toContain('2025-12-31');
    });

    it('shows loading state while structured trace is being fetched', () => {
        const markup = renderToStaticMarkup(<ValuationTraceView {...baseProps} traceLoading />);
        expect(markup).toContain('正在读取模型输入、报告期和取数条件');
    });
});
