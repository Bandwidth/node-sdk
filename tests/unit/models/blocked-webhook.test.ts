import { BlockedWebhook } from '../../../models/blocked-webhook';
import { TfvCallbackStatusEnum } from '../../../models/tfv-callback-status-enum';
import { DecisionSourceEnum } from '../../../models/decision-source-enum';
import { VerificationStatusEnum } from '../../../models/verification-status-enum';
import { SubmissionStatusEnum } from '../../../models/submission-status-enum';

describe('BlockedWebhook', () => {
    test('should accept the expected shape', () => {
        const fixture: BlockedWebhook = {
            accountId: 'test-accountId',
            phoneNumber: 'test-phoneNumber',
            status: TfvCallbackStatusEnum.Verified,
            decisionSource: DecisionSourceEnum.Bandwidth,
            verificationStatus: VerificationStatusEnum.Verified,
            submissionStatus: SubmissionStatusEnum.Approved,
            internalTicketNumber: 'test-internalTicketNumber',
            blocked: true,
            blockedReason: 'test-blockedReason',
        };

        expect(fixture.accountId).toBe('test-accountId');
        expect(fixture.phoneNumber).toBe('test-phoneNumber');
        expect(fixture.status).toBe(TfvCallbackStatusEnum.Verified);
        expect(fixture.decisionSource).toBe(DecisionSourceEnum.Bandwidth);
        expect(fixture.verificationStatus).toBe(VerificationStatusEnum.Verified);
        expect(fixture.submissionStatus).toBe(SubmissionStatusEnum.Approved);
        expect(fixture.internalTicketNumber).toBe('test-internalTicketNumber');
        expect(fixture.blocked).toBe(true);
        expect(fixture.blockedReason).toBe('test-blockedReason');
    });
});
