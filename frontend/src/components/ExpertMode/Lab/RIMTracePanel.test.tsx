import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { RIMTracePanel } from './RIMTracePanel';

const fixture = {
    parameters: { cost_of_equity: 0.09, growth_rate: 0.12, payout_ratio: 0.3, terminal_growth_rate: 0.03, projection_years: 2 },
    inputs: {},
    valuation: {
        pv_forecast_ri: 8.2,
        pv_terminal_value: 12.4,
        intrinsic_value_per_share: 40.6,
        calculation_detail: {
            current_eps: 2.1, current_bps: 20, current_roe: 0.105,
            projected_eps: [2.35, 2.63], projected_dps: [0.7, 0.79], projected_bps: [21.65, 23.49],
            projected_roe: [0.108, 0.112], projected_ri: [0.4, 0.5], pv_projected_ri_detail: [0.37, 0.42], discount_factors: [0.917, 0.842],
        },
    },
    margin_of_safety: { margin_percent: 22.3 },
};

describe('RIMTracePanel', () => {
    it('renders the residual income bridge and model inputs', () => {
        const markup = renderToStaticMarkup(<RIMTracePanel data={fixture} />);
        expect(markup).toContain('剩余收益链路追踪');
        expect(markup).toContain('预测盈利与剩余收益');
        expect(markup).toContain('每股内在价值');
        expect(markup).toContain('9.00%');
    });

    it('renders metric values with source period and extraction condition', () => {
        const markup = renderToStaticMarkup(<RIMTracePanel data={{ ...fixture, data_trace: [{
            key: 'net_income', label: '净利润', value: 1234, unit: '万元', formula: '财报原始科目值',
            subject_code: 'ISF021', subject_name: '净利润', report_type: 'IS', report_period: 'annual',
            report_date: '2025-12-31', condition: '优先年报；缺失时回退到最近报告', status: 'available',
        }] }} />);
        expect(markup).toContain('指标与取数审计');
        expect(markup).toContain('ISF021');
        expect(markup).toContain('优先年报；缺失时回退到最近报告');
        expect(markup).toContain('1,234 万元');
    });

    it('falls back to no panel when structured detail is unavailable', () => {
        expect(renderToStaticMarkup(<RIMTracePanel data={{ valuation: {} }} />)).toBe('');
    });
});
