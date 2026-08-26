import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { InvestmentTheoryPage } from './InvestmentTheoryPage';

describe('InvestmentTheoryPage', () => {
    it('clearly separates Graham inspiration from the implemented system', () => {
        const markup = renderToStaticMarkup(<InvestmentTheoryPage />);
        expect(markup).toContain('借鉴本杰明·格雷厄姆');
        expect(markup).toContain('不宣称采用完整的格雷厄姆选股体系');
        expect(markup).toContain('(内在价值 − 当前价格) ÷ 内在价值');
    });
});
