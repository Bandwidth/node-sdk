import { SubmissionStatusEnum } from '../../../models/submission-status-enum';

describe('SubmissionStatusEnum', () => {
    test('should define the expected values', () => {
        expect(SubmissionStatusEnum.Pending).toBe('PENDING');
        expect(SubmissionStatusEnum.Approved).toBe('APPROVED');
        expect(SubmissionStatusEnum.Rejected).toBe('REJECTED');
        expect(SubmissionStatusEnum.BwVettingSuccess).toBe('BW_VETTING_SUCCESS');
        expect(Object.values(SubmissionStatusEnum)).toEqual([
            'PENDING',
            'APPROVED',
            'REJECTED',
            'BW_VETTING_SUCCESS'
        ]);
    });
});
