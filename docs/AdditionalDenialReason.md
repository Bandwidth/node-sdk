# AdditionalDenialReason


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**statusCode** | **number** | Reason code for denial. | [default to undefined]
**reason** | **string** | Explanation for why a verification request was declined. | [default to undefined]
**resubmitAllowed** | **boolean** | Whether a Toll-Free Verification request qualifies for resubmission via PUT. | [default to undefined]
**rejectionCode** | **string** | Code for the denial reason, as a string.  - Codes from Bandwidth\&#39;s review have a &#x60;TF-&#x60; prefix (for example, &#x60;TF-4001&#x60;). - Codes from Bandwidth\&#39;s third-party verification partner have no prefix (for example, &#x60;4001&#x60; or &#x60;1101&#x60;).  The numeric part matches the integer denial code returned alongside it.  For a list of rejection codes and what they mean, see [Bandwidth Toll-Free Vetting Rejection Reasons](https://www.bandwidth.com/support/en/articles/18182873-bandwidth-toll-free-vetting-rejection-reasons).  **This field will be present starting February 2, 2027.** | [optional] [default to undefined]

## Example

```typescript
import { AdditionalDenialReason } from 'bandwidth-sdk';

const instance: AdditionalDenialReason = {
    statusCode,
    reason,
    resubmitAllowed,
    rejectionCode,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
