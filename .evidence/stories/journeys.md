# 端到端旅程

[业务故事](story.md) · [交互地图](../delivery/release/interaction-map.json) · [OpenAPI](../delivery/release/openapi.json)

## 正常端到端旅程

<a id="journey-journey-monthly-royalty"></a>

### 订阅收入与月度稿酬结算

起点故事 [`monthly-author-royalty`](story.md#story-monthly-author-royalty)

- 前置绑定 `sub1` · 第一位订阅读者
- 前置绑定 `sub2` · 第二位订阅读者 · 时钟偏移 `+P2D` · 演练步骤 `subscribe-1`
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
| <a id="journey-journey-monthly-royalty-step-1"></a>1 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#topic-proposal` | 选题提案作者 · 专栏选题意向 | [`openRfpTopicProposal`](../delivery/release/openapi.json#/paths/~1topic-proposals/post) · `ev:open-topic-proposal` |
| <a id="journey-journey-monthly-royalty-step-2"></a>2 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#sample-draft` | 选题提案作者 · 试写大纲与样稿 | [`proposeProposalSampleManuscript`](../delivery/release/openapi.json#/paths/~1topic-proposals~1%7BproposalId%7D~1sample-manuscripts/post) · `ev:propose-sample-manuscript` |
| <a id="journey-journey-monthly-royalty-step-3"></a>3 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#sample-approved` | 选题提案作者 · 试写大纲与样稿 | [`proposeProposalSampleManuscript`](../delivery/release/openapi.json#/paths/~1topic-proposals~1%7BproposalId%7D~1sample-manuscripts/post) · `ev:propose-sample-manuscript` |
| <a id="journey-journey-monthly-royalty-step-4"></a>4 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `sub1#subscribe-1` | 订阅方 · 专栏订阅合同 | [`signContractSubscription`](../delivery/release/openapi.json#/paths/~1subscriptions/post) · `ev:sign-subscription` |
| <a id="journey-journey-monthly-royalty-step-5"></a>5 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `sub1#bill-1` | 内容提供方 · 订阅款申请 | [`requestRequestSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment/post) · `ev:request-subscription-payment` |
| <a id="journey-journey-monthly-royalty-step-6"></a>6 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `sub1/@payment-proof-slot/fund-prepaid-account#open-account` | 预付账户持有人 · 预付费账户协议书 | [`signContractPrepaidAccount`](../delivery/release/openapi.json#/paths/~1prepaid-accounts/post) · `ev:sign-prepaid-account` |
| <a id="journey-journey-monthly-royalty-step-7"></a>7 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `sub1/@payment-proof-slot/fund-prepaid-account#request-funding` | 预付账户发行方 · 预付账户缴存申请 | [`requestRequestPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding/post) · `ev:request-prepaid-funding` |
| <a id="journey-journey-monthly-royalty-step-8"></a>8 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `sub1/@payment-proof-slot/fund-prepaid-account#confirm-funding` | 预付账户持有人 · 预付账户缴存确认 | [`confirmConfirmationPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding~1confirmation/post) · `ev:confirm-prepaid-funding` |
| <a id="journey-journey-monthly-royalty-step-9"></a>9 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `sub1/@payment-proof-slot/prepaid-deduct#deduct-1` | 预付账户持有人 · 预付费扣款申请 | [`requestRequestPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-deductions/post) · `ev:request-prepaid-deduction` |
| <a id="journey-journey-monthly-royalty-step-10"></a>10 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `sub1/@payment-proof-slot/prepaid-deduct#deducted-1` | 预付账户发行方 · 预付费扣款凭证 | [`confirmConfirmationPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-deduction-requests~1%7BprepaidDeductionRequestId%7D~1confirmation/post) · `ev:confirm-prepaid-deduction` |
| <a id="journey-journey-monthly-royalty-step-11"></a>11 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `sub1#paid-1` | 订阅方 · 订阅款到账确认 | [`confirmConfirmationSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment~1confirmation/post) · `ev:confirm-subscription-payment` |
| <a id="journey-journey-monthly-royalty-step-12"></a>12 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `sub2#subscribe-1` | 订阅方 · 专栏订阅合同 | [`signContractSubscription`](../delivery/release/openapi.json#/paths/~1subscriptions/post) · `ev:sign-subscription` |
| <a id="journey-journey-monthly-royalty-step-13"></a>13 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `sub2#bill-1` | 内容提供方 · 订阅款申请 | [`requestRequestSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment/post) · `ev:request-subscription-payment` |
| <a id="journey-journey-monthly-royalty-step-14"></a>14 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `sub2/@payment-proof-slot/fund-prepaid-account#open-account` | 预付账户持有人 · 预付费账户协议书 | [`signContractPrepaidAccount`](../delivery/release/openapi.json#/paths/~1prepaid-accounts/post) · `ev:sign-prepaid-account` |
| <a id="journey-journey-monthly-royalty-step-15"></a>15 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `sub2/@payment-proof-slot/fund-prepaid-account#request-funding` | 预付账户发行方 · 预付账户缴存申请 | [`requestRequestPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding/post) · `ev:request-prepaid-funding` |
| <a id="journey-journey-monthly-royalty-step-16"></a>16 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `sub2/@payment-proof-slot/fund-prepaid-account#confirm-funding` | 预付账户持有人 · 预付账户缴存确认 | [`confirmConfirmationPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding~1confirmation/post) · `ev:confirm-prepaid-funding` |
| <a id="journey-journey-monthly-royalty-step-17"></a>17 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `sub2/@payment-proof-slot/prepaid-deduct#deduct-1` | 预付账户持有人 · 预付费扣款申请 | [`requestRequestPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-deductions/post) · `ev:request-prepaid-deduction` |
| <a id="journey-journey-monthly-royalty-step-18"></a>18 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `sub2/@payment-proof-slot/prepaid-deduct#deducted-1` | 预付账户发行方 · 预付费扣款凭证 | [`confirmConfirmationPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-deduction-requests~1%7BprepaidDeductionRequestId%7D~1confirmation/post) · `ev:confirm-prepaid-deduction` |
| <a id="journey-journey-monthly-royalty-step-19"></a>19 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `sub2#paid-1` | 订阅方 · 订阅款到账确认 | [`confirmConfirmationSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment~1confirmation/post) · `ev:confirm-subscription-payment` |
| <a id="journey-journey-monthly-royalty-step-20"></a>20 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#sign-author` | 立项策划编辑 · 作者创作协议书 | [`sign-from-proposal.sample-manuscriptContractAuthorCreation`](../delivery/release/openapi.json#/paths/~1sample-manuscripts~1%7BsampleManuscriptId%7D~1author-creations/post) · `ev:sign-author-creation` |
| <a id="journey-journey-monthly-royalty-step-21"></a>21 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#request-advance` | 签约作者 · 预付稿费申请 | [`requestRequestAdvancePayment`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1advance-payment/post) · `ev:request-advance-payment` |
| <a id="journey-journey-monthly-royalty-step-22"></a>22 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#pay-advance` | 平台签约方 · 预付稿费支付凭证 | [`confirmConfirmationAdvancePayment`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1advance-payment~1confirmation/post) · `ev:confirm-advance-payment` |
| <a id="journey-journey-monthly-royalty-step-23"></a>23 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#request-ch1` | 平台签约方 · 章节交稿申请 | [`requestRequestManuscriptDelivery`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1manuscript-deliveries/post) · `ev:request-manuscript-delivery` |
| <a id="journey-journey-monthly-royalty-step-24"></a>24 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#deliver-ch1` | 签约作者 · 章节交稿确认 | [`confirmConfirmationManuscriptDelivery`](../delivery/release/openapi.json#/paths/~1manuscript-delivery-requests~1%7BmanuscriptDeliveryRequestId%7D~1confirmation/post) · `ev:confirm-manuscript-delivery` |
| <a id="journey-journey-monthly-royalty-step-25"></a>25 | 作者创作协议 · [作者月度分成抵扣结算](story.md#story-monthly-author-royalty) | `monthly-author-royalty#request-royalty` | 签约作者 · 专栏分成结算申请 | [`requestRequestRoyaltySettlement`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1royalty-settlements/post) · `ev:request-royalty-settlement` |
| <a id="journey-journey-monthly-royalty-step-26"></a>26 | 作者创作协议 · [作者月度分成抵扣结算](story.md#story-monthly-author-royalty) | `monthly-author-royalty#settle-royalty` | 平台签约方 · 专栏分成结算回执 | [`confirmConfirmationRoyaltySettlement`](../delivery/release/openapi.json#/paths/~1royalty-settlement-requests~1%7BroyaltySettlementRequestId%7D~1confirmation/post) · `ev:confirm-royalty-settlement` |

#### 端到端分幕总览

| 幕 | 短故事 | 上下文 | 步数 | 关键产出凭证 | 移交目标 |
| --- | --- | --- | --- | --- | --- |
| 1 | 作者提交选题并审稿 | 专栏立项磋商 | 3 | 试写大纲与样稿 | 第 8 幕 |
| 2 | 订阅、确认到账与开通（sub1 · 第一位订阅读者） | 内容订阅协议 | 3 | 订阅款申请（应付订阅款 ¥39\.00）、订阅款到账确认（到账金额 ¥39\.00） | 第 4 幕、第 9 幕 |
| 3 | 预付费账户开户与缴存（sub1/@payment\-proof\-slot/） | 预付费账户协议 | 3 | 预付费账户协议书（账户可用余额 ¥100\.00）、预付账户缴存确认（实缴金额 ¥100\.00） | 第 4 幕 |
| 4 | 预付账户扣款（sub1/@payment\-proof\-slot/ · 第一位订阅读者） | 预付费账户协议 | 2 | 预付费扣款凭证（实际扣款金额 ¥39\.00） | 第 2 幕 |
| 5 | 订阅、确认到账与开通（sub2 · 第二位订阅读者） | 内容订阅协议 | 3 | 订阅款申请（应付订阅款 ¥39\.00）、订阅款到账确认（到账金额 ¥39\.00） | 第 7 幕、第 9 幕 |
| 6 | 预付费账户开户与缴存（sub2/@payment\-proof\-slot/） | 预付费账户协议 | 3 | 预付费账户协议书（账户可用余额 ¥100\.00）、预付账户缴存确认（实缴金额 ¥100\.00） | 第 7 幕 |
| 7 | 预付账户扣款（sub2/@payment\-proof\-slot/ · 第二位订阅读者） | 预付费账户协议 | 2 | 预付费扣款凭证（实际扣款金额 ¥39\.00） | 第 5 幕 |
| 8 | 作者签约、预付款与首章交付 | 作者创作协议 | 5 | 作者创作协议书（预付稿费 ¥15\.00、断更违约金 ¥100\.00）、预付稿费支付凭证（实付预付稿费 ¥15\.00）、章节交稿确认 | 第 9 幕 |
| 9 | 作者月度分成抵扣结算 | 作者创作协议 | 2 | 专栏分成结算回执（实付分成金额 ¥8\.40） | — |

<details>
<summary>第 1 幕 · 作者提交选题并审稿</summary>

#### 1. 选题提案作者提交《专栏选题意向》

2026年8月1日 09:00 UTC · 选题提案作者（用户） → 立项策划编辑（用户）

[`openRfpTopicProposal`](../delivery/release/openapi.json#/paths/~1topic-proposals/post) · `ev:open-topic-proposal`

选题提案作者（专栏作者）在立项磋商渠道向立项策划编辑（专栏编辑）提交《专栏选题意向》，拟定选题为系统设计内功、计划30篇。

##### 专栏选题意向

- 约定文章数：30
- 发起时间：2026年8月1日 09:00 UTC
- 选题名称：系统设计内功
- 截止时间：2026年8月8日 09:00 UTC（按「专栏选题意向自发起起 7 天有效」自动核算）

> **协同待办**：待选题提案作者于2026年8月8日 09:00 UTC前接续试写大纲与样稿。

#### 2. 选题提案作者提交《试写大纲与样稿》

2026年8月3日 09:00 UTC · 选题提案作者（用户） → 立项策划编辑（用户）

[`proposeProposalSampleManuscript`](../delivery/release/openapi.json#/paths/~1topic-proposals~1%7BproposalId%7D~1sample-manuscripts/post) · `ev:propose-sample-manuscript`

- **承接第 1 幕第 1 步**：选题提案作者提交《专栏选题意向》

选题提案作者围绕选题意向提交第1版《试写大纲与样稿》，此时累计试写样稿为1篇。

##### 试写大纲与样稿

- 累计试写篇数：1
- 发起时间：2026年8月3日 09:00 UTC
- 大纲版本：v1
- 截止时间：2026年8月10日 09:00 UTC（按「试写大纲与样稿自提交起 7 天有效」自动核算）

> **协同待办**：待选题提案作者接续试写大纲与样稿。

#### 3. 选题提案作者修订《试写大纲与样稿》

2026年8月5日 09:00 UTC · 选题提案作者（用户） → 立项策划编辑（用户）

[`proposeProposalSampleManuscript`](../delivery/release/openapi.json#/paths/~1topic-proposals~1%7BproposalId%7D~1sample-manuscripts/post) · `ev:propose-sample-manuscript`

- **承接第 1 幕第 1 步**：选题提案作者提交《专栏选题意向》
- **承接第 1 幕第 2 步**：选题提案作者提交《试写大纲与样稿》

选题提案作者根据策划编辑建议打磨大纲并补充试写，提交第2版《试写大纲与样稿》，累计试写样稿达到3篇。这一版通过评审，结果记入《专栏立项评审凭证》。

##### 试写大纲与样稿

- 累计试写篇数：3
- 发起时间：2026年8月5日 09:00 UTC
- 大纲版本：v2
- 截止时间：2026年8月12日 09:00 UTC（按「试写大纲与样稿自提交起 7 天有效」自动核算）

> **协同待办**：待立项策划编辑接续作者创作协议书。

</details>

<details>
<summary>第 2 幕 · 订阅、确认到账与开通（sub1 · 第一位订阅读者）</summary>

#### 1. 订阅方签署《专栏订阅合同》

2026年8月10日 09:00 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`signContractSubscription`](../delivery/release/openapi.json#/paths/~1subscriptions/post) · `ev:sign-subscription`

订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

##### 专栏订阅合同

- 订阅标价：¥39\.00
- 订阅专栏编号：column\-system\-design
- 签订时间：2026年8月10日 09:00 UTC

> **协同待办**：待内容提供方接续订阅款申请。

#### 2. 内容提供方发出《订阅款申请》

2026年8月10日 09:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`requestRequestSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment/post) · `ev:request-subscription-payment`

- **承接第 2 幕第 1 步**：订阅方签署《专栏订阅合同》

内容提供方就该笔订阅发出39元的《订阅款申请》。

##### 订阅款申请

- 发起时间：2026年8月10日 09:00 UTC
- 应付订阅款：¥39\.00（按「应付订阅款等于合同标价」自动核算）
- 截止时间：2026年8月11日 09:00 UTC（按「订阅款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待订阅方于2026年8月11日 09:00 UTC前接续订阅款到账确认。

#### 3. 订阅方登记《订阅款到账确认》

2026年8月10日 10:15 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`confirmConfirmationSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment~1confirmation/post) · `ev:confirm-subscription-payment`

- **承接第 2 幕第 2 步**：内容提供方发出《订阅款申请》
- **承接第 4 幕第 2 步**：预付账户发行方出具《预付费扣款凭证》

这一步以《订阅款申请》、《预付费扣款凭证》为依据。

2026年8月10日 10:15 UTC，订阅方以《预付费扣款凭证》作为《订阅到账依据》，向内容提供方登记《订阅款到账确认》。

##### 订阅款到账确认

- 确认时间：2026年8月10日 10:15 UTC
- 到账金额：¥39\.00（按「到账金额取自支付凭证角色的实付金额」自动核算）
- 原代付回执编号：《预付费扣款凭证》（按「沿用支付凭证角色签发的回执编号」自动核算）

> **协同待办**：待签约作者接续专栏分成结算申请。

</details>

<details>
<summary>第 3 幕 · 预付费账户开户与缴存（sub1/@payment-proof-slot/）</summary>

#### 1. 预付账户持有人签署《预付费账户协议书》

2026年8月10日 08:30 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`signContractPrepaidAccount`](../delivery/release/openapi.json#/paths/~1prepaid-accounts/post) · `ev:sign-prepaid-account`

预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

##### 预付费账户协议书

- 账户可用余额：¥100\.00
- 签订时间：2026年8月10日 08:30 UTC

> **协同待办**：待接续预付账户缴存申请、预付费扣款申请，责任方待明确。

#### 2. 预付账户发行方发出《预付账户缴存申请》

2026年8月10日 08:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`requestRequestPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding/post) · `ev:request-prepaid-funding`

- **承接第 3 幕第 1 步**：预付账户持有人签署《预付费账户协议书》

预付账户发行方发出100元的《预付账户缴存申请》。

##### 预付账户缴存申请

- 发起时间：2026年8月10日 08:30 UTC
- 应缴存金额：¥100\.00（按「应缴存金额等于预付费账户约定余额」自动核算）
- 截止时间：2026年8月11日 08:30 UTC（按「预付账户缴存申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户持有人于2026年8月11日 08:30 UTC前接续预付账户缴存确认。

#### 3. 预付账户持有人签发《预付账户缴存确认》

2026年8月10日 08:45 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`confirmConfirmationPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding~1confirmation/post) · `ev:confirm-prepaid-funding`

- **承接第 3 幕第 2 步**：预付账户发行方发出《预付账户缴存申请》

预付账户持有人缴存100元并签发《预付账户缴存确认》。

##### 预付账户缴存确认

- 实缴金额：¥100\.00
- 确认时间：2026年8月10日 08:45 UTC

> **协同待办**：待预付账户持有人接续预付费扣款申请。

</details>

<details>
<summary>第 4 幕 · 预付账户扣款（sub1/@payment-proof-slot/ · 第一位订阅读者）</summary>

#### 1. 预付账户持有人提交《预付费扣款申请》

2026年8月10日 09:30 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`requestRequestPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-deductions/post) · `ev:request-prepaid-deduction`

- **承接第 2 幕第 2 步**：内容提供方发出《订阅款申请》
- **承接第 3 幕第 1 步**：预付账户持有人签署《预付费账户协议书》
- **承接第 3 幕第 3 步**：预付账户持有人签发《预付账户缴存确认》

预付账户持有人提交一笔39元的《预付费扣款申请》。

##### 预付费扣款申请

- 申请扣款金额：¥39\.00
- 对应订阅款申请编号：《订阅款申请》
- 发起时间：2026年8月10日 09:30 UTC
- 截止时间：2026年8月11日 09:30 UTC（按「预付费扣款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户发行方于2026年8月11日 09:30 UTC前接续预付费扣款凭证。

#### 2. 预付账户发行方出具《预付费扣款凭证》

2026年8月10日 09:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`confirmConfirmationPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-deduction-requests~1%7BprepaidDeductionRequestId%7D~1confirmation/post) · `ev:confirm-prepaid-deduction`

- **承接第 4 幕第 1 步**：预付账户持有人提交《预付费扣款申请》

预付账户发行方按《预付费扣款申请》扣款39元，向预付账户持有人出具《预付费扣款凭证》。这份凭证作为该笔订阅付款的《订阅到账依据》。

##### 预付费扣款凭证（扮演：订阅到账依据）

- 确认时间：2026年8月10日 09:30 UTC
- 实际扣款金额：¥39\.00（按「实扣金额取自预付费扣款申请金额」自动核算）
- 对应订阅款申请编号：《订阅款申请》（按「预付费扣款凭证沿用扣款申请指定的订阅款申请编号」自动核算）

> **协同待办**：待订阅方接续订阅款到账确认。

</details>

<details>
<summary>第 5 幕 · 订阅、确认到账与开通（sub2 · 第二位订阅读者）</summary>

#### 1. 订阅方签署《专栏订阅合同》

2026年8月12日 09:00 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`signContractSubscription`](../delivery/release/openapi.json#/paths/~1subscriptions/post) · `ev:sign-subscription`

订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

##### 专栏订阅合同

- 订阅标价：¥39\.00
- 订阅专栏编号：column\-system\-design
- 签订时间：2026年8月12日 09:00 UTC

> **协同待办**：待内容提供方接续订阅款申请。

#### 2. 内容提供方发出《订阅款申请》

2026年8月12日 09:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`requestRequestSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment/post) · `ev:request-subscription-payment`

- **承接第 5 幕第 1 步**：订阅方签署《专栏订阅合同》

内容提供方就该笔订阅发出39元的《订阅款申请》。

##### 订阅款申请

- 发起时间：2026年8月12日 09:00 UTC
- 应付订阅款：¥39\.00（按「应付订阅款等于合同标价」自动核算）
- 截止时间：2026年8月13日 09:00 UTC（按「订阅款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待订阅方于2026年8月13日 09:00 UTC前接续订阅款到账确认。

#### 3. 订阅方登记《订阅款到账确认》

2026年8月12日 10:15 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`confirmConfirmationSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment~1confirmation/post) · `ev:confirm-subscription-payment`

- **承接第 5 幕第 2 步**：内容提供方发出《订阅款申请》
- **承接第 7 幕第 2 步**：预付账户发行方出具《预付费扣款凭证》

这一步以《订阅款申请》、《预付费扣款凭证》为依据。

2026年8月12日 10:15 UTC，订阅方以《预付费扣款凭证》作为《订阅到账依据》，向内容提供方登记《订阅款到账确认》。

##### 订阅款到账确认

- 确认时间：2026年8月12日 10:15 UTC
- 到账金额：¥39\.00（按「到账金额取自支付凭证角色的实付金额」自动核算）
- 原代付回执编号：《预付费扣款凭证》（按「沿用支付凭证角色签发的回执编号」自动核算）

> **协同待办**：待签约作者接续专栏分成结算申请。

</details>

<details>
<summary>第 6 幕 · 预付费账户开户与缴存（sub2/@payment-proof-slot/）</summary>

#### 1. 预付账户持有人签署《预付费账户协议书》

2026年8月10日 08:30 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`signContractPrepaidAccount`](../delivery/release/openapi.json#/paths/~1prepaid-accounts/post) · `ev:sign-prepaid-account`

预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

##### 预付费账户协议书

- 账户可用余额：¥100\.00
- 签订时间：2026年8月10日 08:30 UTC

> **协同待办**：待接续预付账户缴存申请、预付费扣款申请，责任方待明确。

#### 2. 预付账户发行方发出《预付账户缴存申请》

2026年8月10日 08:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`requestRequestPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding/post) · `ev:request-prepaid-funding`

- **承接第 6 幕第 1 步**：预付账户持有人签署《预付费账户协议书》

预付账户发行方发出100元的《预付账户缴存申请》。

##### 预付账户缴存申请

- 发起时间：2026年8月10日 08:30 UTC
- 应缴存金额：¥100\.00（按「应缴存金额等于预付费账户约定余额」自动核算）
- 截止时间：2026年8月11日 08:30 UTC（按「预付账户缴存申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户持有人于2026年8月11日 08:30 UTC前接续预付账户缴存确认。

#### 3. 预付账户持有人签发《预付账户缴存确认》

2026年8月10日 08:45 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`confirmConfirmationPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding~1confirmation/post) · `ev:confirm-prepaid-funding`

- **承接第 6 幕第 2 步**：预付账户发行方发出《预付账户缴存申请》

预付账户持有人缴存100元并签发《预付账户缴存确认》。

##### 预付账户缴存确认

- 实缴金额：¥100\.00
- 确认时间：2026年8月10日 08:45 UTC

> **协同待办**：待预付账户持有人接续预付费扣款申请。

</details>

<details>
<summary>第 7 幕 · 预付账户扣款（sub2/@payment-proof-slot/ · 第二位订阅读者）</summary>

#### 1. 预付账户持有人提交《预付费扣款申请》

2026年8月12日 09:30 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`requestRequestPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-deductions/post) · `ev:request-prepaid-deduction`

- **承接第 5 幕第 2 步**：内容提供方发出《订阅款申请》
- **承接第 6 幕第 1 步**：预付账户持有人签署《预付费账户协议书》
- **承接第 6 幕第 3 步**：预付账户持有人签发《预付账户缴存确认》

预付账户持有人提交一笔39元的《预付费扣款申请》。

##### 预付费扣款申请

- 申请扣款金额：¥39\.00
- 对应订阅款申请编号：《订阅款申请》
- 发起时间：2026年8月12日 09:30 UTC
- 截止时间：2026年8月13日 09:30 UTC（按「预付费扣款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户发行方于2026年8月13日 09:30 UTC前接续预付费扣款凭证。

#### 2. 预付账户发行方出具《预付费扣款凭证》

2026年8月12日 09:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`confirmConfirmationPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-deduction-requests~1%7BprepaidDeductionRequestId%7D~1confirmation/post) · `ev:confirm-prepaid-deduction`

- **承接第 7 幕第 1 步**：预付账户持有人提交《预付费扣款申请》

预付账户发行方按《预付费扣款申请》扣款39元，向预付账户持有人出具《预付费扣款凭证》。这份凭证作为该笔订阅付款的《订阅到账依据》。

##### 预付费扣款凭证（扮演：订阅到账依据）

- 确认时间：2026年8月12日 09:30 UTC
- 实际扣款金额：¥39\.00（按「实扣金额取自预付费扣款申请金额」自动核算）
- 对应订阅款申请编号：《订阅款申请》（按「预付费扣款凭证沿用扣款申请指定的订阅款申请编号」自动核算）

> **协同待办**：待订阅方接续订阅款到账确认。

</details>

<details>
<summary>第 8 幕 · 作者签约、预付款与首章交付</summary>

#### 1. 立项策划编辑签署《作者创作协议书》

2026年8月6日 09:00 UTC · 立项策划编辑（用户） → 选题提案作者（用户）

[`sign-from-proposal.sample-manuscriptContractAuthorCreation`](../delivery/release/openapi.json#/paths/~1sample-manuscripts~1%7BsampleManuscriptId%7D~1author-creations/post) · `ev:sign-author-creation`

- **承接第 1 幕第 3 步**：选题提案作者修订《试写大纲与样稿》

立项策划编辑接受选题提案作者提交的第2版《试写大纲与样稿》，签署《作者创作协议书》。双方约定预付稿费15元、分成比例30%、断更违约金100元。

##### 作者创作协议书

- 预付稿费：¥15\.00
- 断更违约金：¥100\.00
- 约定交稿总篇数：30
- 分成比例基点：3000
- 分成结算周期天数：30
- 签约专栏编号：column\-system\-design
- 签订时间：2026年8月6日 09:00 UTC

> **协同待办**：待接续预付稿费申请、章节交稿申请、专栏分成结算申请，责任方待明确。

#### 2. 签约作者提交《预付稿费申请》

2026年8月6日 10:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`requestRequestAdvancePayment`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1advance-payment/post) · `ev:request-advance-payment`

- **承接第 8 幕第 1 步**：立项策划编辑签署《作者创作协议书》

签约作者依协议向平台签约方提交《预付稿费申请》，应收预付款自动核算为15元。

##### 预付稿费申请

- 发起时间：2026年8月6日 10:00 UTC
- 应付预付稿费：¥15\.00（按「应付预付稿费等于协议约定预付款金额」自动核算）
- 截止时间：2026年8月9日 10:00 UTC（按「预付稿费申请自发起起 72 小时有效」自动核算）

> **协同待办**：待平台签约方于2026年8月9日 10:00 UTC前接续预付稿费支付凭证。

#### 3. 平台签约方出具《预付稿费支付凭证》

2026年8月6日 12:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`confirmConfirmationAdvancePayment`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1advance-payment~1confirmation/post) · `ev:confirm-advance-payment`

- **承接第 8 幕第 2 步**：签约作者提交《预付稿费申请》

平台签约方向签约作者支付15元预付稿费并出具《预付稿费支付凭证》，后续结算分成时须先抵扣该笔预付款。

##### 预付稿费支付凭证

- 实付预付稿费：¥15\.00
- 确认时间：2026年8月6日 12:00 UTC

> **协同待办**：待签约作者接续专栏分成结算申请。

#### 4. 平台签约方发出《章节交稿申请》

2026年8月7日 09:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`requestRequestManuscriptDelivery`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1manuscript-deliveries/post) · `ev:request-manuscript-delivery`

- **承接第 8 幕第 1 步**：立项策划编辑签署《作者创作协议书》

平台签约方围绕领域章节标的向签约作者发出第1章的《章节交稿申请》，交稿窗口7天。

##### 章节交稿申请

- 章节序号：1
- 约定章节编号：chapter\-sd\-01
- 发起时间：2026年8月7日 09:00 UTC
- 交稿截止时间：2026年8月14日 09:00 UTC（按「章节交稿申请自发起起 7 天内交稿」自动核算）

> **协同待办**：待签约作者于2026年8月14日 09:00 UTC前接续章节交稿确认。

#### 5. 签约作者出具《章节交稿确认》

2026年8月8日 15:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`confirmConfirmationManuscriptDelivery`](../delivery/release/openapi.json#/paths/~1manuscript-delivery-requests~1%7BmanuscriptDeliveryRequestId%7D~1confirmation/post) · `ev:confirm-manuscript-delivery`

- **承接第 8 幕第 4 步**：平台签约方发出《章节交稿申请》

签约作者按期完成第1章文稿创作并落入专栏出版领域标的，出具《章节交稿确认》。

##### 章节交稿确认

- 交稿确认时间：2026年8月8日 15:00 UTC
- 交付章节序号：1（按「交稿确认沿用申请指定的章节序号」自动核算）
- 交付章节编号：chapter\-sd\-01（按「交稿确认沿用申请指定的章节编号」自动核算）

</details>

<details open>
<summary>第 9 幕 · 作者月度分成抵扣结算</summary>

#### 1. 签约作者提交《专栏分成结算申请》

2026年9月1日 09:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`requestRequestRoyaltySettlement`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1royalty-settlements/post) · `ev:request-royalty-settlement`

- **承接第 2 幕第 3 步**：订阅方登记《订阅款到账确认》
- **承接第 5 幕第 3 步**：订阅方登记《订阅款到账确认》
- **承接第 8 幕第 1 步**：立项策划编辑签署《作者创作协议书》
- **承接第 8 幕第 3 步**：平台签约方出具《预付稿费支付凭证》

签约作者汇总8月两笔共计78元的《订阅款到账确认》并关联已付15元预付稿费凭证，提交《专栏分成结算申请》。系统按30%分成率自动核算毛分成23\.40元，先抵扣15元预付款后得出盈余实付8\.40元。

##### 专栏分成结算申请

- 周期订阅实收总额：¥78\.00
- 发起时间：2026年9月1日 09:00 UTC
- 结算周期结束时间：2026年8月31日 23:59:59 UTC
- 结算周期起始时间：2026年8月1日 00:00 UTC
- 预付款抵扣金额：¥15\.00（按「按已付预付款金额对毛分成执行先抵扣」自动核算）
- 税前毛分成金额：¥23\.40（按「按订阅实收总额与分成比例核算税前毛分成」自动核算）
- 盈余实付分成金额：¥8\.40（按「扣除预付抵扣后计算作者盈余实付分成金额」自动核算）
- 截止时间：2026年9月8日 09:00 UTC（按「专栏分成结算申请自发起起 7 天内完成支付」自动核算）

> **协同待办**：待平台签约方于2026年9月8日 09:00 UTC前接续专栏分成结算回执。

#### 2. 平台签约方出具《专栏分成结算回执》

2026年9月2日 10:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`confirmConfirmationRoyaltySettlement`](../delivery/release/openapi.json#/paths/~1royalty-settlement-requests~1%7BroyaltySettlementRequestId%7D~1confirmation/post) · `ev:confirm-royalty-settlement`

- **承接第 9 幕第 1 步**：签约作者提交《专栏分成结算申请》

平台签约方在结算窗口内向签约作者支付8\.40元盈余分成，并出具《专栏分成结算回执》闭合本期收益结算。

##### 专栏分成结算回执

- 实付分成金额：¥8\.40
- 确认时间：2026年9月2日 10:00 UTC

</details>

<a id="journey-journey-subscribe-prepaid"></a>

### 预付账户订阅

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
| <a id="journey-journey-subscribe-prepaid-step-1"></a>1 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#subscribe-1` | 订阅方 · 专栏订阅合同 | [`signContractSubscription`](../delivery/release/openapi.json#/paths/~1subscriptions/post) · `ev:sign-subscription` |
| <a id="journey-journey-subscribe-prepaid-step-2"></a>2 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#bill-1` | 内容提供方 · 订阅款申请 | [`requestRequestSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment/post) · `ev:request-subscription-payment` |
| <a id="journey-journey-subscribe-prepaid-step-3"></a>3 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` | 预付账户持有人 · 预付费账户协议书 | [`signContractPrepaidAccount`](../delivery/release/openapi.json#/paths/~1prepaid-accounts/post) · `ev:sign-prepaid-account` |
| <a id="journey-journey-subscribe-prepaid-step-4"></a>4 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding` | 预付账户发行方 · 预付账户缴存申请 | [`requestRequestPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding/post) · `ev:request-prepaid-funding` |
| <a id="journey-journey-subscribe-prepaid-step-5"></a>5 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding` | 预付账户持有人 · 预付账户缴存确认 | [`confirmConfirmationPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding~1confirmation/post) · `ev:confirm-prepaid-funding` |
| <a id="journey-journey-subscribe-prepaid-step-6"></a>6 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1` | 预付账户持有人 · 预付费扣款申请 | [`requestRequestPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-deductions/post) · `ev:request-prepaid-deduction` |
| <a id="journey-journey-subscribe-prepaid-step-7"></a>7 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1` | 预付账户发行方 · 预付费扣款凭证 | [`confirmConfirmationPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-deduction-requests~1%7BprepaidDeductionRequestId%7D~1confirmation/post) · `ev:confirm-prepaid-deduction` |
| <a id="journey-journey-subscribe-prepaid-step-8"></a>8 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#paid-1` | 订阅方 · 订阅款到账确认 | [`confirmConfirmationSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment~1confirmation/post) · `ev:confirm-subscription-payment` |
| <a id="journey-journey-subscribe-prepaid-step-9"></a>9 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#open` | 订阅方 · 专栏开通申请 | [`requestRequestAccess`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1access/post) · `ev:request-access` |
| <a id="journey-journey-subscribe-prepaid-step-10"></a>10 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#grant` | 内容提供方 · 阅读权限开通回执 | [`confirmConfirmationAccess`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1access~1confirmation/post) · `ev:confirm-access` |

#### 端到端分幕总览

| 幕 | 短故事 | 上下文 | 步数 | 关键产出凭证 | 移交目标 |
| --- | --- | --- | --- | --- | --- |
| 1 | 订阅、确认到账与开通 | 内容订阅协议 | 5 | 订阅款申请（应付订阅款 ¥39\.00）、阅读权限开通回执 | 第 3 幕 |
| 2 | 预付费账户开户与缴存（subscribe\-core/@payment\-proof\-slot/） | 预付费账户协议 | 3 | 预付费账户协议书（账户可用余额 ¥100\.00）、预付账户缴存确认（实缴金额 ¥100\.00） | 第 3 幕 |
| 3 | 预付账户扣款（subscribe\-core/@payment\-proof\-slot/） | 预付费账户协议 | 2 | 预付费扣款凭证（实际扣款金额 ¥39\.00） | 第 1 幕 |

<details open>
<summary>第 1 幕 · 订阅、确认到账与开通</summary>

#### 1. 订阅方签署《专栏订阅合同》

2026年8月10日 09:00 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`signContractSubscription`](../delivery/release/openapi.json#/paths/~1subscriptions/post) · `ev:sign-subscription`

订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

##### 专栏订阅合同

- 订阅标价：¥39\.00
- 订阅专栏编号：column\-system\-design
- 签订时间：2026年8月10日 09:00 UTC

> **协同待办**：待内容提供方接续订阅款申请。

#### 2. 内容提供方发出《订阅款申请》

2026年8月10日 09:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`requestRequestSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment/post) · `ev:request-subscription-payment`

- **承接第 1 幕第 1 步**：订阅方签署《专栏订阅合同》

内容提供方就该笔订阅发出39元的《订阅款申请》。

##### 订阅款申请

- 发起时间：2026年8月10日 09:00 UTC
- 应付订阅款：¥39\.00（按「应付订阅款等于合同标价」自动核算）
- 截止时间：2026年8月11日 09:00 UTC（按「订阅款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待订阅方于2026年8月11日 09:00 UTC前接续订阅款到账确认。

#### 3. 订阅方登记《订阅款到账确认》

2026年8月10日 10:15 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`confirmConfirmationSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment~1confirmation/post) · `ev:confirm-subscription-payment`

- **承接第 1 幕第 2 步**：内容提供方发出《订阅款申请》
- **承接第 3 幕第 2 步**：预付账户发行方出具《预付费扣款凭证》

这一步以《订阅款申请》、《预付费扣款凭证》为依据。

2026年8月10日 10:15 UTC，订阅方以《预付费扣款凭证》作为《订阅到账依据》，向内容提供方登记《订阅款到账确认》。

##### 订阅款到账确认

- 确认时间：2026年8月10日 10:15 UTC
- 到账金额：¥39\.00（按「到账金额取自支付凭证角色的实付金额」自动核算）
- 原代付回执编号：《预付费扣款凭证》（按「沿用支付凭证角色签发的回执编号」自动核算）

> **协同待办**：待订阅方接续专栏开通申请。

#### 4. 订阅方提交《专栏开通申请》

2026年8月10日 12:00 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`requestRequestAccess`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1access/post) · `ev:request-access`

- **承接第 1 幕第 3 步**：订阅方登记《订阅款到账确认》

这一步以《订阅款到账确认》为依据。

2026年8月10日 12:00 UTC，订阅方向内容提供方提交《专栏开通申请》。

##### 专栏开通申请

- 发起时间：2026年8月10日 12:00 UTC
- 截止时间：2026年8月11日 12:00 UTC（按「专栏开通申请自发起起 24 小时有效」自动核算）

> **协同待办**：待内容提供方于2026年8月11日 12:00 UTC前接续阅读权限开通回执。

#### 5. 内容提供方出具《阅读权限开通回执》

2026年8月10日 12:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`confirmConfirmationAccess`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1access~1confirmation/post) · `ev:confirm-access`

- **承接第 1 幕第 4 步**：订阅方提交《专栏开通申请》

这一步以《专栏开通申请》为依据。

2026年8月10日 12:00 UTC，内容提供方向订阅方出具《阅读权限开通回执》。

##### 阅读权限开通回执

- 确认时间：2026年8月10日 12:00 UTC
- 开通的专栏编号：column\-system\-design（按「开通订阅合同指定的专栏」自动核算）

</details>

<details>
<summary>第 2 幕 · 预付费账户开户与缴存（subscribe-core/@payment-proof-slot/）</summary>

#### 1. 预付账户持有人签署《预付费账户协议书》

2026年8月10日 08:30 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`signContractPrepaidAccount`](../delivery/release/openapi.json#/paths/~1prepaid-accounts/post) · `ev:sign-prepaid-account`

预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

##### 预付费账户协议书

- 账户可用余额：¥100\.00
- 签订时间：2026年8月10日 08:30 UTC

> **协同待办**：待接续预付账户缴存申请、预付费扣款申请，责任方待明确。

#### 2. 预付账户发行方发出《预付账户缴存申请》

2026年8月10日 08:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`requestRequestPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding/post) · `ev:request-prepaid-funding`

- **承接第 2 幕第 1 步**：预付账户持有人签署《预付费账户协议书》

预付账户发行方发出100元的《预付账户缴存申请》。

##### 预付账户缴存申请

- 发起时间：2026年8月10日 08:30 UTC
- 应缴存金额：¥100\.00（按「应缴存金额等于预付费账户约定余额」自动核算）
- 截止时间：2026年8月11日 08:30 UTC（按「预付账户缴存申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户持有人于2026年8月11日 08:30 UTC前接续预付账户缴存确认。

#### 3. 预付账户持有人签发《预付账户缴存确认》

2026年8月10日 08:45 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`confirmConfirmationPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding~1confirmation/post) · `ev:confirm-prepaid-funding`

- **承接第 2 幕第 2 步**：预付账户发行方发出《预付账户缴存申请》

预付账户持有人缴存100元并签发《预付账户缴存确认》。

##### 预付账户缴存确认

- 实缴金额：¥100\.00
- 确认时间：2026年8月10日 08:45 UTC

> **协同待办**：待预付账户持有人接续预付费扣款申请。

</details>

<details>
<summary>第 3 幕 · 预付账户扣款（subscribe-core/@payment-proof-slot/）</summary>

#### 1. 预付账户持有人提交《预付费扣款申请》

2026年8月10日 09:30 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`requestRequestPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-deductions/post) · `ev:request-prepaid-deduction`

- **承接第 1 幕第 2 步**：内容提供方发出《订阅款申请》
- **承接第 2 幕第 1 步**：预付账户持有人签署《预付费账户协议书》
- **承接第 2 幕第 3 步**：预付账户持有人签发《预付账户缴存确认》

预付账户持有人提交一笔39元的《预付费扣款申请》。

##### 预付费扣款申请

- 申请扣款金额：¥39\.00
- 对应订阅款申请编号：《订阅款申请》
- 发起时间：2026年8月10日 09:30 UTC
- 截止时间：2026年8月11日 09:30 UTC（按「预付费扣款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户发行方于2026年8月11日 09:30 UTC前接续预付费扣款凭证。

#### 2. 预付账户发行方出具《预付费扣款凭证》

2026年8月10日 09:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`confirmConfirmationPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-deduction-requests~1%7BprepaidDeductionRequestId%7D~1confirmation/post) · `ev:confirm-prepaid-deduction`

- **承接第 3 幕第 1 步**：预付账户持有人提交《预付费扣款申请》

预付账户发行方按《预付费扣款申请》扣款39元，向预付账户持有人出具《预付费扣款凭证》。这份凭证作为该笔订阅付款的《订阅到账依据》。

##### 预付费扣款凭证（扮演：订阅到账依据）

- 确认时间：2026年8月10日 09:30 UTC
- 实际扣款金额：¥39\.00（按「实扣金额取自预付费扣款申请金额」自动核算）
- 对应订阅款申请编号：《订阅款申请》（按「预付费扣款凭证沿用扣款申请指定的订阅款申请编号」自动核算）

> **协同待办**：待订阅方接续订阅款到账确认。

</details>

<a id="journey-journey-subscribe-third-party"></a>

### 第三方代付订阅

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
| <a id="journey-journey-subscribe-third-party-step-1"></a>1 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#subscribe-1` | 订阅方 · 专栏订阅合同 | [`signContractSubscription`](../delivery/release/openapi.json#/paths/~1subscriptions/post) · `ev:sign-subscription` |
| <a id="journey-journey-subscribe-third-party-step-2"></a>2 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#bill-1` | 内容提供方 · 订阅款申请 | [`requestRequestSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment/post) · `ev:request-subscription-payment` |
| <a id="journey-journey-subscribe-third-party-step-3"></a>3 | 第三方代付协议 · [第三方代付](story.md#story-third-party-pay) | `subscribe-core/@payment-proof-slot/third-party-pay#mandate` | 付款委托方 · 代付委托书 | [`signContractPaymentMandate`](../delivery/release/openapi.json#/paths/~1payment-mandates/post) · `ev:sign-payment-mandate` |
| <a id="journey-journey-subscribe-third-party-step-4"></a>4 | 第三方代付协议 · [第三方代付](story.md#story-third-party-pay) | `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit` | 代付服务方 · 扣款授权申请 | [`requestRequestAuthorization`](../delivery/release/openapi.json#/paths/~1payment-mandates~1%7BcontractId%7D~1authorization/post) · `ev:request-authorization` |
| <a id="journey-journey-subscribe-third-party-step-5"></a>5 | 第三方代付协议 · [第三方代付](story.md#story-third-party-pay) | `subscribe-core/@payment-proof-slot/third-party-pay#authorize` | 付款委托方 · 扣款授权回执 | [`confirmConfirmationAuthorization`](../delivery/release/openapi.json#/paths/~1payment-mandates~1%7BcontractId%7D~1authorization~1confirmation/post) · `ev:confirm-authorization` |
| <a id="journey-journey-subscribe-third-party-step-6"></a>6 | 第三方代付协议 · [第三方代付](story.md#story-third-party-pay) | `subscribe-core/@payment-proof-slot/third-party-pay#instruct` | 付款委托方 · 代付指令 | [`requestRequestTransfer`](../delivery/release/openapi.json#/paths/~1payment-mandates~1%7BcontractId%7D~1transfer/post) · `ev:request-transfer` |
| <a id="journey-journey-subscribe-third-party-step-7"></a>7 | 第三方代付协议 · [第三方代付](story.md#story-third-party-pay) | `subscribe-core/@payment-proof-slot/third-party-pay#transfer` | 代付服务方 · 代付支付凭证 | [`confirmConfirmationTransfer`](../delivery/release/openapi.json#/paths/~1payment-mandates~1%7BcontractId%7D~1transfer~1confirmation/post) · `ev:confirm-transfer` |
| <a id="journey-journey-subscribe-third-party-step-8"></a>8 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#paid-1` | 订阅方 · 订阅款到账确认 | [`confirmConfirmationSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment~1confirmation/post) · `ev:confirm-subscription-payment` |
| <a id="journey-journey-subscribe-third-party-step-9"></a>9 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#open` | 订阅方 · 专栏开通申请 | [`requestRequestAccess`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1access/post) · `ev:request-access` |
| <a id="journey-journey-subscribe-third-party-step-10"></a>10 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#grant` | 内容提供方 · 阅读权限开通回执 | [`confirmConfirmationAccess`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1access~1confirmation/post) · `ev:confirm-access` |

#### 端到端分幕总览

| 幕 | 短故事 | 上下文 | 步数 | 关键产出凭证 | 移交目标 |
| --- | --- | --- | --- | --- | --- |
| 1 | 订阅、确认到账与开通 | 内容订阅协议 | 5 | 订阅款申请（应付订阅款 ¥39\.00）、阅读权限开通回执 | 第 2 幕 |
| 2 | 第三方代付（subscribe\-core/@payment\-proof\-slot/） | 第三方代付协议 | 5 | 代付支付凭证（实际划付金额 ¥39\.00） | 第 1 幕 |

<details open>
<summary>第 1 幕 · 订阅、确认到账与开通</summary>

#### 1. 订阅方签署《专栏订阅合同》

2026年8月10日 09:00 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`signContractSubscription`](../delivery/release/openapi.json#/paths/~1subscriptions/post) · `ev:sign-subscription`

订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

##### 专栏订阅合同

- 订阅标价：¥39\.00
- 订阅专栏编号：column\-system\-design
- 签订时间：2026年8月10日 09:00 UTC

> **协同待办**：待内容提供方接续订阅款申请。

#### 2. 内容提供方发出《订阅款申请》

2026年8月10日 09:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`requestRequestSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment/post) · `ev:request-subscription-payment`

- **承接第 1 幕第 1 步**：订阅方签署《专栏订阅合同》

内容提供方就该笔订阅发出39元的《订阅款申请》。

##### 订阅款申请

- 发起时间：2026年8月10日 09:00 UTC
- 应付订阅款：¥39\.00（按「应付订阅款等于合同标价」自动核算）
- 截止时间：2026年8月11日 09:00 UTC（按「订阅款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待订阅方于2026年8月11日 09:00 UTC前接续订阅款到账确认。

#### 3. 订阅方登记《订阅款到账确认》

2026年8月10日 10:15 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`confirmConfirmationSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment~1confirmation/post) · `ev:confirm-subscription-payment`

- **承接第 1 幕第 2 步**：内容提供方发出《订阅款申请》
- **承接第 2 幕第 5 步**：代付服务方出具《代付支付凭证》

这一步以《订阅款申请》、《代付支付凭证》为依据。

2026年8月10日 10:15 UTC，订阅方以《代付支付凭证》作为《订阅到账依据》，向内容提供方登记《订阅款到账确认》。

##### 订阅款到账确认

- 确认时间：2026年8月10日 10:15 UTC
- 到账金额：¥39\.00（按「到账金额取自支付凭证角色的实付金额」自动核算）
- 原代付回执编号：《代付支付凭证》（按「沿用支付凭证角色签发的回执编号」自动核算）

> **协同待办**：待订阅方接续专栏开通申请。

#### 4. 订阅方提交《专栏开通申请》

2026年8月10日 12:00 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`requestRequestAccess`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1access/post) · `ev:request-access`

- **承接第 1 幕第 3 步**：订阅方登记《订阅款到账确认》

这一步以《订阅款到账确认》为依据。

2026年8月10日 12:00 UTC，订阅方向内容提供方提交《专栏开通申请》。

##### 专栏开通申请

- 发起时间：2026年8月10日 12:00 UTC
- 截止时间：2026年8月11日 12:00 UTC（按「专栏开通申请自发起起 24 小时有效」自动核算）

> **协同待办**：待内容提供方于2026年8月11日 12:00 UTC前接续阅读权限开通回执。

#### 5. 内容提供方出具《阅读权限开通回执》

2026年8月10日 12:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`confirmConfirmationAccess`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1access~1confirmation/post) · `ev:confirm-access`

- **承接第 1 幕第 4 步**：订阅方提交《专栏开通申请》

这一步以《专栏开通申请》为依据。

2026年8月10日 12:00 UTC，内容提供方向订阅方出具《阅读权限开通回执》。

##### 阅读权限开通回执

- 确认时间：2026年8月10日 12:00 UTC
- 开通的专栏编号：column\-system\-design（按「开通订阅合同指定的专栏」自动核算）

</details>

<details>
<summary>第 2 幕 · 第三方代付（subscribe-core/@payment-proof-slot/）</summary>

#### 1. 付款委托方签署《代付委托书》

2026年8月10日 10:00 UTC · 付款委托方（用户） → 代付服务方（支付机构）

[`signContractPaymentMandate`](../delivery/release/openapi.json#/paths/~1payment-mandates/post) · `ev:sign-payment-mandate`

- **承接第 1 幕第 2 步**：内容提供方发出《订阅款申请》

这一步以《订阅款申请》为依据。

2026年8月10日 10:00 UTC，付款委托方向代付服务方签署《代付委托书》。

##### 代付委托书

- 委托支付金额：¥39\.00
- 委托支付的订阅款申请编号：《订阅款申请》
- 签订时间：2026年8月10日 10:00 UTC

> **协同待办**：待代付服务方接续扣款授权申请。

#### 2. 代付服务方提交《扣款授权申请》

2026年8月10日 10:00 UTC · 代付服务方（支付机构） → 付款委托方（用户）

[`requestRequestAuthorization`](../delivery/release/openapi.json#/paths/~1payment-mandates~1%7BcontractId%7D~1authorization/post) · `ev:request-authorization`

- **承接第 2 幕第 1 步**：付款委托方签署《代付委托书》

这一步以《代付委托书》为依据。

2026年8月10日 10:00 UTC，代付服务方向付款委托方提交《扣款授权申请》。

##### 扣款授权申请

- 发起时间：2026年8月10日 10:00 UTC
- 截止时间：2026年8月11日 10:00 UTC（按「扣款授权申请自发起起 24 小时有效」自动核算）

> **协同待办**：待付款委托方于2026年8月11日 10:00 UTC前接续扣款授权回执。

#### 3. 付款委托方签发《扣款授权回执》

2026年8月10日 10:00 UTC · 付款委托方（用户） → 代付服务方（支付机构）

[`confirmConfirmationAuthorization`](../delivery/release/openapi.json#/paths/~1payment-mandates~1%7BcontractId%7D~1authorization~1confirmation/post) · `ev:confirm-authorization`

- **承接第 2 幕第 2 步**：代付服务方提交《扣款授权申请》

这一步以《扣款授权申请》为依据。

2026年8月10日 10:00 UTC，付款委托方向代付服务方签发《扣款授权回执》。

##### 扣款授权回执

- 确认时间：2026年8月10日 10:00 UTC

> **协同待办**：待付款委托方接续代付指令。

#### 4. 付款委托方发出《代付指令》

2026年8月10日 10:00 UTC · 付款委托方（用户） → 代付服务方（支付机构）

[`requestRequestTransfer`](../delivery/release/openapi.json#/paths/~1payment-mandates~1%7BcontractId%7D~1transfer/post) · `ev:request-transfer`

- **承接第 2 幕第 3 步**：付款委托方签发《扣款授权回执》

这一步以《扣款授权回执》为依据。

2026年8月10日 10:00 UTC，付款委托方向代付服务方发出《代付指令》。

##### 代付指令

- 发起时间：2026年8月10日 10:00 UTC
- 截止时间：2026年8月11日 10:00 UTC（按「代付指令自发起起 24 小时有效」自动核算）

> **协同待办**：待代付服务方于2026年8月11日 10:00 UTC前接续代付支付凭证。

#### 5. 代付服务方出具《代付支付凭证》

2026年8月10日 10:00 UTC · 代付服务方（支付机构） → 付款委托方（用户）

[`confirmConfirmationTransfer`](../delivery/release/openapi.json#/paths/~1payment-mandates~1%7BcontractId%7D~1transfer~1confirmation/post) · `ev:confirm-transfer`

- **承接第 2 幕第 4 步**：付款委托方发出《代付指令》

这一步以《代付指令》为依据。

2026年8月10日 10:00 UTC，代付服务方向付款委托方出具《代付支付凭证》。

这份单据也作为《订阅到账依据》。

##### 代付支付凭证（扮演：订阅到账依据）

- 确认时间：2026年8月10日 10:00 UTC
- 实际划付金额：¥39\.00（按「按已授权委托书上的金额划款」自动核算）
- 对应订阅款申请编号：《订阅款申请》（按「付款回执标明委托书指定的订阅款申请」自动核算）

> **协同待办**：待订阅方接续订阅款到账确认。

</details>

## 异常与补救旅程

<a id="journey-journey-discontinued-refund"></a>

### 作者违约与读者退款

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
| <a id="journey-journey-discontinued-refund-step-1"></a>1 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#subscribe-1` | 订阅方 · 专栏订阅合同 | [`signContractSubscription`](../delivery/release/openapi.json#/paths/~1subscriptions/post) · `ev:sign-subscription` |
| <a id="journey-journey-discontinued-refund-step-2"></a>2 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#bill-1` | 内容提供方 · 订阅款申请 | [`requestRequestSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment/post) · `ev:request-subscription-payment` |
| <a id="journey-journey-discontinued-refund-step-3"></a>3 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` | 预付账户持有人 · 预付费账户协议书 | [`signContractPrepaidAccount`](../delivery/release/openapi.json#/paths/~1prepaid-accounts/post) · `ev:sign-prepaid-account` |
| <a id="journey-journey-discontinued-refund-step-4"></a>4 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding` | 预付账户发行方 · 预付账户缴存申请 | [`requestRequestPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding/post) · `ev:request-prepaid-funding` |
| <a id="journey-journey-discontinued-refund-step-5"></a>5 | 预付费账户协议 · [预付费账户开户与缴存](story.md#story-fund-prepaid-account) | `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding` | 预付账户持有人 · 预付账户缴存确认 | [`confirmConfirmationPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding~1confirmation/post) · `ev:confirm-prepaid-funding` |
| <a id="journey-journey-discontinued-refund-step-6"></a>6 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1` | 预付账户持有人 · 预付费扣款申请 | [`requestRequestPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-deductions/post) · `ev:request-prepaid-deduction` |
| <a id="journey-journey-discontinued-refund-step-7"></a>7 | 预付费账户协议 · [预付账户扣款](story.md#story-prepaid-deduct) | `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1` | 预付账户发行方 · 预付费扣款凭证 | [`confirmConfirmationPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-deduction-requests~1%7BprepaidDeductionRequestId%7D~1confirmation/post) · `ev:confirm-prepaid-deduction` |
| <a id="journey-journey-discontinued-refund-step-8"></a>8 | 内容订阅协议 · [订阅、确认到账与开通](story.md#story-subscribe-core) | `subscribe-core#paid-1` | 订阅方 · 订阅款到账确认 | [`confirmConfirmationSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment~1confirmation/post) · `ev:confirm-subscription-payment` |
| <a id="journey-journey-discontinued-refund-step-9"></a>9 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#topic-proposal` | 选题提案作者 · 专栏选题意向 | [`openRfpTopicProposal`](../delivery/release/openapi.json#/paths/~1topic-proposals/post) · `ev:open-topic-proposal` |
| <a id="journey-journey-discontinued-refund-step-10"></a>10 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#sample-draft` | 选题提案作者 · 试写大纲与样稿 | [`proposeProposalSampleManuscript`](../delivery/release/openapi.json#/paths/~1topic-proposals~1%7BproposalId%7D~1sample-manuscripts/post) · `ev:propose-sample-manuscript` |
| <a id="journey-journey-discontinued-refund-step-11"></a>11 | 专栏立项磋商 · [作者提交选题并审稿](story.md#story-author-proposal-channel) | `author-proposal-channel#sample-approved` | 选题提案作者 · 试写大纲与样稿 | [`proposeProposalSampleManuscript`](../delivery/release/openapi.json#/paths/~1topic-proposals~1%7BproposalId%7D~1sample-manuscripts/post) · `ev:propose-sample-manuscript` |
| <a id="journey-journey-discontinued-refund-step-12"></a>12 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#sign-author` | 立项策划编辑 · 作者创作协议书 | [`sign-from-proposal.sample-manuscriptContractAuthorCreation`](../delivery/release/openapi.json#/paths/~1sample-manuscripts~1%7BsampleManuscriptId%7D~1author-creations/post) · `ev:sign-author-creation` |
| <a id="journey-journey-discontinued-refund-step-13"></a>13 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#request-advance` | 签约作者 · 预付稿费申请 | [`requestRequestAdvancePayment`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1advance-payment/post) · `ev:request-advance-payment` |
| <a id="journey-journey-discontinued-refund-step-14"></a>14 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#pay-advance` | 平台签约方 · 预付稿费支付凭证 | [`confirmConfirmationAdvancePayment`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1advance-payment~1confirmation/post) · `ev:confirm-advance-payment` |
| <a id="journey-journey-discontinued-refund-step-15"></a>15 | 作者创作协议 · [作者签约、预付款与首章交付](story.md#story-author-contract-onboarding) | `author-contract-onboarding#request-ch1` | 平台签约方 · 章节交稿申请 | [`requestRequestManuscriptDelivery`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1manuscript-deliveries/post) · `ev:request-manuscript-delivery` |
| <a id="journey-journey-discontinued-refund-step-16"></a>16 | 作者创作协议 · [作者逾期交稿违约金](story.md#story-author-breach-penalty) | `author-breach-penalty#breach-penalty` | 平台签约方 · 作者断更违约金申请 | [`branch-relation.request.author-breach-penalty-request.manuscript-deliveryRequestAuthorBreachPenalty`](../delivery/release/openapi.json#/paths/~1manuscript-delivery-requests~1%7BmanuscriptDeliveryRequestId%7D~1compensations~1author-breach-penalty/post) · `ev:compensate-author-breach-penalty` |
| <a id="journey-journey-discontinued-refund-step-17"></a>17 | 作者创作协议 · [作者逾期交稿违约金](story.md#story-author-breach-penalty) | `author-breach-penalty#breach-penalty-paid` | 签约作者 · 作者断更违约金回执 | [`confirmConfirmationAuthorBreachPenalty`](../delivery/release/openapi.json#/paths/~1author-breach-penalty-requests~1%7BauthorBreachPenaltyRequestId%7D~1confirmation/post) · `ev:confirm-author-breach-penalty` |
| <a id="journey-journey-discontinued-refund-step-18"></a>18 | 内容订阅协议 · [专栏断更退还读者订阅款](story.md#story-reader-discontinued-refund) | `reader-discontinued-refund#request-refund` | 订阅方 · 专栏断更退款申请 | [`requestRequestDiscontinuationRefund`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1discontinuation-refund/post) · `ev:request-discontinuation-refund` |
| <a id="journey-journey-discontinued-refund-step-19"></a>19 | 内容订阅协议 · [专栏断更退还读者订阅款](story.md#story-reader-discontinued-refund) | `reader-discontinued-refund#refunded` | 内容提供方 · 断更退款及免付回执 | [`confirmConfirmationDiscontinuationRefund`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1discontinuation-refund~1confirmation/post) · `ev:confirm-discontinuation-refund` |

#### 端到端分幕总览

| 幕 | 短故事 | 上下文 | 步数 | 关键产出凭证 | 移交目标 |
| --- | --- | --- | --- | --- | --- |
| 1 | 订阅、确认到账与开通 | 内容订阅协议 | 3 | 专栏订阅合同（订阅标价 ¥39\.00）、订阅款申请（应付订阅款 ¥39\.00）、订阅款到账确认（到账金额 ¥39\.00） | 第 7 幕、第 3 幕 |
| 2 | 预付费账户开户与缴存（subscribe\-core/@payment\-proof\-slot/） | 预付费账户协议 | 3 | 预付费账户协议书（账户可用余额 ¥100\.00）、预付账户缴存确认（实缴金额 ¥100\.00） | 第 3 幕 |
| 3 | 预付账户扣款（subscribe\-core/@payment\-proof\-slot/） | 预付费账户协议 | 2 | 预付费扣款凭证（实际扣款金额 ¥39\.00） | 第 1 幕 |
| 4 | 作者提交选题并审稿 | 专栏立项磋商 | 3 | 试写大纲与样稿 | 第 5 幕 |
| 5 | 作者签约、预付款与首章交付 | 作者创作协议 | 4 | 作者创作协议书（预付稿费 ¥15\.00、断更违约金 ¥100\.00）、章节交稿申请 | 第 6 幕 |
| 6 | 作者逾期交稿违约金 | 作者创作协议 | 2 | 作者断更违约金回执（实付违约金 ¥100\.00） | 第 7 幕 |
| 7 | 专栏断更退还读者订阅款 | 内容订阅协议 | 2 | 断更退款及免付回执（实退金额 ¥39\.00） | — |

<details>
<summary>第 1 幕 · 订阅、确认到账与开通</summary>

#### 1. 订阅方签署《专栏订阅合同》

2026年8月10日 09:00 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`signContractSubscription`](../delivery/release/openapi.json#/paths/~1subscriptions/post) · `ev:sign-subscription`

订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

##### 专栏订阅合同

- 订阅标价：¥39\.00
- 订阅专栏编号：column\-system\-design
- 签订时间：2026年8月10日 09:00 UTC

> **协同待办**：待接续订阅款申请、专栏断更退款申请，责任方待明确。

#### 2. 内容提供方发出《订阅款申请》

2026年8月10日 09:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`requestRequestSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment/post) · `ev:request-subscription-payment`

- **承接第 1 幕第 1 步**：订阅方签署《专栏订阅合同》

内容提供方就该笔订阅发出39元的《订阅款申请》。

##### 订阅款申请

- 发起时间：2026年8月10日 09:00 UTC
- 应付订阅款：¥39\.00（按「应付订阅款等于合同标价」自动核算）
- 截止时间：2026年8月11日 09:00 UTC（按「订阅款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待订阅方于2026年8月11日 09:00 UTC前接续订阅款到账确认。

#### 3. 订阅方登记《订阅款到账确认》

2026年8月10日 10:15 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`confirmConfirmationSubscriptionPayment`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1subscription-payment~1confirmation/post) · `ev:confirm-subscription-payment`

- **承接第 1 幕第 2 步**：内容提供方发出《订阅款申请》
- **承接第 3 幕第 2 步**：预付账户发行方出具《预付费扣款凭证》

这一步以《订阅款申请》、《预付费扣款凭证》为依据。

2026年8月10日 10:15 UTC，订阅方以《预付费扣款凭证》作为《订阅到账依据》，向内容提供方登记《订阅款到账确认》。

##### 订阅款到账确认

- 确认时间：2026年8月10日 10:15 UTC
- 到账金额：¥39\.00（按「到账金额取自支付凭证角色的实付金额」自动核算）
- 原代付回执编号：《预付费扣款凭证》（按「沿用支付凭证角色签发的回执编号」自动核算）

> **协同待办**：待订阅方接续专栏断更退款申请。

</details>

<details>
<summary>第 2 幕 · 预付费账户开户与缴存（subscribe-core/@payment-proof-slot/）</summary>

#### 1. 预付账户持有人签署《预付费账户协议书》

2026年8月10日 08:30 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`signContractPrepaidAccount`](../delivery/release/openapi.json#/paths/~1prepaid-accounts/post) · `ev:sign-prepaid-account`

预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

##### 预付费账户协议书

- 账户可用余额：¥100\.00
- 签订时间：2026年8月10日 08:30 UTC

> **协同待办**：待接续预付账户缴存申请、预付费扣款申请，责任方待明确。

#### 2. 预付账户发行方发出《预付账户缴存申请》

2026年8月10日 08:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`requestRequestPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding/post) · `ev:request-prepaid-funding`

- **承接第 2 幕第 1 步**：预付账户持有人签署《预付费账户协议书》

预付账户发行方发出100元的《预付账户缴存申请》。

##### 预付账户缴存申请

- 发起时间：2026年8月10日 08:30 UTC
- 应缴存金额：¥100\.00（按「应缴存金额等于预付费账户约定余额」自动核算）
- 截止时间：2026年8月11日 08:30 UTC（按「预付账户缴存申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户持有人于2026年8月11日 08:30 UTC前接续预付账户缴存确认。

#### 3. 预付账户持有人签发《预付账户缴存确认》

2026年8月10日 08:45 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`confirmConfirmationPrepaidFunding`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-funding~1confirmation/post) · `ev:confirm-prepaid-funding`

- **承接第 2 幕第 2 步**：预付账户发行方发出《预付账户缴存申请》

预付账户持有人缴存100元并签发《预付账户缴存确认》。

##### 预付账户缴存确认

- 实缴金额：¥100\.00
- 确认时间：2026年8月10日 08:45 UTC

> **协同待办**：待预付账户持有人接续预付费扣款申请。

</details>

<details>
<summary>第 3 幕 · 预付账户扣款（subscribe-core/@payment-proof-slot/）</summary>

#### 1. 预付账户持有人提交《预付费扣款申请》

2026年8月10日 09:30 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`requestRequestPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-accounts~1%7BcontractId%7D~1prepaid-deductions/post) · `ev:request-prepaid-deduction`

- **承接第 1 幕第 2 步**：内容提供方发出《订阅款申请》
- **承接第 2 幕第 1 步**：预付账户持有人签署《预付费账户协议书》
- **承接第 2 幕第 3 步**：预付账户持有人签发《预付账户缴存确认》

预付账户持有人提交一笔39元的《预付费扣款申请》。

##### 预付费扣款申请

- 申请扣款金额：¥39\.00
- 对应订阅款申请编号：《订阅款申请》
- 发起时间：2026年8月10日 09:30 UTC
- 截止时间：2026年8月11日 09:30 UTC（按「预付费扣款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户发行方于2026年8月11日 09:30 UTC前接续预付费扣款凭证。

#### 2. 预付账户发行方出具《预付费扣款凭证》

2026年8月10日 09:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`confirmConfirmationPrepaidDeduction`](../delivery/release/openapi.json#/paths/~1prepaid-deduction-requests~1%7BprepaidDeductionRequestId%7D~1confirmation/post) · `ev:confirm-prepaid-deduction`

- **承接第 3 幕第 1 步**：预付账户持有人提交《预付费扣款申请》

预付账户发行方按《预付费扣款申请》扣款39元，向预付账户持有人出具《预付费扣款凭证》。这份凭证作为该笔订阅付款的《订阅到账依据》。

##### 预付费扣款凭证（扮演：订阅到账依据）

- 确认时间：2026年8月10日 09:30 UTC
- 实际扣款金额：¥39\.00（按「实扣金额取自预付费扣款申请金额」自动核算）
- 对应订阅款申请编号：《订阅款申请》（按「预付费扣款凭证沿用扣款申请指定的订阅款申请编号」自动核算）

> **协同待办**：待订阅方接续订阅款到账确认。

</details>

<details>
<summary>第 4 幕 · 作者提交选题并审稿</summary>

#### 1. 选题提案作者提交《专栏选题意向》

2026年8月1日 09:00 UTC · 选题提案作者（用户） → 立项策划编辑（用户）

[`openRfpTopicProposal`](../delivery/release/openapi.json#/paths/~1topic-proposals/post) · `ev:open-topic-proposal`

选题提案作者（专栏作者）在立项磋商渠道向立项策划编辑（专栏编辑）提交《专栏选题意向》，拟定选题为系统设计内功、计划30篇。

##### 专栏选题意向

- 约定文章数：30
- 发起时间：2026年8月1日 09:00 UTC
- 选题名称：系统设计内功
- 截止时间：2026年8月8日 09:00 UTC（按「专栏选题意向自发起起 7 天有效」自动核算）

> **协同待办**：待选题提案作者于2026年8月8日 09:00 UTC前接续试写大纲与样稿。

#### 2. 选题提案作者提交《试写大纲与样稿》

2026年8月3日 09:00 UTC · 选题提案作者（用户） → 立项策划编辑（用户）

[`proposeProposalSampleManuscript`](../delivery/release/openapi.json#/paths/~1topic-proposals~1%7BproposalId%7D~1sample-manuscripts/post) · `ev:propose-sample-manuscript`

- **承接第 4 幕第 1 步**：选题提案作者提交《专栏选题意向》

选题提案作者围绕选题意向提交第1版《试写大纲与样稿》，此时累计试写样稿为1篇。

##### 试写大纲与样稿

- 累计试写篇数：1
- 发起时间：2026年8月3日 09:00 UTC
- 大纲版本：v1
- 截止时间：2026年8月10日 09:00 UTC（按「试写大纲与样稿自提交起 7 天有效」自动核算）

> **协同待办**：待选题提案作者接续试写大纲与样稿。

#### 3. 选题提案作者修订《试写大纲与样稿》

2026年8月5日 09:00 UTC · 选题提案作者（用户） → 立项策划编辑（用户）

[`proposeProposalSampleManuscript`](../delivery/release/openapi.json#/paths/~1topic-proposals~1%7BproposalId%7D~1sample-manuscripts/post) · `ev:propose-sample-manuscript`

- **承接第 4 幕第 1 步**：选题提案作者提交《专栏选题意向》
- **承接第 4 幕第 2 步**：选题提案作者提交《试写大纲与样稿》

选题提案作者根据策划编辑建议打磨大纲并补充试写，提交第2版《试写大纲与样稿》，累计试写样稿达到3篇。这一版通过评审，结果记入《专栏立项评审凭证》。

##### 试写大纲与样稿

- 累计试写篇数：3
- 发起时间：2026年8月5日 09:00 UTC
- 大纲版本：v2
- 截止时间：2026年8月12日 09:00 UTC（按「试写大纲与样稿自提交起 7 天有效」自动核算）

> **协同待办**：待立项策划编辑接续作者创作协议书。

</details>

<details>
<summary>第 5 幕 · 作者签约、预付款与首章交付</summary>

#### 1. 立项策划编辑签署《作者创作协议书》

2026年8月6日 09:00 UTC · 立项策划编辑（用户） → 选题提案作者（用户）

[`sign-from-proposal.sample-manuscriptContractAuthorCreation`](../delivery/release/openapi.json#/paths/~1sample-manuscripts~1%7BsampleManuscriptId%7D~1author-creations/post) · `ev:sign-author-creation`

- **承接第 4 幕第 3 步**：选题提案作者修订《试写大纲与样稿》

立项策划编辑接受选题提案作者提交的第2版《试写大纲与样稿》，签署《作者创作协议书》。双方约定预付稿费15元、分成比例30%、断更违约金100元。

##### 作者创作协议书

- 预付稿费：¥15\.00
- 断更违约金：¥100\.00
- 约定交稿总篇数：30
- 分成比例基点：3000
- 分成结算周期天数：30
- 签约专栏编号：column\-system\-design
- 签订时间：2026年8月6日 09:00 UTC

> **协同待办**：待接续预付稿费申请、章节交稿申请、作者断更违约金申请，责任方待明确。

#### 2. 签约作者提交《预付稿费申请》

2026年8月6日 10:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`requestRequestAdvancePayment`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1advance-payment/post) · `ev:request-advance-payment`

- **承接第 5 幕第 1 步**：立项策划编辑签署《作者创作协议书》

签约作者依协议向平台签约方提交《预付稿费申请》，应收预付款自动核算为15元。

##### 预付稿费申请

- 发起时间：2026年8月6日 10:00 UTC
- 应付预付稿费：¥15\.00（按「应付预付稿费等于协议约定预付款金额」自动核算）
- 截止时间：2026年8月9日 10:00 UTC（按「预付稿费申请自发起起 72 小时有效」自动核算）

> **协同待办**：待平台签约方于2026年8月9日 10:00 UTC前接续预付稿费支付凭证。

#### 3. 平台签约方出具《预付稿费支付凭证》

2026年8月6日 12:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`confirmConfirmationAdvancePayment`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1advance-payment~1confirmation/post) · `ev:confirm-advance-payment`

- **承接第 5 幕第 2 步**：签约作者提交《预付稿费申请》

平台签约方向签约作者支付15元预付稿费并出具《预付稿费支付凭证》，后续结算分成时须先抵扣该笔预付款。

##### 预付稿费支付凭证

- 实付预付稿费：¥15\.00
- 确认时间：2026年8月6日 12:00 UTC

#### 4. 平台签约方发出《章节交稿申请》

2026年8月7日 09:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`requestRequestManuscriptDelivery`](../delivery/release/openapi.json#/paths/~1author-creations~1%7BcontractId%7D~1manuscript-deliveries/post) · `ev:request-manuscript-delivery`

- **承接第 5 幕第 1 步**：立项策划编辑签署《作者创作协议书》

平台签约方围绕领域章节标的向签约作者发出第1章的《章节交稿申请》，交稿窗口7天。

##### 章节交稿申请

- 章节序号：1
- 约定章节编号：chapter\-sd\-01
- 发起时间：2026年8月7日 09:00 UTC
- 交稿截止时间：2026年8月14日 09:00 UTC（按「章节交稿申请自发起起 7 天内交稿」自动核算）

> **协同待办**：待签约作者于2026年8月14日 09:00 UTC前接续章节交稿确认。

</details>

<details>
<summary>第 6 幕 · 作者逾期交稿违约金</summary>

#### 1. 平台签约方发起《作者断更违约金申请》

2026年8月20日 09:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`branch-relation.request.author-breach-penalty-request.manuscript-deliveryRequestAuthorBreachPenalty`](../delivery/release/openapi.json#/paths/~1manuscript-delivery-requests~1%7BmanuscriptDeliveryRequestId%7D~1compensations~1author-breach-penalty/post) · `ev:compensate-author-breach-penalty`

- **承接第 5 幕第 1 步**：立项策划编辑签署《作者创作协议书》
- **承接第 5 幕第 4 步**：平台签约方发出《章节交稿申请》

第1章交稿申请于8月14日09:00 UTC截止。超过截止时间仍未交稿，触发断更违约。平台签约方在作者协议违约补偿分支上向签约作者发起100元的《作者断更违约金申请》。

##### 作者断更违约金申请

- 发起时间：2026年8月20日 09:00 UTC
- 应付违约金：¥100\.00（按「应付断更违约金等于作者创作协议约定金额」自动核算）
- 违约交稿申请编号：《章节交稿申请》（按「断更违约金申请关联超期的章节交稿申请编号」自动核算）
- 截止时间：2026年8月23日 09:00 UTC（按「断更违约金申请自发起起 72 小时有效」自动核算）

> **协同待办**：待签约作者于2026年8月23日 09:00 UTC前接续作者断更违约金回执。

#### 2. 签约作者出具《作者断更违约金回执》

2026年8月21日 09:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`confirmConfirmationAuthorBreachPenalty`](../delivery/release/openapi.json#/paths/~1author-breach-penalty-requests~1%7BauthorBreachPenaltyRequestId%7D~1confirmation/post) · `ev:confirm-author-breach-penalty`

- **承接第 6 幕第 1 步**：平台签约方发起《作者断更违约金申请》

签约作者按《作者断更违约金申请》向平台赔付100元违约金，并出具《作者断更违约金回执》。

##### 作者断更违约金回执

- 实付违约金：¥100\.00
- 确认时间：2026年8月21日 09:00 UTC

> **协同待办**：待订阅方接续专栏断更退款申请。

</details>

<details open>
<summary>第 7 幕 · 专栏断更退还读者订阅款</summary>

#### 1. 订阅方提交《专栏断更退款申请》

2026年8月29日 10:00 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`requestRequestDiscontinuationRefund`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1discontinuation-refund/post) · `ev:request-discontinuation-refund`

- **承接第 1 幕第 1 步**：订阅方签署《专栏订阅合同》
- **承接第 1 幕第 3 步**：订阅方登记《订阅款到账确认》
- **承接第 6 幕第 2 步**：签约作者出具《作者断更违约金回执》

专栏因断更下架后，订阅方向内容提供方提交《专栏断更退款申请》，依据原《订阅款到账确认》请求全额退还39元。退款申请自发起起7天内有效。

##### 专栏断更退款申请

- 断更专栏编号：column\-system\-design
- 原订阅款到账确认编号：《订阅款到账确认》
- 发起时间：2026年8月29日 10:00 UTC
- 断更退款原因：作者交稿超期触发专栏断更下架
- 应退订阅款金额：¥39\.00（按「断更应退金额等于读者实付订阅款」自动核算）
- 截止时间：2026年9月5日 10:00 UTC（按「断更退款申请自发起起 7 天内完成退款」自动核算）

> **协同待办**：待内容提供方于2026年9月5日 10:00 UTC前接续断更退款及免付回执。

#### 2. 内容提供方出具《断更退款及免付回执》

2026年8月29日 12:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`confirmConfirmationDiscontinuationRefund`](../delivery/release/openapi.json#/paths/~1subscriptions~1%7BcontractId%7D~1discontinuation-refund~1confirmation/post) · `ev:confirm-discontinuation-refund`

- **承接第 7 幕第 1 步**：订阅方提交《专栏断更退款申请》

内容提供方在退款窗口内完成39元全额退款，向订阅方出具《断更退款及免付回执》，并确认若该专栏再次上架时订阅方享有免付免费阅读资格。

##### 断更退款及免付回执

- 实退金额：¥39\.00
- 原订阅款到账确认编号：《订阅款到账确认》
- 确认时间：2026年8月29日 12:00 UTC
- 再次上架免费阅读资格：是

</details>
