import { VerificationStatusEnum } from '../../../models/verification-status-enum';

describe('VerificationStatusEnum', () => {
    test('should define the expected values', () => {
        expect(VerificationStatusEnum.Verified).toBe('VERIFIED');
        expect(VerificationStatusEnum.Unverified).toBe('UNVERIFIED');
        expect(Object.values(VerificationStatusEnum)).toEqual([
            'VERIFIED',
            'UNVERIFIED'
        ]);
    });
});
