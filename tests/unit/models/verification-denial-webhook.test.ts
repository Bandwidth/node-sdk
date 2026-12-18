import { VerificationDenialWebhook } from '../../../models/verification-denial-webhook';
import { DecisionSourceEnum } from '../../../models/decision-source-enum';
import { VerificationStatusEnum } from '../../../models/verification-status-enum';
import { SubmissionStatusEnum } from '../../../models/submission-status-enum';

describe('VerificationDenialWebhook', () => {
    test('should accept the expected shape', () => {
        const fixture: VerificationDenialWebhook = {
            accountId: 'test-accountId',
            additionalDenialReasons: [],
            declineReasonDescription: 'test-declineReasonDescription',
            denialStatusCode: 1.5,
            rejectionCode: 'test-rejectionCode',
            internalTicketNumber: 'test-internalTicketNumber',
            phoneNumber: 'test-phoneNumber',
            resubmitAllowed: true,
            status: 'test-status',
            decisionSource: DecisionSourceEnum.Bandwidth,
            verificationStatus: VerificationStatusEnum.Verified,
            submissionStatus: SubmissionStatusEnum.Approved,
            blocked: true,
            blockedReason: 'test-blockedReason',
        };

        expect(fixture.accountId).toBe('test-accountId');
        expect(fixture.additionalDenialReasons).toEqual([]);
        expect(fixture.declineReasonDescription).toBe('test-declineReasonDescription');
        expect(fixture.denialStatusCode).toBe(1.5);
        expect(fixture.rejectionCode).toBe('test-rejectionCode');
        expect(fixture.internalTicketNumber).toBe('test-internalTicketNumber');
        expect(fixture.phoneNumber).toBe('test-phoneNumber');
        expect(fixture.resubmitAllowed).toBe(true);
        expect(fixture.status).toBe('test-status');
        expect(fixture.decisionSource).toBe(DecisionSourceEnum.Bandwidth);
        expect(fixture.verificationStatus).toBe(VerificationStatusEnum.Verified);
        expect(fixture.submissionStatus).toBe(SubmissionStatusEnum.Approved);
        expect(fixture.blocked).toBe(true);
        expect(fixture.blockedReason).toBe('test-blockedReason');
    });
});
