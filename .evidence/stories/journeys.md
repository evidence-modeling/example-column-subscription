# 端到端旅程

[业务故事](story.md) · [交互地图](../delivery/release/interaction-map.json) · [OpenAPI](../delivery/release/openapi.json)

<a id="journey-author-contract-onboarding"></a>

## 作者签约、预付款与首章交付

起点故事 [`author-contract-onboarding`](story.md#story-author-contract-onboarding)

```mermaid
flowchart TD
  s1["1. 选题提案作者 · 专栏选题意向"]
  s2["2. 选题提案作者 · 试写大纲与样稿"]
  s1 --> s2
  s3["3. 选题提案作者 · 试写大纲与样稿"]
  s2 --> s3
  s4["4. 立项策划编辑 · 作者创作协议书"]
  s3 --> s4
  s5["5. 签约作者 · 预付稿费申请"]
  s4 --> s5
  s6["6. 平台签约方 · 预付稿费支付凭证"]
  s5 --> s6
  s7["7. 平台签约方 · 章节交稿申请"]
  s6 --> s7
  s8["8. 签约作者 · 章节交稿确认"]
  s7 --> s8
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-author-contract-onboarding-step-1"></a>1 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#topic-proposal` | 选题提案作者 · 专栏选题意向 | [`openRfpTopicProposal`](../delivery/release/paths/topic-proposals.json#/post) · `ev:open-topic-proposal` |
| <a id="journey-author-contract-onboarding-step-2"></a>2 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#sample-draft` | 选题提案作者 · 试写大纲与样稿 | [`proposeProposalSampleManuscript`](../delivery/release/paths/topic-proposals--proposalId--sample-manuscripts.json#/post) · `ev:propose-sample-manuscript` |
| <a id="journey-author-contract-onboarding-step-3"></a>3 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#sample-approved` | 选题提案作者 · 试写大纲与样稿 | [`proposeProposalSampleManuscript`](../delivery/release/paths/topic-proposals--proposalId--sample-manuscripts.json#/post) · `ev:propose-sample-manuscript` |
| <a id="journey-author-contract-onboarding-step-4"></a>4 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#sign-author` | 立项策划编辑 · 作者创作协议书 | [`sign-from-proposal.sample-manuscriptContractAuthorCreation`](../delivery/release/paths/sample-manuscripts--sampleManuscriptId--author-creations.json#/post) · `ev:sign-author-creation` |
| <a id="journey-author-contract-onboarding-step-5"></a>5 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#request-advance` | 签约作者 · 预付稿费申请 | [`requestRequestAdvancePayment`](../delivery/release/paths/author-creations--contractId--advance-payment.json#/post) · `ev:request-advance-payment` |
| <a id="journey-author-contract-onboarding-step-6"></a>6 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#pay-advance` | 平台签约方 · 预付稿费支付凭证 | [`confirmConfirmationAdvancePayment`](../delivery/release/paths/author-creations--contractId--advance-payment--confirmation.json#/post) · `ev:confirm-advance-payment` |
| <a id="journey-author-contract-onboarding-step-7"></a>7 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#request-ch1` | 平台签约方 · 章节交稿申请 | [`requestRequestManuscriptDelivery`](../delivery/release/paths/author-creations--contractId--manuscript-deliveries.json#/post) · `ev:request-manuscript-delivery` |
| <a id="journey-author-contract-onboarding-step-8"></a>8 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#deliver-ch1` | 签约作者 · 章节交稿确认 | [`confirmConfirmationManuscriptDelivery`](../delivery/release/paths/manuscript-delivery-requests--manuscriptDeliveryRequestId--confirmation.json#/post) · `ev:confirm-manuscript-delivery` |

<a id="journey-editor-goal-and-weekly-review"></a>

## 编辑季度目标审批与周度进度核验

起点故事 [`editor-goal-and-weekly-review`](story.md#story-editor-goal-and-weekly-review)

```mermaid
flowchart TD
  s1["1. 签约作者 · 作者创作协议书"]
  s2["2. 平台签约方 · 章节交稿申请"]
  s1 --> s2
  s3["3. 签约作者 · 章节交稿确认"]
  s2 --> s3
  s4["4. 平台签约方 · 章节交稿申请"]
  s3 --> s4
  s5["5. 签约作者 · 章节交稿确认"]
  s4 --> s5
  s6["6. 负责专栏编辑 · 编辑绩效约定书"]
  s5 --> s6
  s7["7. 负责专栏编辑 · 编辑季度目标申请"]
  s6 --> s7
  s8["8. 内容主编 · 编辑目标审批回执"]
  s7 --> s8
  s9["9. 负责专栏编辑 · 编辑季度目标申请"]
  s8 --> s9
  s10["10. 内容主编 · 编辑目标审批回执"]
  s9 --> s10
  s11["11. 内容主编 · 周度进度检查申请"]
  s10 --> s11
  s12["12. 负责专栏编辑 · 周度进度核验确认"]
  s11 --> s12
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-editor-goal-and-weekly-review-step-1"></a>1 | 作者创作协议 · [编辑周度核对所需的作者交稿](story.md#story-editorial-manuscript-delivery) | `editorial-manuscript-delivery#sign-author` | 签约作者 · 作者创作协议书 | [`signContractAuthorCreation`](../delivery/release/paths/author-creations.json#/post) · `ev:sign-author-creation` |
| <a id="journey-editor-goal-and-weekly-review-step-2"></a>2 | 作者创作协议 · [编辑周度核对所需的作者交稿](story.md#story-editorial-manuscript-delivery) | `editorial-manuscript-delivery#deliver-ch1-req` | 平台签约方 · 章节交稿申请 | [`requestRequestManuscriptDelivery`](../delivery/release/paths/author-creations--contractId--manuscript-deliveries.json#/post) · `ev:request-manuscript-delivery` |
| <a id="journey-editor-goal-and-weekly-review-step-3"></a>3 | 作者创作协议 · [编辑周度核对所需的作者交稿](story.md#story-editorial-manuscript-delivery) | `editorial-manuscript-delivery#deliver-ch1` | 签约作者 · 章节交稿确认 | [`confirmConfirmationManuscriptDelivery`](../delivery/release/paths/manuscript-delivery-requests--manuscriptDeliveryRequestId--confirmation.json#/post) · `ev:confirm-manuscript-delivery` |
| <a id="journey-editor-goal-and-weekly-review-step-4"></a>4 | 作者创作协议 · [编辑周度核对所需的作者交稿](story.md#story-editorial-manuscript-delivery) | `editorial-manuscript-delivery#deliver-ch2-req` | 平台签约方 · 章节交稿申请 | [`requestRequestManuscriptDelivery`](../delivery/release/paths/author-creations--contractId--manuscript-deliveries.json#/post) · `ev:request-manuscript-delivery` |
| <a id="journey-editor-goal-and-weekly-review-step-5"></a>5 | 作者创作协议 · [编辑周度核对所需的作者交稿](story.md#story-editorial-manuscript-delivery) | `editorial-manuscript-delivery#deliver-ch2` | 签约作者 · 章节交稿确认 | [`confirmConfirmationManuscriptDelivery`](../delivery/release/paths/manuscript-delivery-requests--manuscriptDeliveryRequestId--confirmation.json#/post) · `ev:confirm-manuscript-delivery` |
| <a id="journey-editor-goal-and-weekly-review-step-6"></a>6 | 编辑绩效约定 · [编辑季度目标审批与周度进度核验](story.md#story-editor-goal-and-weekly-review) | `editor-goal-and-weekly-review#agree-performance` | 负责专栏编辑 · 编辑绩效约定书 | [`signContractEditorPerformance`](../delivery/release/paths/editor-performances.json#/post) · `ev:sign-editor-performance` |
| <a id="journey-editor-goal-and-weekly-review-step-7"></a>7 | 编辑绩效约定 · [编辑季度目标审批与周度进度核验](story.md#story-editor-goal-and-weekly-review) | `editor-goal-and-weekly-review#goal-1` | 负责专栏编辑 · 编辑季度目标申请 | [`requestRequestEditorialGoal`](../delivery/release/paths/editor-performances--contractId--editorial-goals.json#/post) · `ev:request-editorial-goal` |
| <a id="journey-editor-goal-and-weekly-review-step-8"></a>8 | 编辑绩效约定 · [编辑季度目标审批与周度进度核验](story.md#story-editor-goal-and-weekly-review) | `editor-goal-and-weekly-review#goal-1-rejected` | 内容主编 · 编辑目标审批回执 | [`confirmConfirmationEditorialGoal`](../delivery/release/paths/editorial-goal-requests--editorialGoalRequestId--confirmation.json#/post) · `ev:confirm-editorial-goal` |
| <a id="journey-editor-goal-and-weekly-review-step-9"></a>9 | 编辑绩效约定 · [编辑季度目标审批与周度进度核验](story.md#story-editor-goal-and-weekly-review) | `editor-goal-and-weekly-review#goal-2` | 负责专栏编辑 · 编辑季度目标申请 | [`requestRequestEditorialGoal`](../delivery/release/paths/editor-performances--contractId--editorial-goals.json#/post) · `ev:request-editorial-goal` |
| <a id="journey-editor-goal-and-weekly-review-step-10"></a>10 | 编辑绩效约定 · [编辑季度目标审批与周度进度核验](story.md#story-editor-goal-and-weekly-review) | `editor-goal-and-weekly-review#goal-2-approved` | 内容主编 · 编辑目标审批回执 | [`confirmConfirmationEditorialGoal`](../delivery/release/paths/editorial-goal-requests--editorialGoalRequestId--confirmation.json#/post) · `ev:confirm-editorial-goal` |
| <a id="journey-editor-goal-and-weekly-review-step-11"></a>11 | 编辑绩效约定 · [编辑季度目标审批与周度进度核验](story.md#story-editor-goal-and-weekly-review) | `editor-goal-and-weekly-review#weekly-review-req` | 内容主编 · 周度进度检查申请 | [`requestRequestWeeklyReview`](../delivery/release/paths/editor-performances--contractId--weekly-reviews.json#/post) · `ev:request-weekly-review` |
| <a id="journey-editor-goal-and-weekly-review-step-12"></a>12 | 编辑绩效约定 · [编辑季度目标审批与周度进度核验](story.md#story-editor-goal-and-weekly-review) | `editor-goal-and-weekly-review#weekly-review-confirm` | 负责专栏编辑 · 周度进度核验确认 | [`confirmConfirmationWeeklyReview`](../delivery/release/paths/weekly-review-requests--weeklyReviewRequestId--confirmation.json#/post) · `ev:confirm-weekly-review` |

<a id="journey-prepaid-deduct"></a>

## 预付账户扣款

起点故事 [`prepaid-deduct`](story.md#story-prepaid-deduct)

```mermaid
flowchart TD
  s1["1. 预付账户持有人 · 预付费账户协议书"]
  s2["2. 预付账户发行方 · 预付账户缴存申请"]
  s1 --> s2
  s3["3. 预付账户持有人 · 预付账户缴存确认"]
  s2 --> s3
  s4["4. 预付账户持有人 · 预付费扣款申请"]
  s3 --> s4
  s5["5. 预付账户发行方 · 预付费扣款凭证"]
  s4 --> s5
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-prepaid-deduct-step-1"></a>1 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `fund-prepaid-account#open-account` | 预付账户持有人 · 预付费账户协议书 | [`signContractPrepaidAccount`](../delivery/release/paths/prepaid-accounts.json#/post) · `ev:sign-prepaid-account` |
| <a id="journey-prepaid-deduct-step-2"></a>2 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `fund-prepaid-account#request-funding` | 预付账户发行方 · 预付账户缴存申请 | [`requestRequestPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding.json#/post) · `ev:request-prepaid-funding` |
| <a id="journey-prepaid-deduct-step-3"></a>3 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `fund-prepaid-account#confirm-funding` | 预付账户持有人 · 预付账户缴存确认 | [`confirmConfirmationPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding--confirmation.json#/post) · `ev:confirm-prepaid-funding` |
| <a id="journey-prepaid-deduct-step-4"></a>4 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `prepaid-deduct#deduct-1` | 预付账户持有人 · 预付费扣款申请 | [`requestRequestPrepaidDeduction`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-deductions.json#/post) · `ev:request-prepaid-deduction` |
| <a id="journey-prepaid-deduct-step-5"></a>5 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `prepaid-deduct#deducted-1` | 预付账户发行方 · 预付费扣款凭证 | [`confirmConfirmationPrepaidDeduction`](../delivery/release/paths/prepaid-deduction-requests--prepaidDeductionRequestId--confirmation.json#/post) · `ev:confirm-prepaid-deduction` |

<a id="journey-journey-discontinued-refund"></a>

## 作者违约与读者退款

起点故事 [`reader-discontinued-refund`](story.md#story-reader-discontinued-refund)

- 角色绑定 `subscribe-core#payment-proof-slot` → [`prepaid-deduct#deducted-1`](story.md#story-prepaid-deduct) · `billing_request` ← `bill-1`

```mermaid
flowchart TD
  s1["1. 订阅方 · 专栏订阅合同"]
  s2["2. 内容提供方 · 订阅款申请"]
  s1 --> s2
  s3["3. 预付账户持有人 · 预付费账户协议书"]
  s2 --> s3
  s4["4. 预付账户发行方 · 预付账户缴存申请"]
  s3 --> s4
  s5["5. 预付账户持有人 · 预付账户缴存确认"]
  s4 --> s5
  s6["6. 预付账户持有人 · 预付费扣款申请"]
  s5 --> s6
  s7["7. 预付账户发行方 · 预付费扣款凭证"]
  s6 --> s7
  s8["8. 订阅方 · 订阅款到账确认"]
  s7 --> s8
  s9["9. 选题提案作者 · 专栏选题意向"]
  s8 --> s9
  s10["10. 选题提案作者 · 试写大纲与样稿"]
  s9 --> s10
  s11["11. 选题提案作者 · 试写大纲与样稿"]
  s10 --> s11
  s12["12. 立项策划编辑 · 作者创作协议书"]
  s11 --> s12
  s13["13. 签约作者 · 预付稿费申请"]
  s12 --> s13
  s14["14. 平台签约方 · 预付稿费支付凭证"]
  s13 --> s14
  s15["15. 平台签约方 · 章节交稿申请"]
  s14 --> s15
  s16["16. 平台签约方 · 作者断更违约金申请"]
  s15 --> s16
  s17["17. 签约作者 · 作者断更违约金回执"]
  s16 --> s17
  s18["18. 订阅方 · 专栏断更退款申请"]
  s17 --> s18
  s19["19. 内容提供方 · 断更退款及免付回执"]
  s18 --> s19
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-journey-discontinued-refund-step-1"></a>1 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#subscribe-1` | 订阅方 · 专栏订阅合同 | [`signContractSubscription`](../delivery/release/paths/subscriptions.json#/post) · `ev:sign-subscription` |
| <a id="journey-journey-discontinued-refund-step-2"></a>2 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#bill-1` | 内容提供方 · 订阅款申请 | [`requestRequestSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment.json#/post) · `ev:request-subscription-payment` |
| <a id="journey-journey-discontinued-refund-step-3"></a>3 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` | 预付账户持有人 · 预付费账户协议书 | [`signContractPrepaidAccount`](../delivery/release/paths/prepaid-accounts.json#/post) · `ev:sign-prepaid-account` |
| <a id="journey-journey-discontinued-refund-step-4"></a>4 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding` | 预付账户发行方 · 预付账户缴存申请 | [`requestRequestPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding.json#/post) · `ev:request-prepaid-funding` |
| <a id="journey-journey-discontinued-refund-step-5"></a>5 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding` | 预付账户持有人 · 预付账户缴存确认 | [`confirmConfirmationPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding--confirmation.json#/post) · `ev:confirm-prepaid-funding` |
| <a id="journey-journey-discontinued-refund-step-6"></a>6 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1` | 预付账户持有人 · 预付费扣款申请 | [`requestRequestPrepaidDeduction`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-deductions.json#/post) · `ev:request-prepaid-deduction` |
| <a id="journey-journey-discontinued-refund-step-7"></a>7 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1` | 预付账户发行方 · 预付费扣款凭证 | [`confirmConfirmationPrepaidDeduction`](../delivery/release/paths/prepaid-deduction-requests--prepaidDeductionRequestId--confirmation.json#/post) · `ev:confirm-prepaid-deduction` |
| <a id="journey-journey-discontinued-refund-step-8"></a>8 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#paid-1` | 订阅方 · 订阅款到账确认 | [`confirmConfirmationSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment--confirmation.json#/post) · `ev:confirm-subscription-payment` |
| <a id="journey-journey-discontinued-refund-step-9"></a>9 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#topic-proposal` | 选题提案作者 · 专栏选题意向 | [`openRfpTopicProposal`](../delivery/release/paths/topic-proposals.json#/post) · `ev:open-topic-proposal` |
| <a id="journey-journey-discontinued-refund-step-10"></a>10 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#sample-draft` | 选题提案作者 · 试写大纲与样稿 | [`proposeProposalSampleManuscript`](../delivery/release/paths/topic-proposals--proposalId--sample-manuscripts.json#/post) · `ev:propose-sample-manuscript` |
| <a id="journey-journey-discontinued-refund-step-11"></a>11 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#sample-approved` | 选题提案作者 · 试写大纲与样稿 | [`proposeProposalSampleManuscript`](../delivery/release/paths/topic-proposals--proposalId--sample-manuscripts.json#/post) · `ev:propose-sample-manuscript` |
| <a id="journey-journey-discontinued-refund-step-12"></a>12 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#sign-author` | 立项策划编辑 · 作者创作协议书 | [`sign-from-proposal.sample-manuscriptContractAuthorCreation`](../delivery/release/paths/sample-manuscripts--sampleManuscriptId--author-creations.json#/post) · `ev:sign-author-creation` |
| <a id="journey-journey-discontinued-refund-step-13"></a>13 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#request-advance` | 签约作者 · 预付稿费申请 | [`requestRequestAdvancePayment`](../delivery/release/paths/author-creations--contractId--advance-payment.json#/post) · `ev:request-advance-payment` |
| <a id="journey-journey-discontinued-refund-step-14"></a>14 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#pay-advance` | 平台签约方 · 预付稿费支付凭证 | [`confirmConfirmationAdvancePayment`](../delivery/release/paths/author-creations--contractId--advance-payment--confirmation.json#/post) · `ev:confirm-advance-payment` |
| <a id="journey-journey-discontinued-refund-step-15"></a>15 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#request-ch1` | 平台签约方 · 章节交稿申请 | [`requestRequestManuscriptDelivery`](../delivery/release/paths/author-creations--contractId--manuscript-deliveries.json#/post) · `ev:request-manuscript-delivery` |
| <a id="journey-journey-discontinued-refund-step-16"></a>16 | 作者创作协议 · [作者逾期交稿违约金](story.md#story-author-breach-penalty) | `author-breach-penalty#breach-penalty` | 平台签约方 · 作者断更违约金申请 | [`branch-relation.request.author-breach-penalty-request.manuscript-deliveryRequestAuthorBreachPenalty`](../delivery/release/paths/manuscript-delivery-requests--manuscriptDeliveryRequestId--compensations--author-breach-penalty.json#/post) · `ev:compensate-author-breach-penalty` |
| <a id="journey-journey-discontinued-refund-step-17"></a>17 | 作者创作协议 · [作者逾期交稿违约金](story.md#story-author-breach-penalty) | `author-breach-penalty#breach-penalty-paid` | 签约作者 · 作者断更违约金回执 | [`confirmConfirmationAuthorBreachPenalty`](../delivery/release/paths/author-breach-penalty-requests--authorBreachPenaltyRequestId--confirmation.json#/post) · `ev:confirm-author-breach-penalty` |
| <a id="journey-journey-discontinued-refund-step-18"></a>18 | 内容订阅协议 · [专栏断更退还读者订阅款](story.md#story-reader-discontinued-refund) | `reader-discontinued-refund#request-refund` | 订阅方 · 专栏断更退款申请 | [`requestRequestDiscontinuationRefund`](../delivery/release/paths/subscriptions--contractId--discontinuation-refund.json#/post) · `ev:request-discontinuation-refund` |
| <a id="journey-journey-discontinued-refund-step-19"></a>19 | 内容订阅协议 · [专栏断更退还读者订阅款](story.md#story-reader-discontinued-refund) | `reader-discontinued-refund#refunded` | 内容提供方 · 断更退款及免付回执 | [`confirmConfirmationDiscontinuationRefund`](../delivery/release/paths/subscriptions--contractId--discontinuation-refund--confirmation.json#/post) · `ev:confirm-discontinuation-refund` |

<a id="journey-journey-monthly-royalty"></a>

## 订阅收入与月度稿酬结算

起点故事 [`monthly-author-royalty`](story.md#story-monthly-author-royalty)

- 角色绑定 `subscribe-core#payment-proof-slot` → [`prepaid-deduct#deducted-1`](story.md#story-prepaid-deduct) · `billing_request` ← `bill-1`

```mermaid
flowchart TD
  s1["1. 选题提案作者 · 专栏选题意向"]
  s2["2. 选题提案作者 · 试写大纲与样稿"]
  s1 --> s2
  s3["3. 选题提案作者 · 试写大纲与样稿"]
  s2 --> s3
  s4["4. 订阅方 · 专栏订阅合同"]
  s3 --> s4
  s5["5. 内容提供方 · 订阅款申请"]
  s4 --> s5
  s6["6. 预付账户持有人 · 预付费账户协议书"]
  s5 --> s6
  s7["7. 预付账户发行方 · 预付账户缴存申请"]
  s6 --> s7
  s8["8. 预付账户持有人 · 预付账户缴存确认"]
  s7 --> s8
  s9["9. 预付账户持有人 · 预付费扣款申请"]
  s8 --> s9
  s10["10. 预付账户发行方 · 预付费扣款凭证"]
  s9 --> s10
  s11["11. 订阅方 · 订阅款到账确认"]
  s10 --> s11
  s12["12. 订阅方 · 专栏订阅合同"]
  s11 --> s12
  s13["13. 内容提供方 · 订阅款申请"]
  s12 --> s13
  s14["14. 预付账户持有人 · 预付费账户协议书"]
  s13 --> s14
  s15["15. 预付账户发行方 · 预付账户缴存申请"]
  s14 --> s15
  s16["16. 预付账户持有人 · 预付账户缴存确认"]
  s15 --> s16
  s17["17. 预付账户持有人 · 预付费扣款申请"]
  s16 --> s17
  s18["18. 预付账户发行方 · 预付费扣款凭证"]
  s17 --> s18
  s19["19. 订阅方 · 订阅款到账确认"]
  s18 --> s19
  s20["20. 立项策划编辑 · 作者创作协议书"]
  s19 --> s20
  s21["21. 签约作者 · 预付稿费申请"]
  s20 --> s21
  s22["22. 平台签约方 · 预付稿费支付凭证"]
  s21 --> s22
  s23["23. 平台签约方 · 章节交稿申请"]
  s22 --> s23
  s24["24. 签约作者 · 章节交稿确认"]
  s23 --> s24
  s25["25. 签约作者 · 专栏分成结算申请"]
  s24 --> s25
  s26["26. 平台签约方 · 专栏分成结算回执"]
  s25 --> s26
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-journey-monthly-royalty-step-1"></a>1 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#topic-proposal` | 选题提案作者 · 专栏选题意向 | [`openRfpTopicProposal`](../delivery/release/paths/topic-proposals.json#/post) · `ev:open-topic-proposal` |
| <a id="journey-journey-monthly-royalty-step-2"></a>2 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#sample-draft` | 选题提案作者 · 试写大纲与样稿 | [`proposeProposalSampleManuscript`](../delivery/release/paths/topic-proposals--proposalId--sample-manuscripts.json#/post) · `ev:propose-sample-manuscript` |
| <a id="journey-journey-monthly-royalty-step-3"></a>3 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#sample-approved` | 选题提案作者 · 试写大纲与样稿 | [`proposeProposalSampleManuscript`](../delivery/release/paths/topic-proposals--proposalId--sample-manuscripts.json#/post) · `ev:propose-sample-manuscript` |
| <a id="journey-journey-monthly-royalty-step-4"></a>4 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `sub1#subscribe-1` | 订阅方 · 专栏订阅合同 | [`signContractSubscription`](../delivery/release/paths/subscriptions.json#/post) · `ev:sign-subscription` |
| <a id="journey-journey-monthly-royalty-step-5"></a>5 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `sub1#bill-1` | 内容提供方 · 订阅款申请 | [`requestRequestSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment.json#/post) · `ev:request-subscription-payment` |
| <a id="journey-journey-monthly-royalty-step-6"></a>6 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `sub1/@payment-proof-slot/fund-prepaid-account#open-account` | 预付账户持有人 · 预付费账户协议书 | [`signContractPrepaidAccount`](../delivery/release/paths/prepaid-accounts.json#/post) · `ev:sign-prepaid-account` |
| <a id="journey-journey-monthly-royalty-step-7"></a>7 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `sub1/@payment-proof-slot/fund-prepaid-account#request-funding` | 预付账户发行方 · 预付账户缴存申请 | [`requestRequestPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding.json#/post) · `ev:request-prepaid-funding` |
| <a id="journey-journey-monthly-royalty-step-8"></a>8 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `sub1/@payment-proof-slot/fund-prepaid-account#confirm-funding` | 预付账户持有人 · 预付账户缴存确认 | [`confirmConfirmationPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding--confirmation.json#/post) · `ev:confirm-prepaid-funding` |
| <a id="journey-journey-monthly-royalty-step-9"></a>9 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `sub1/@payment-proof-slot/prepaid-deduct#deduct-1` | 预付账户持有人 · 预付费扣款申请 | [`requestRequestPrepaidDeduction`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-deductions.json#/post) · `ev:request-prepaid-deduction` |
| <a id="journey-journey-monthly-royalty-step-10"></a>10 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `sub1/@payment-proof-slot/prepaid-deduct#deducted-1` | 预付账户发行方 · 预付费扣款凭证 | [`confirmConfirmationPrepaidDeduction`](../delivery/release/paths/prepaid-deduction-requests--prepaidDeductionRequestId--confirmation.json#/post) · `ev:confirm-prepaid-deduction` |
| <a id="journey-journey-monthly-royalty-step-11"></a>11 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `sub1#paid-1` | 订阅方 · 订阅款到账确认 | [`confirmConfirmationSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment--confirmation.json#/post) · `ev:confirm-subscription-payment` |
| <a id="journey-journey-monthly-royalty-step-12"></a>12 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `sub2#subscribe-1` | 订阅方 · 专栏订阅合同 | [`signContractSubscription`](../delivery/release/paths/subscriptions.json#/post) · `ev:sign-subscription` |
| <a id="journey-journey-monthly-royalty-step-13"></a>13 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `sub2#bill-1` | 内容提供方 · 订阅款申请 | [`requestRequestSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment.json#/post) · `ev:request-subscription-payment` |
| <a id="journey-journey-monthly-royalty-step-14"></a>14 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `sub2/@payment-proof-slot/fund-prepaid-account#open-account` | 预付账户持有人 · 预付费账户协议书 | [`signContractPrepaidAccount`](../delivery/release/paths/prepaid-accounts.json#/post) · `ev:sign-prepaid-account` |
| <a id="journey-journey-monthly-royalty-step-15"></a>15 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `sub2/@payment-proof-slot/fund-prepaid-account#request-funding` | 预付账户发行方 · 预付账户缴存申请 | [`requestRequestPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding.json#/post) · `ev:request-prepaid-funding` |
| <a id="journey-journey-monthly-royalty-step-16"></a>16 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `sub2/@payment-proof-slot/fund-prepaid-account#confirm-funding` | 预付账户持有人 · 预付账户缴存确认 | [`confirmConfirmationPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding--confirmation.json#/post) · `ev:confirm-prepaid-funding` |
| <a id="journey-journey-monthly-royalty-step-17"></a>17 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `sub2/@payment-proof-slot/prepaid-deduct#deduct-1` | 预付账户持有人 · 预付费扣款申请 | [`requestRequestPrepaidDeduction`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-deductions.json#/post) · `ev:request-prepaid-deduction` |
| <a id="journey-journey-monthly-royalty-step-18"></a>18 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `sub2/@payment-proof-slot/prepaid-deduct#deducted-1` | 预付账户发行方 · 预付费扣款凭证 | [`confirmConfirmationPrepaidDeduction`](../delivery/release/paths/prepaid-deduction-requests--prepaidDeductionRequestId--confirmation.json#/post) · `ev:confirm-prepaid-deduction` |
| <a id="journey-journey-monthly-royalty-step-19"></a>19 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `sub2#paid-1` | 订阅方 · 订阅款到账确认 | [`confirmConfirmationSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment--confirmation.json#/post) · `ev:confirm-subscription-payment` |
| <a id="journey-journey-monthly-royalty-step-20"></a>20 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#sign-author` | 立项策划编辑 · 作者创作协议书 | [`sign-from-proposal.sample-manuscriptContractAuthorCreation`](../delivery/release/paths/sample-manuscripts--sampleManuscriptId--author-creations.json#/post) · `ev:sign-author-creation` |
| <a id="journey-journey-monthly-royalty-step-21"></a>21 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#request-advance` | 签约作者 · 预付稿费申请 | [`requestRequestAdvancePayment`](../delivery/release/paths/author-creations--contractId--advance-payment.json#/post) · `ev:request-advance-payment` |
| <a id="journey-journey-monthly-royalty-step-22"></a>22 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#pay-advance` | 平台签约方 · 预付稿费支付凭证 | [`confirmConfirmationAdvancePayment`](../delivery/release/paths/author-creations--contractId--advance-payment--confirmation.json#/post) · `ev:confirm-advance-payment` |
| <a id="journey-journey-monthly-royalty-step-23"></a>23 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#request-ch1` | 平台签约方 · 章节交稿申请 | [`requestRequestManuscriptDelivery`](../delivery/release/paths/author-creations--contractId--manuscript-deliveries.json#/post) · `ev:request-manuscript-delivery` |
| <a id="journey-journey-monthly-royalty-step-24"></a>24 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#deliver-ch1` | 签约作者 · 章节交稿确认 | [`confirmConfirmationManuscriptDelivery`](../delivery/release/paths/manuscript-delivery-requests--manuscriptDeliveryRequestId--confirmation.json#/post) · `ev:confirm-manuscript-delivery` |
| <a id="journey-journey-monthly-royalty-step-25"></a>25 | 作者创作协议 · [作者月度分成抵扣结算](story.md#story-monthly-author-royalty) | `monthly-author-royalty#request-royalty` | 签约作者 · 专栏分成结算申请 | [`requestRequestRoyaltySettlement`](../delivery/release/paths/author-creations--contractId--royalty-settlements.json#/post) · `ev:request-royalty-settlement` |
| <a id="journey-journey-monthly-royalty-step-26"></a>26 | 作者创作协议 · [作者月度分成抵扣结算](story.md#story-monthly-author-royalty) | `monthly-author-royalty#settle-royalty` | 平台签约方 · 专栏分成结算回执 | [`confirmConfirmationRoyaltySettlement`](../delivery/release/paths/royalty-settlement-requests--royaltySettlementRequestId--confirmation.json#/post) · `ev:confirm-royalty-settlement` |

<a id="journey-journey-subscribe-prepaid"></a>

## 预付账户订阅

起点故事 [`subscribe-core`](story.md#story-subscribe-core)

- 角色绑定 `subscribe-core#payment-proof-slot` → [`prepaid-deduct#deducted-1`](story.md#story-prepaid-deduct) · `billing_request` ← `bill-1`

```mermaid
flowchart TD
  s1["1. 订阅方 · 专栏订阅合同"]
  s2["2. 内容提供方 · 订阅款申请"]
  s1 --> s2
  s3["3. 预付账户持有人 · 预付费账户协议书"]
  s2 --> s3
  s4["4. 预付账户发行方 · 预付账户缴存申请"]
  s3 --> s4
  s5["5. 预付账户持有人 · 预付账户缴存确认"]
  s4 --> s5
  s6["6. 预付账户持有人 · 预付费扣款申请"]
  s5 --> s6
  s7["7. 预付账户发行方 · 预付费扣款凭证"]
  s6 --> s7
  s8["8. 订阅方 · 订阅款到账确认"]
  s7 --> s8
  s9["9. 订阅方 · 专栏开通申请"]
  s8 --> s9
  s10["10. 内容提供方 · 阅读权限开通回执"]
  s9 --> s10
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-journey-subscribe-prepaid-step-1"></a>1 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#subscribe-1` | 订阅方 · 专栏订阅合同 | [`signContractSubscription`](../delivery/release/paths/subscriptions.json#/post) · `ev:sign-subscription` |
| <a id="journey-journey-subscribe-prepaid-step-2"></a>2 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#bill-1` | 内容提供方 · 订阅款申请 | [`requestRequestSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment.json#/post) · `ev:request-subscription-payment` |
| <a id="journey-journey-subscribe-prepaid-step-3"></a>3 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` | 预付账户持有人 · 预付费账户协议书 | [`signContractPrepaidAccount`](../delivery/release/paths/prepaid-accounts.json#/post) · `ev:sign-prepaid-account` |
| <a id="journey-journey-subscribe-prepaid-step-4"></a>4 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding` | 预付账户发行方 · 预付账户缴存申请 | [`requestRequestPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding.json#/post) · `ev:request-prepaid-funding` |
| <a id="journey-journey-subscribe-prepaid-step-5"></a>5 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding` | 预付账户持有人 · 预付账户缴存确认 | [`confirmConfirmationPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding--confirmation.json#/post) · `ev:confirm-prepaid-funding` |
| <a id="journey-journey-subscribe-prepaid-step-6"></a>6 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1` | 预付账户持有人 · 预付费扣款申请 | [`requestRequestPrepaidDeduction`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-deductions.json#/post) · `ev:request-prepaid-deduction` |
| <a id="journey-journey-subscribe-prepaid-step-7"></a>7 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1` | 预付账户发行方 · 预付费扣款凭证 | [`confirmConfirmationPrepaidDeduction`](../delivery/release/paths/prepaid-deduction-requests--prepaidDeductionRequestId--confirmation.json#/post) · `ev:confirm-prepaid-deduction` |
| <a id="journey-journey-subscribe-prepaid-step-8"></a>8 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#paid-1` | 订阅方 · 订阅款到账确认 | [`confirmConfirmationSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment--confirmation.json#/post) · `ev:confirm-subscription-payment` |
| <a id="journey-journey-subscribe-prepaid-step-9"></a>9 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#open` | 订阅方 · 专栏开通申请 | [`requestRequestAccess`](../delivery/release/paths/subscriptions--contractId--access.json#/post) · `ev:request-access` |
| <a id="journey-journey-subscribe-prepaid-step-10"></a>10 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#grant` | 内容提供方 · 阅读权限开通回执 | [`confirmConfirmationAccess`](../delivery/release/paths/subscriptions--contractId--access--confirmation.json#/post) · `ev:confirm-access` |

<a id="journey-journey-subscribe-third-party"></a>

## 第三方代付订阅

起点故事 [`subscribe-core`](story.md#story-subscribe-core)

- 角色绑定 `subscribe-core#payment-proof-slot` → [`third-party-pay#transfer`](story.md#story-third-party-pay) · `billing_request` ← `bill-1`

```mermaid
flowchart TD
  s1["1. 订阅方 · 专栏订阅合同"]
  s2["2. 内容提供方 · 订阅款申请"]
  s1 --> s2
  s3["3. 付款委托方 · 代付委托书"]
  s2 --> s3
  s4["4. 代付服务方 · 扣款授权申请"]
  s3 --> s4
  s5["5. 付款委托方 · 扣款授权回执"]
  s4 --> s5
  s6["6. 付款委托方 · 代付指令"]
  s5 --> s6
  s7["7. 代付服务方 · 代付支付凭证"]
  s6 --> s7
  s8["8. 订阅方 · 订阅款到账确认"]
  s7 --> s8
  s9["9. 订阅方 · 专栏开通申请"]
  s8 --> s9
  s10["10. 内容提供方 · 阅读权限开通回执"]
  s9 --> s10
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-journey-subscribe-third-party-step-1"></a>1 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#subscribe-1` | 订阅方 · 专栏订阅合同 | [`signContractSubscription`](../delivery/release/paths/subscriptions.json#/post) · `ev:sign-subscription` |
| <a id="journey-journey-subscribe-third-party-step-2"></a>2 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#bill-1` | 内容提供方 · 订阅款申请 | [`requestRequestSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment.json#/post) · `ev:request-subscription-payment` |
| <a id="journey-journey-subscribe-third-party-step-3"></a>3 | 第三方代付协议 · [第三方代付](story.md#story-third-party-pay) | `subscribe-core/@payment-proof-slot/third-party-pay#mandate` | 付款委托方 · 代付委托书 | [`signContractPaymentMandate`](../delivery/release/paths/payment-mandates.json#/post) · `ev:sign-payment-mandate` |
| <a id="journey-journey-subscribe-third-party-step-4"></a>4 | 第三方代付协议 · [第三方代付](story.md#story-third-party-pay) | `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit` | 代付服务方 · 扣款授权申请 | [`requestRequestAuthorization`](../delivery/release/paths/payment-mandates--contractId--authorization.json#/post) · `ev:request-authorization` |
| <a id="journey-journey-subscribe-third-party-step-5"></a>5 | 第三方代付协议 · [第三方代付](story.md#story-third-party-pay) | `subscribe-core/@payment-proof-slot/third-party-pay#authorize` | 付款委托方 · 扣款授权回执 | [`confirmConfirmationAuthorization`](../delivery/release/paths/payment-mandates--contractId--authorization--confirmation.json#/post) · `ev:confirm-authorization` |
| <a id="journey-journey-subscribe-third-party-step-6"></a>6 | 第三方代付协议 · [第三方代付](story.md#story-third-party-pay) | `subscribe-core/@payment-proof-slot/third-party-pay#instruct` | 付款委托方 · 代付指令 | [`requestRequestTransfer`](../delivery/release/paths/payment-mandates--contractId--transfer.json#/post) · `ev:request-transfer` |
| <a id="journey-journey-subscribe-third-party-step-7"></a>7 | 第三方代付协议 · [第三方代付](story.md#story-third-party-pay) | `subscribe-core/@payment-proof-slot/third-party-pay#transfer` | 代付服务方 · 代付支付凭证 | [`confirmConfirmationTransfer`](../delivery/release/paths/payment-mandates--contractId--transfer--confirmation.json#/post) · `ev:confirm-transfer` |
| <a id="journey-journey-subscribe-third-party-step-8"></a>8 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#paid-1` | 订阅方 · 订阅款到账确认 | [`confirmConfirmationSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment--confirmation.json#/post) · `ev:confirm-subscription-payment` |
| <a id="journey-journey-subscribe-third-party-step-9"></a>9 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#open` | 订阅方 · 专栏开通申请 | [`requestRequestAccess`](../delivery/release/paths/subscriptions--contractId--access.json#/post) · `ev:request-access` |
| <a id="journey-journey-subscribe-third-party-step-10"></a>10 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#grant` | 内容提供方 · 阅读权限开通回执 | [`confirmConfirmationAccess`](../delivery/release/paths/subscriptions--contractId--access--confirmation.json#/post) · `ev:confirm-access` |
