import { TfvStatusEnum } from '../../../models/tfv-status-enum';

describe('TfvStatusEnum', () => {
    test('should define the expected values', () => {
        expect(TfvStatusEnum.Verified).toBe('VERIFIED');
        expect(TfvStatusEnum.Unverified).toBe('UNVERIFIED');
        expect(TfvStatusEnum.Pending).toBe('PENDING');
        expect(TfvStatusEnum.BwVettingSuccess).toBe('BW_VETTING_SUCCESS');
        expect(Object.values(TfvStatusEnum)).toEqual([
            'VERIFIED',
            'UNVERIFIED',
            'PENDING',
            'BW_VETTING_SUCCESS'
        ]);
    });
});
