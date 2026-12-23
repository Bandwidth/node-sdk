import { TfvCallbackStatusEnum } from '../../../models/tfv-callback-status-enum';

describe('TfvCallbackStatusEnum', () => {
    test('should define the expected values', () => {
        expect(TfvCallbackStatusEnum.Verified).toBe('VERIFIED');
        expect(TfvCallbackStatusEnum.Unverified).toBe('UNVERIFIED');
        expect(TfvCallbackStatusEnum.BwVettingSuccess).toBe('BW_VETTING_SUCCESS');
        expect(Object.values(TfvCallbackStatusEnum)).toEqual([
            'VERIFIED',
            'UNVERIFIED',
            'BW_VETTING_SUCCESS'
        ]);
    });
});
