import { DecisionSourceEnum } from '../../../models/decision-source-enum';

describe('DecisionSourceEnum', () => {
    test('should define the expected values', () => {
        expect(DecisionSourceEnum.Bandwidth).toBe('BANDWIDTH');
        expect(DecisionSourceEnum.Partner).toBe('PARTNER');
        expect(Object.values(DecisionSourceEnum)).toEqual([
            'BANDWIDTH',
            'PARTNER'
        ]);
    });
});
