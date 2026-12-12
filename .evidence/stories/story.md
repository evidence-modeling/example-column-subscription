# 业务故事

> 业务示例 · 非真实凭证

## 故事列表与分支

- **作者创作协议**
  - 作者签约、预付款与首章交付 \(author\-contract\-onboarding\)
    - 作者逾期交稿违约金 \(author\-breach\-penalty\) ← author\-contract\-onboarding\#request\-ch1
  - 编辑周度核对所需的作者交稿 \(editorial\-manuscript\-delivery\)
  - 作者月度分成抵扣结算 \(monthly\-author\-royalty\)
- **专栏立项磋商**
  - 作者提交选题并审稿 \(author\-proposal\-channel\)
- **编辑绩效约定**
  - 编辑季度目标审批与周度进度核验 \(editor\-goal\-and\-weekly\-review\)
- **预付费账户协议**
  - 预付费账户开户与缴存 \(fund\-prepaid\-account\)
  - 预付账户扣款 \(prepaid\-deduct\)
- **内容订阅协议**
  - 专栏断更退还读者订阅款 \(reader\-discontinued\-refund\)
  - 订阅、确认到账与开通 \(subscribe\-core\)
- **第三方代付协议**
  - 第三方代付 \(third\-party\-pay\)
- **端到端旅程（Journeys）**
  - 作者违约与读者退款 \(journey\-discontinued\-refund\)
  - 订阅收入与月度稿酬结算 \(journey\-monthly\-royalty\)
  - 预付账户订阅 \(journey\-subscribe\-prepaid\)
  - 第三方代付订阅 \(journey\-subscribe\-third\-party\)

## 作者创作协议

<a id="story-author-breach-penalty"></a>

### 作者逾期交稿违约金

**端到端旅程** [作者违约与读者退款](journeys.md#journey-journey-discontinued-refund-step-16)

**业务目标**：逐步核对作者逾期交稿违约金中的单据流转、经办责任与履约依据。

#### 1. 平台签约方发起《作者断更违约金申请》

2026年8月20日 09:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`branch-relation.request.author-breach-penalty-request.manuscript-deliveryRequestAuthorBreachPenalty`](../delivery/release/paths/manuscript-delivery-requests--manuscriptDeliveryRequestId--compensations--author-breach-penalty.json#/post) · `ev:compensate-author-breach-penalty`


第1章交稿申请超过8月15日截止时间仍未交稿，触发断更违约。平台签约方在作者协议违约补偿分支上向签约作者发起100元的《作者断更违约金申请》。

##### 作者断更违约金申请

- 发起时间：2026年8月20日 09:00 UTC
- 应付违约金：¥100\.00（按「应付断更违约金等于作者创作协议约定金额」自动核算）
- 违约交稿申请编号：《章节交稿申请》（按「断更违约金申请关联超期的章节交稿申请编号」自动核算）
- 截止时间：2026年8月23日 09:00 UTC（按「断更违约金申请自发起起 72 小时有效」自动核算）

> **协同待办**：待签约作者于2026年8月23日 09:00 UTC前接续作者断更违约金回执。

#### 2. 签约作者出具《作者断更违约金回执》

2026年8月21日 09:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`confirmConfirmationAuthorBreachPenalty`](../delivery/release/paths/author-breach-penalty-requests--authorBreachPenaltyRequestId--confirmation.json#/post) · `ev:confirm-author-breach-penalty`

- **承接第 1 步**：平台签约方发起《作者断更违约金申请》

签约作者按《作者断更违约金申请》向平台赔付100元违约金，并出具《作者断更违约金回执》。

##### 作者断更违约金回执

- 实付违约金：¥100\.00
- 确认时间：2026年8月21日 09:00 UTC

<a id="story-author-contract-onboarding"></a>

### 作者签约、预付款与首章交付

**端到端旅程** [作者签约、预付款与首章交付](journeys.md#journey-author-contract-onboarding) · [作者违约与读者退款](journeys.md#journey-journey-discontinued-refund-step-12) · [订阅收入与月度稿酬结算](journeys.md#journey-journey-monthly-royalty-step-20)

**业务目标**：逐步核对作者签约、预付款与首章交付中的单据流转、经办责任与履约依据。

#### 1. 立项策划编辑签署《作者创作协议书》

2026年8月6日 09:00 UTC · 立项策划编辑（用户） → 选题提案作者（用户）

[`sign-from-proposal.sample-manuscriptContractAuthorCreation`](../delivery/release/paths/sample-manuscripts--sampleManuscriptId--author-creations.json#/post) · `ev:sign-author-creation`


立项策划编辑依据《专栏立项评审凭证》接受选题提案作者的第2版试写，签署《作者创作协议书》。双方约定预付稿费15元、分成比例30%、断更违约金100元。

##### 作者创作协议书

- 预付稿费：¥15\.00
- 断更违约金：¥100\.00
- 约定交稿总篇数：30
- 分成比例基点：3000
- 分成结算周期天数：30
- 签约专栏编号：column\-system\-design
- 立项评审凭证编号：approval\-sd\-01
- 签订时间：2026年8月6日 09:00 UTC

> **协同待办**：待接续预付稿费申请、章节交稿申请，责任方待明确。

#### 2. 签约作者提交《预付稿费申请》

2026年8月6日 10:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`requestRequestAdvancePayment`](../delivery/release/paths/author-creations--contractId--advance-payment.json#/post) · `ev:request-advance-payment`

- **承接第 1 步**：立项策划编辑签署《作者创作协议书》

签约作者依协议向平台签约方提交《预付稿费申请》，应收预付款自动核算为15元。

##### 预付稿费申请

- 发起时间：2026年8月6日 10:00 UTC
- 应付预付稿费：¥15\.00（按「应付预付稿费等于协议约定预付款金额」自动核算）
- 截止时间：2026年8月9日 10:00 UTC（按「预付稿费申请自发起起 72 小时有效」自动核算）

> **协同待办**：待平台签约方于2026年8月9日 10:00 UTC前接续预付稿费支付凭证。

#### 3. 平台签约方出具《预付稿费支付凭证》

2026年8月6日 12:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`confirmConfirmationAdvancePayment`](../delivery/release/paths/author-creations--contractId--advance-payment--confirmation.json#/post) · `ev:confirm-advance-payment`

- **承接第 2 步**：签约作者提交《预付稿费申请》

平台签约方向签约作者支付15元预付稿费并出具《预付稿费支付凭证》，后续结算分成时须先抵扣该笔预付款。

##### 预付稿费支付凭证

- 实付预付稿费：¥15\.00
- 确认时间：2026年8月6日 12:00 UTC

#### 4. 平台签约方发出《章节交稿申请》

2026年8月7日 09:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`requestRequestManuscriptDelivery`](../delivery/release/paths/author-creations--contractId--manuscript-deliveries.json#/post) · `ev:request-manuscript-delivery`

- **承接第 1 步**：立项策划编辑签署《作者创作协议书》

平台签约方围绕领域章节标的向签约作者发出第1章的《章节交稿申请》，交稿窗口7天。

##### 章节交稿申请

- 章节序号：1
- 约定章节编号：chapter\-sd\-01
- 发起时间：2026年8月7日 09:00 UTC
- 交稿截止时间：2026年8月14日 09:00 UTC（按「章节交稿申请自发起起 7 天内交稿」自动核算）

> **协同待办**：待签约作者于2026年8月14日 09:00 UTC前接续章节交稿确认。

#### 5. 签约作者出具《章节交稿确认》

2026年8月8日 15:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`confirmConfirmationManuscriptDelivery`](../delivery/release/paths/manuscript-delivery-requests--manuscriptDeliveryRequestId--confirmation.json#/post) · `ev:confirm-manuscript-delivery`

- **承接第 4 步**：平台签约方发出《章节交稿申请》

签约作者按期完成第1章文稿创作并落入专栏出版领域标的，出具《章节交稿确认》。

##### 章节交稿确认

- 交稿确认时间：2026年8月8日 15:00 UTC
- 交付章节序号：1（按「交稿确认沿用申请指定的章节序号」自动核算）
- 交付章节编号：chapter\-sd\-01（按「交稿确认沿用申请指定的章节编号」自动核算）

<a id="story-editorial-manuscript-delivery"></a>

### 编辑周度核对所需的作者交稿

**端到端旅程** [编辑季度目标审批与周度进度核验](journeys.md#journey-editor-goal-and-weekly-review-step-1)

**业务目标**：逐步核对编辑周度核对所需的作者交稿中的单据流转、经办责任与履约依据。

#### 1. 签约作者签署《作者创作协议书》

2026年8月2日 09:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`signContractAuthorCreation`](../delivery/release/paths/author-creations.json#/post) · `ev:sign-author-creation`

签约作者与平台签约方依据《专栏立项评审凭证》，签署《作者创作协议书》。双方就云原生工程实践专栏约定了创作交付。

##### 作者创作协议书

- 预付稿费：¥15\.00
- 断更违约金：¥100\.00
- 约定交稿总篇数：24
- 分成比例基点：3000
- 分成结算周期天数：30
- 签约专栏编号：column\-cloud\-native
- 签订时间：2026年8月2日 09:00 UTC

> **协同待办**：待平台签约方接续章节交稿申请。

#### 2. 平台签约方发出《章节交稿申请》

2026年8月3日 09:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`requestRequestManuscriptDelivery`](../delivery/release/paths/author-creations--contractId--manuscript-deliveries.json#/post) · `ev:request-manuscript-delivery`

- **承接第 1 步**：签约作者签署《作者创作协议书》

平台签约方向签约作者发出第1章《章节交稿申请》。

##### 章节交稿申请

- 章节序号：1
- 约定章节编号：chapter\-cn\-01
- 发起时间：2026年8月3日 09:00 UTC
- 交稿截止时间：2026年8月10日 09:00 UTC（按「章节交稿申请自发起起 7 天内交稿」自动核算）

> **协同待办**：待签约作者于2026年8月10日 09:00 UTC前接续章节交稿确认。

#### 3. 签约作者出具《章节交稿确认》

2026年8月5日 15:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`confirmConfirmationManuscriptDelivery`](../delivery/release/paths/manuscript-delivery-requests--manuscriptDeliveryRequestId--confirmation.json#/post) · `ev:confirm-manuscript-delivery`

- **承接第 2 步**：平台签约方发出《章节交稿申请》

签约作者按期完成第1章文稿交付并出具《章节交稿确认》。

##### 章节交稿确认

- 交稿确认时间：2026年8月5日 15:00 UTC
- 交付章节序号：1（按「交稿确认沿用申请指定的章节序号」自动核算）
- 交付章节编号：chapter\-cn\-01（按「交稿确认沿用申请指定的章节编号」自动核算）

#### 4. 平台签约方发出《章节交稿申请》

2026年8月8日 09:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`requestRequestManuscriptDelivery`](../delivery/release/paths/author-creations--contractId--manuscript-deliveries.json#/post) · `ev:request-manuscript-delivery`

- **承接第 1 步**：签约作者签署《作者创作协议书》

平台签约方向签约作者发出第2章《章节交稿申请》。

##### 章节交稿申请

- 章节序号：2
- 约定章节编号：chapter\-cn\-02
- 发起时间：2026年8月8日 09:00 UTC
- 交稿截止时间：2026年8月15日 09:00 UTC（按「章节交稿申请自发起起 7 天内交稿」自动核算）

> **协同待办**：待签约作者于2026年8月15日 09:00 UTC前接续章节交稿确认。

#### 5. 签约作者出具《章节交稿确认》

2026年8月11日 16:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`confirmConfirmationManuscriptDelivery`](../delivery/release/paths/manuscript-delivery-requests--manuscriptDeliveryRequestId--confirmation.json#/post) · `ev:confirm-manuscript-delivery`

- **承接第 4 步**：平台签约方发出《章节交稿申请》

签约作者按期完成第2章文稿交付并出具《章节交稿确认》。

##### 章节交稿确认

- 交稿确认时间：2026年8月11日 16:00 UTC
- 交付章节序号：2（按「交稿确认沿用申请指定的章节序号」自动核算）
- 交付章节编号：chapter\-cn\-02（按「交稿确认沿用申请指定的章节编号」自动核算）

<a id="story-monthly-author-royalty"></a>

### 作者月度分成抵扣结算

**端到端旅程** [订阅收入与月度稿酬结算](journeys.md#journey-journey-monthly-royalty-step-25)

**业务目标**：逐步核对作者月度分成抵扣结算中的单据流转、经办责任与履约依据。

#### 1. 签约作者提交《专栏分成结算申请》

2026年9月1日 09:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`requestRequestRoyaltySettlement`](../delivery/release/paths/author-creations--contractId--royalty-settlements.json#/post) · `ev:request-royalty-settlement`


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

[`confirmConfirmationRoyaltySettlement`](../delivery/release/paths/royalty-settlement-requests--royaltySettlementRequestId--confirmation.json#/post) · `ev:confirm-royalty-settlement`

- **承接第 1 步**：签约作者提交《专栏分成结算申请》

平台签约方在结算窗口内向签约作者支付8\.40元盈余分成，并出具《专栏分成结算回执》闭合本期收益结算。

##### 专栏分成结算回执

- 实付分成金额：¥8\.40
- 确认时间：2026年9月2日 10:00 UTC

## 专栏立项磋商

<a id="story-author-proposal-channel"></a>

### 作者提交选题并审稿

**端到端旅程** [作者签约、预付款与首章交付](journeys.md#journey-author-contract-onboarding-step-1) · [作者违约与读者退款](journeys.md#journey-journey-discontinued-refund-step-9) · [订阅收入与月度稿酬结算](journeys.md#journey-journey-monthly-royalty-step-1)

**业务目标**：逐步核对作者提交选题并审稿中的单据流转、经办责任与履约依据。

#### 1. 选题提案作者提交《专栏选题意向》

2026年8月1日 09:00 UTC · 选题提案作者（用户） → 立项策划编辑（用户）

[`openRfpTopicProposal`](../delivery/release/paths/topic-proposals.json#/post) · `ev:open-topic-proposal`

选题提案作者（专栏作者）在立项磋商渠道向立项策划编辑（专栏编辑）提交《专栏选题意向》，拟定选题为系统设计内功、计划30篇。

##### 专栏选题意向

- 约定文章数：30
- 发起时间：2026年8月1日 09:00 UTC
- 选题名称：系统设计内功
- 截止时间：2026年8月8日 09:00 UTC（按「专栏选题意向自发起起 7 天有效」自动核算）

> **协同待办**：待选题提案作者于2026年8月8日 09:00 UTC前接续试写大纲与样稿。

#### 2. 选题提案作者提交《试写大纲与样稿》

2026年8月3日 09:00 UTC · 选题提案作者（用户） → 立项策划编辑（用户）

[`proposeProposalSampleManuscript`](../delivery/release/paths/topic-proposals--proposalId--sample-manuscripts.json#/post) · `ev:propose-sample-manuscript`

- **承接第 1 步**：选题提案作者提交《专栏选题意向》

选题提案作者围绕选题意向提交第1版《试写大纲与样稿》，此时累计试写样稿为1篇。

##### 试写大纲与样稿

- 累计试写篇数：1
- 发起时间：2026年8月3日 09:00 UTC
- 大纲版本：v1
- 截止时间：2026年8月10日 09:00 UTC（按「试写大纲与样稿自提交起 7 天有效」自动核算）

> **协同待办**：待选题提案作者接续试写大纲与样稿。

#### 3. 选题提案作者修订《试写大纲与样稿》

2026年8月5日 09:00 UTC · 选题提案作者（用户） → 立项策划编辑（用户）

[`proposeProposalSampleManuscript`](../delivery/release/paths/topic-proposals--proposalId--sample-manuscripts.json#/post) · `ev:propose-sample-manuscript`

- **承接第 1 步**：选题提案作者提交《专栏选题意向》
- **承接第 2 步**：选题提案作者提交《试写大纲与样稿》

选题提案作者根据策划编辑建议打磨大纲并补充试写，提交第2版《试写大纲与样稿》，累计试写样稿达到3篇。这一版通过评审，结果记入《专栏立项评审凭证》。

##### 试写大纲与样稿

- 累计试写篇数：3
- 发起时间：2026年8月5日 09:00 UTC
- 大纲版本：v2
- 截止时间：2026年8月12日 09:00 UTC（按「试写大纲与样稿自提交起 7 天有效」自动核算）

## 编辑绩效约定

<a id="story-editor-goal-and-weekly-review"></a>

### 编辑季度目标审批与周度进度核验

**端到端旅程** [编辑季度目标审批与周度进度核验](journeys.md#journey-editor-goal-and-weekly-review)

**业务目标**：逐步核对编辑季度目标审批与周度进度核验中的单据流转、经办责任与履约依据。

#### 1. 负责专栏编辑签署《编辑绩效约定书》

2026年8月1日 10:00 UTC · 负责专栏编辑（用户） → 内容主编（内容平台）

[`signContractEditorPerformance`](../delivery/release/paths/editor-performances.json#/post) · `ev:sign-editor-performance`

负责专栏编辑（专栏编辑）与内容主编（内容平台）签署2026\-Q3周期的《编辑绩效约定书》，确立自主申报目标与周度进度核验的权责。

##### 编辑绩效约定书

- 签订时间：2026年8月1日 10:00 UTC
- 考核周期：2026\-Q3

> **协同待办**：待接续编辑季度目标申请、周度进度检查申请，责任方待明确。

#### 2. 负责专栏编辑提交《编辑季度目标申请》

2026年8月1日 10:30 UTC · 负责专栏编辑（用户） → 内容主编（内容平台）

[`requestRequestEditorialGoal`](../delivery/release/paths/editor-performances--contractId--editorial-goals.json#/post) · `ev:request-editorial-goal`

- **承接第 1 步**：负责专栏编辑签署《编辑绩效约定书》

负责专栏编辑参考《专栏立项评审凭证》，向内容主编提交首份《编辑季度目标申请》。申请列明云原生工程实践专栏本季度上线24章的目标。

##### 编辑季度目标申请

- 季度计划上线章数：24
- 负责专栏编号：column\-cloud\-native
- 发起时间：2026年8月1日 10:30 UTC
- 审批截止时间：2026年8月4日 10:30 UTC（按「编辑季度目标申请自发起起 72 小时内审批」自动核算）

> **协同待办**：待内容主编于2026年8月4日 10:30 UTC前接续编辑目标审批回执。

#### 3. 内容主编签发《编辑目标审批回执》

2026年8月1日 14:00 UTC · 内容主编（内容平台） → 负责专栏编辑（用户）

[`confirmConfirmationEditorialGoal`](../delivery/release/paths/editorial-goal-requests--editorialGoalRequestId--confirmation.json#/post) · `ev:confirm-editorial-goal`

- **承接第 2 步**：负责专栏编辑提交《编辑季度目标申请》

内容主编行使不同意权，出具《编辑目标审批回执》驳回24章目标，要求编辑重新拆解并调整季度上线计划。

##### 编辑目标审批回执

- 审批时间：2026年8月1日 14:00 UTC
- 是否同意目标：否
- 主编审批意见：首季排期偏高，建议先聚焦前12章打磨质量

#### 4. 负责专栏编辑提交《编辑季度目标申请》

2026年8月1日 15:00 UTC · 负责专栏编辑（用户） → 内容主编（内容平台）

[`requestRequestEditorialGoal`](../delivery/release/paths/editor-performances--contractId--editorial-goals.json#/post) · `ev:request-editorial-goal`

- **承接第 1 步**：负责专栏编辑签署《编辑绩效约定书》

负责专栏编辑参考《专栏立项评审凭证》调整计划，向内容主编重新提交《编辑季度目标申请》。修订后的季度目标为上线12章。

##### 编辑季度目标申请

- 季度计划上线章数：12
- 负责专栏编号：column\-cloud\-native
- 发起时间：2026年8月1日 15:00 UTC
- 审批截止时间：2026年8月4日 15:00 UTC（按「编辑季度目标申请自发起起 72 小时内审批」自动核算）

> **协同待办**：待内容主编于2026年8月4日 15:00 UTC前接续编辑目标审批回执。

#### 5. 内容主编签发《编辑目标审批回执》

2026年8月1日 18:00 UTC · 内容主编（内容平台） → 负责专栏编辑（用户）

[`confirmConfirmationEditorialGoal`](../delivery/release/paths/editorial-goal-requests--editorialGoalRequestId--confirmation.json#/post) · `ev:confirm-editorial-goal`

- **承接第 4 步**：负责专栏编辑提交《编辑季度目标申请》

内容主编签发《编辑目标审批回执》同意12章目标，目标设定履约完成。

##### 编辑目标审批回执

- 审批时间：2026年8月1日 18:00 UTC
- 是否同意目标：是
- 主编审批意见：目标合理，同意按12章推进并纳入周度检查

> **协同待办**：待内容主编接续周度进度检查申请。

#### 6. 内容主编发出《周度进度检查申请》

2026年8月14日 09:00 UTC · 内容主编（内容平台） → 负责专栏编辑（用户）

[`requestRequestWeeklyReview`](../delivery/release/paths/editor-performances--contractId--weekly-reviews.json#/post) · `ev:request-weekly-review`

- **承接第 1 步**：负责专栏编辑签署《编辑绩效约定书》
- **承接第 5 步**：内容主编签发《编辑目标审批回执》

内容主编按《编辑绩效约定书》向负责专栏编辑发起2026\-W33周次《周度进度检查申请》，要求以作者实际交稿凭证核验推进进度。

##### 周度进度检查申请

- 发起时间：2026年8月14日 09:00 UTC
- 周度周期标识：2026\-W33
- 核验截止时间：2026年8月17日 09:00 UTC（按「周度进度检查申请自发起起 72 小时内完成核验」自动核算）

> **协同待办**：待负责专栏编辑于2026年8月17日 09:00 UTC前接续周度进度核验确认。

#### 7. 负责专栏编辑出具《周度进度核验确认》

2026年8月14日 15:00 UTC · 负责专栏编辑（用户） → 内容主编（内容平台）

[`confirmConfirmationWeeklyReview`](../delivery/release/paths/weekly-review-requests--weeklyReviewRequestId--confirmation.json#/post) · `ev:confirm-weekly-review`

- **承接第 6 步**：内容主编发出《周度进度检查申请》

负责专栏编辑跨合同引用作者的两份《章节交稿确认》，向内容主编出具《周度进度核验确认》，实证已交稿2章且进度达标。

##### 周度进度核验确认

- 核验已交稿章数：2
- 核验时间：2026年8月14日 15:00 UTC
- 进度是否达标：是

## 预付费账户协议

<a id="story-fund-prepaid-account"></a>

### 预付费账户开户与缴存

**端到端旅程** [预付账户扣款](journeys.md#journey-prepaid-deduct-step-1) · [作者违约与读者退款](journeys.md#journey-journey-discontinued-refund-step-3) · [订阅收入与月度稿酬结算](journeys.md#journey-journey-monthly-royalty-step-6) · [预付账户订阅](journeys.md#journey-journey-subscribe-prepaid-step-3)

**业务目标**：逐步核对预付费账户开户与缴存中的单据流转、经办责任与履约依据。

#### 1. 预付账户持有人签署《预付费账户协议书》

2026年8月10日 08:30 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`signContractPrepaidAccount`](../delivery/release/paths/prepaid-accounts.json#/post) · `ev:sign-prepaid-account`

预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

##### 预付费账户协议书

- 账户可用余额：¥100\.00
- 签订时间：2026年8月10日 08:30 UTC

> **协同待办**：待预付账户发行方接续预付账户缴存申请。

#### 2. 预付账户发行方发出《预付账户缴存申请》

2026年8月10日 08:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`requestRequestPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding.json#/post) · `ev:request-prepaid-funding`

- **承接第 1 步**：预付账户持有人签署《预付费账户协议书》

预付账户发行方发出100元的《预付账户缴存申请》。

##### 预付账户缴存申请

- 发起时间：2026年8月10日 08:30 UTC
- 应缴存金额：¥100\.00（按「应缴存金额等于预付费账户约定余额」自动核算）
- 截止时间：2026年8月11日 08:30 UTC（按「预付账户缴存申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户持有人于2026年8月11日 08:30 UTC前接续预付账户缴存确认。

#### 3. 预付账户持有人签发《预付账户缴存确认》

2026年8月10日 08:45 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`confirmConfirmationPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding--confirmation.json#/post) · `ev:confirm-prepaid-funding`

- **承接第 2 步**：预付账户发行方发出《预付账户缴存申请》

预付账户持有人缴存100元并签发《预付账户缴存确认》。

##### 预付账户缴存确认

- 实缴金额：¥100\.00
- 确认时间：2026年8月10日 08:45 UTC

<a id="story-prepaid-deduct"></a>

### 预付账户扣款

**端到端旅程** [预付账户扣款](journeys.md#journey-prepaid-deduct) · [作者违约与读者退款](journeys.md#journey-journey-discontinued-refund-step-6) · [订阅收入与月度稿酬结算](journeys.md#journey-journey-monthly-royalty-step-9) · [预付账户订阅](journeys.md#journey-journey-subscribe-prepaid-step-6)

**业务目标**：逐步核对预付账户扣款中的单据流转、经办责任与履约依据。

#### 1. 预付账户持有人提交《预付费扣款申请》

2026年8月10日 09:30 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`requestRequestPrepaidDeduction`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-deductions.json#/post) · `ev:request-prepaid-deduction`


预付账户持有人提交一笔39元的《预付费扣款申请》。

##### 预付费扣款申请

- 申请扣款金额：¥39\.00
- 对应订阅款申请编号：author\-onboarding\-and\-royalty\-bill\-1
- 发起时间：2026年8月10日 09:30 UTC
- 截止时间：2026年8月11日 09:30 UTC（按「预付费扣款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户发行方于2026年8月11日 09:30 UTC前接续预付费扣款凭证。

#### 2. 预付账户发行方出具《预付费扣款凭证》

2026年8月10日 09:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`confirmConfirmationPrepaidDeduction`](../delivery/release/paths/prepaid-deduction-requests--prepaidDeductionRequestId--confirmation.json#/post) · `ev:confirm-prepaid-deduction`

- **承接第 1 步**：预付账户持有人提交《预付费扣款申请》

预付账户发行方按《预付费扣款申请》扣款39元，向预付账户持有人出具《预付费扣款凭证》。这份凭证作为该笔订阅付款的《订阅到账依据》。

##### 预付费扣款凭证（扮演：订阅到账依据）

- 确认时间：2026年8月10日 09:30 UTC
- 实际扣款金额：¥39\.00（按「实扣金额取自预付费扣款申请金额」自动核算）
- 对应订阅款申请编号：author\-onboarding\-and\-royalty\-bill\-1（按「预付费扣款凭证沿用扣款申请指定的订阅款申请编号」自动核算）

## 内容订阅协议

<a id="story-reader-discontinued-refund"></a>

### 专栏断更退还读者订阅款

**端到端旅程** [作者违约与读者退款](journeys.md#journey-journey-discontinued-refund-step-18)

**业务目标**：逐步核对专栏断更退还读者订阅款中的单据流转、经办责任与履约依据。

#### 1. 订阅方提交《专栏断更退款申请》

2026年8月29日 10:00 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`requestRequestDiscontinuationRefund`](../delivery/release/paths/subscriptions--contractId--discontinuation-refund.json#/post) · `ev:request-discontinuation-refund`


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

[`confirmConfirmationDiscontinuationRefund`](../delivery/release/paths/subscriptions--contractId--discontinuation-refund--confirmation.json#/post) · `ev:confirm-discontinuation-refund`

- **承接第 1 步**：订阅方提交《专栏断更退款申请》

内容提供方在退款窗口内完成39元全额退款，向订阅方出具《断更退款及免付回执》，并确认若该专栏再次上架时订阅方享有免付免费阅读资格。

##### 断更退款及免付回执

- 实退金额：¥39\.00
- 原订阅款到账确认编号：《订阅款到账确认》
- 确认时间：2026年8月29日 12:00 UTC
- 再次上架免费阅读资格：是

<a id="story-subscribe-core"></a>

### 订阅、确认到账与开通

**端到端旅程** [作者违约与读者退款](journeys.md#journey-journey-discontinued-refund-step-1) · [订阅收入与月度稿酬结算](journeys.md#journey-journey-monthly-royalty-step-4) · [预付账户订阅](journeys.md#journey-journey-subscribe-prepaid-step-1) · [第三方代付订阅](journeys.md#journey-journey-subscribe-third-party-step-1)

**业务目标**：逐步核对订阅、确认到账与开通中的单据流转、经办责任与履约依据。

#### 1. 订阅方签署《专栏订阅合同》

2026年8月10日 09:00 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`signContractSubscription`](../delivery/release/paths/subscriptions.json#/post) · `ev:sign-subscription`

订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

##### 专栏订阅合同

- 订阅标价：¥39\.00
- 订阅专栏编号：column\-system\-design
- 签订时间：2026年8月10日 09:00 UTC

> **协同待办**：待内容提供方接续订阅款申请。

#### 2. 内容提供方发出《订阅款申请》

2026年8月10日 09:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`requestRequestSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment.json#/post) · `ev:request-subscription-payment`

- **承接第 1 步**：订阅方签署《专栏订阅合同》

内容提供方就该笔订阅发出39元的《订阅款申请》。

##### 订阅款申请

- 发起时间：2026年8月10日 09:00 UTC
- 应付订阅款：¥39\.00（按「应付订阅款等于合同标价」自动核算）
- 截止时间：2026年8月11日 09:00 UTC（按「订阅款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待订阅方于2026年8月11日 09:00 UTC前接续订阅款到账确认。

#### 3. 订阅方取得《订阅到账依据》

2026年8月10日 10:15 UTC · 订阅方（用户）

旅程提供方 [`confirmConfirmationPrepaidDeduction`](../delivery/release/paths/prepaid-deduction-requests--prepaidDeductionRequestId--confirmation.json#/post) · `ev:confirm-prepaid-deduction` 或 [`confirmConfirmationTransfer`](../delivery/release/paths/payment-mandates--contractId--transfer--confirmation.json#/post) · `ev:confirm-transfer`

- **承接第 2 步**：内容提供方发出《订阅款申请》

这一步以《订阅款申请》为依据。

2026年8月10日 10:15 UTC，订阅方取得《订阅到账依据》。

##### 订阅到账依据

> **协同待办**：待订阅方接续订阅款到账确认。

#### 4. 订阅方登记《订阅款到账确认》

2026年8月10日 10:15 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`confirmConfirmationSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment--confirmation.json#/post) · `ev:confirm-subscription-payment`

- **承接第 2 步**：内容提供方发出《订阅款申请》
- **承接第 3 步**：订阅方取得《订阅到账依据》

这一步以《订阅款申请》、《订阅到账依据》为依据。

2026年8月10日 10:15 UTC，订阅方以《订阅到账依据》为凭，向内容提供方登记《订阅款到账确认》。

##### 订阅款到账确认

- 确认时间：2026年8月10日 10:15 UTC
- 到账金额：¥39\.00（按「到账金额取自支付凭证角色的实付金额」自动核算）
- 原代付回执编号：author\-onboarding\-and\-royalty\-deducted\-1（按「沿用支付凭证角色签发的回执编号」自动核算）

> **协同待办**：待订阅方接续专栏开通申请。

#### 5. 订阅方提交《专栏开通申请》

2026年8月10日 12:00 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`requestRequestAccess`](../delivery/release/paths/subscriptions--contractId--access.json#/post) · `ev:request-access`

- **承接第 4 步**：订阅方登记《订阅款到账确认》

这一步以《订阅款到账确认》为依据。

2026年8月10日 12:00 UTC，订阅方向内容提供方提交《专栏开通申请》。

##### 专栏开通申请

- 发起时间：2026年8月10日 12:00 UTC
- 截止时间：2026年8月11日 12:00 UTC（按「专栏开通申请自发起起 24 小时有效」自动核算）

> **协同待办**：待内容提供方于2026年8月11日 12:00 UTC前接续阅读权限开通回执。

#### 6. 内容提供方出具《阅读权限开通回执》

2026年8月10日 12:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`confirmConfirmationAccess`](../delivery/release/paths/subscriptions--contractId--access--confirmation.json#/post) · `ev:confirm-access`

- **承接第 5 步**：订阅方提交《专栏开通申请》

这一步以《专栏开通申请》为依据。

2026年8月10日 12:00 UTC，内容提供方向订阅方出具《阅读权限开通回执》。

##### 阅读权限开通回执

- 确认时间：2026年8月10日 12:00 UTC
- 开通的专栏编号：column\-system\-design（按「开通订阅合同指定的专栏」自动核算）

## 第三方代付协议

<a id="story-third-party-pay"></a>

### 第三方代付

**端到端旅程** [第三方代付订阅](journeys.md#journey-journey-subscribe-third-party-step-3)

**业务目标**：逐步核对第三方代付中的单据流转、经办责任与履约依据。

#### 1. 付款委托方签署《代付委托书》

2026年8月10日 10:00 UTC · 付款委托方（用户） → 代付服务方（支付机构）

[`signContractPaymentMandate`](../delivery/release/paths/payment-mandates.json#/post) · `ev:sign-payment-mandate`

2026年8月10日 10:00 UTC，付款委托方向代付服务方签署《代付委托书》。

##### 代付委托书

- 委托支付金额：¥39\.00
- 委托支付的订阅款申请编号：author\-onboarding\-and\-royalty\-bill\-1
- 签订时间：2026年8月10日 10:00 UTC

> **协同待办**：待代付服务方接续扣款授权申请。

#### 2. 代付服务方提交《扣款授权申请》

2026年8月10日 10:00 UTC · 代付服务方（支付机构） → 付款委托方（用户）

[`requestRequestAuthorization`](../delivery/release/paths/payment-mandates--contractId--authorization.json#/post) · `ev:request-authorization`

- **承接第 1 步**：付款委托方签署《代付委托书》

这一步以《代付委托书》为依据。

2026年8月10日 10:00 UTC，代付服务方向付款委托方提交《扣款授权申请》。

##### 扣款授权申请

- 发起时间：2026年8月10日 10:00 UTC
- 截止时间：2026年8月11日 10:00 UTC（按「扣款授权申请自发起起 24 小时有效」自动核算）

> **协同待办**：待付款委托方于2026年8月11日 10:00 UTC前接续扣款授权回执。

#### 3. 付款委托方签发《扣款授权回执》

2026年8月10日 10:00 UTC · 付款委托方（用户） → 代付服务方（支付机构）

[`confirmConfirmationAuthorization`](../delivery/release/paths/payment-mandates--contractId--authorization--confirmation.json#/post) · `ev:confirm-authorization`

- **承接第 2 步**：代付服务方提交《扣款授权申请》

这一步以《扣款授权申请》为依据。

2026年8月10日 10:00 UTC，付款委托方向代付服务方签发《扣款授权回执》。

##### 扣款授权回执

- 确认时间：2026年8月10日 10:00 UTC

> **协同待办**：待付款委托方接续代付指令。

#### 4. 付款委托方发出《代付指令》

2026年8月10日 10:00 UTC · 付款委托方（用户） → 代付服务方（支付机构）

[`requestRequestTransfer`](../delivery/release/paths/payment-mandates--contractId--transfer.json#/post) · `ev:request-transfer`

- **承接第 3 步**：付款委托方签发《扣款授权回执》

这一步以《扣款授权回执》为依据。

2026年8月10日 10:00 UTC，付款委托方向代付服务方发出《代付指令》。

##### 代付指令

- 发起时间：2026年8月10日 10:00 UTC
- 截止时间：2026年8月11日 10:00 UTC（按「代付指令自发起起 24 小时有效」自动核算）

> **协同待办**：待代付服务方于2026年8月11日 10:00 UTC前接续代付支付凭证。

#### 5. 代付服务方出具《代付支付凭证》

2026年8月10日 10:00 UTC · 代付服务方（支付机构） → 付款委托方（用户）

[`confirmConfirmationTransfer`](../delivery/release/paths/payment-mandates--contractId--transfer--confirmation.json#/post) · `ev:confirm-transfer`

- **承接第 4 步**：付款委托方发出《代付指令》

这一步以《代付指令》为依据。

2026年8月10日 10:00 UTC，代付服务方向付款委托方出具《代付支付凭证》。

这份单据也作为《订阅到账依据》。

##### 代付支付凭证（扮演：订阅到账依据）

- 确认时间：2026年8月10日 10:00 UTC
- 实际划付金额：¥39\.00（按「按已授权委托书上的金额划款」自动核算）
- 对应订阅款申请编号：author\-onboarding\-and\-royalty\-bill\-1（按「付款回执标明委托书指定的订阅款申请」自动核算）

## 端到端旅程（Journeys）

<a id="story-journey-discontinued-refund"></a>

### 作者违约与读者退款

**端到端旅程** [作者违约与读者退款](journeys.md#journey-journey-discontinued-refund)

**业务目标**：逐步核对作者违约与读者退款中的单据流转、经办责任与履约依据。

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

[`signContractSubscription`](../delivery/release/paths/subscriptions.json#/post) · `ev:sign-subscription`

订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

##### 专栏订阅合同

- 订阅标价：¥39\.00
- 订阅专栏编号：column\-system\-design
- 签订时间：2026年8月10日 09:00 UTC

> **协同待办**：待接续订阅款申请、专栏断更退款申请，责任方待明确。

#### 2. 内容提供方发出《订阅款申请》

2026年8月10日 09:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`requestRequestSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment.json#/post) · `ev:request-subscription-payment`

- **承接第 1 幕第 1 步**：订阅方签署《专栏订阅合同》

内容提供方就该笔订阅发出39元的《订阅款申请》。

##### 订阅款申请

- 发起时间：2026年8月10日 09:00 UTC
- 应付订阅款：¥39\.00（按「应付订阅款等于合同标价」自动核算）
- 截止时间：2026年8月11日 09:00 UTC（按「订阅款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待订阅方于2026年8月11日 09:00 UTC前接续订阅款到账确认。

#### 3. 订阅方登记《订阅款到账确认》

2026年8月10日 10:15 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`confirmConfirmationSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment--confirmation.json#/post) · `ev:confirm-subscription-payment`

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

[`signContractPrepaidAccount`](../delivery/release/paths/prepaid-accounts.json#/post) · `ev:sign-prepaid-account`

预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

##### 预付费账户协议书

- 账户可用余额：¥100\.00
- 签订时间：2026年8月10日 08:30 UTC

> **协同待办**：待接续预付账户缴存申请、预付费扣款申请，责任方待明确。

#### 2. 预付账户发行方发出《预付账户缴存申请》

2026年8月10日 08:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`requestRequestPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding.json#/post) · `ev:request-prepaid-funding`

- **承接第 2 幕第 1 步**：预付账户持有人签署《预付费账户协议书》

预付账户发行方发出100元的《预付账户缴存申请》。

##### 预付账户缴存申请

- 发起时间：2026年8月10日 08:30 UTC
- 应缴存金额：¥100\.00（按「应缴存金额等于预付费账户约定余额」自动核算）
- 截止时间：2026年8月11日 08:30 UTC（按「预付账户缴存申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户持有人于2026年8月11日 08:30 UTC前接续预付账户缴存确认。

#### 3. 预付账户持有人签发《预付账户缴存确认》

2026年8月10日 08:45 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`confirmConfirmationPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding--confirmation.json#/post) · `ev:confirm-prepaid-funding`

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

[`requestRequestPrepaidDeduction`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-deductions.json#/post) · `ev:request-prepaid-deduction`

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

[`confirmConfirmationPrepaidDeduction`](../delivery/release/paths/prepaid-deduction-requests--prepaidDeductionRequestId--confirmation.json#/post) · `ev:confirm-prepaid-deduction`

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

[`openRfpTopicProposal`](../delivery/release/paths/topic-proposals.json#/post) · `ev:open-topic-proposal`

选题提案作者（专栏作者）在立项磋商渠道向立项策划编辑（专栏编辑）提交《专栏选题意向》，拟定选题为系统设计内功、计划30篇。

##### 专栏选题意向

- 约定文章数：30
- 发起时间：2026年8月1日 09:00 UTC
- 选题名称：系统设计内功
- 截止时间：2026年8月8日 09:00 UTC（按「专栏选题意向自发起起 7 天有效」自动核算）

> **协同待办**：待选题提案作者于2026年8月8日 09:00 UTC前接续试写大纲与样稿。

#### 2. 选题提案作者提交《试写大纲与样稿》

2026年8月3日 09:00 UTC · 选题提案作者（用户） → 立项策划编辑（用户）

[`proposeProposalSampleManuscript`](../delivery/release/paths/topic-proposals--proposalId--sample-manuscripts.json#/post) · `ev:propose-sample-manuscript`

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

[`proposeProposalSampleManuscript`](../delivery/release/paths/topic-proposals--proposalId--sample-manuscripts.json#/post) · `ev:propose-sample-manuscript`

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

[`sign-from-proposal.sample-manuscriptContractAuthorCreation`](../delivery/release/paths/sample-manuscripts--sampleManuscriptId--author-creations.json#/post) · `ev:sign-author-creation`

- **承接第 4 幕第 3 步**：选题提案作者修订《试写大纲与样稿》

立项策划编辑依据《专栏立项评审凭证》接受选题提案作者的第2版试写，签署《作者创作协议书》。双方约定预付稿费15元、分成比例30%、断更违约金100元。

##### 作者创作协议书

- 预付稿费：¥15\.00
- 断更违约金：¥100\.00
- 约定交稿总篇数：30
- 分成比例基点：3000
- 分成结算周期天数：30
- 签约专栏编号：column\-system\-design
- 立项评审凭证编号：approval\-sd\-01
- 签订时间：2026年8月6日 09:00 UTC

> **协同待办**：待接续预付稿费申请、章节交稿申请、作者断更违约金申请，责任方待明确。

#### 2. 签约作者提交《预付稿费申请》

2026年8月6日 10:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`requestRequestAdvancePayment`](../delivery/release/paths/author-creations--contractId--advance-payment.json#/post) · `ev:request-advance-payment`

- **承接第 5 幕第 1 步**：立项策划编辑签署《作者创作协议书》

签约作者依协议向平台签约方提交《预付稿费申请》，应收预付款自动核算为15元。

##### 预付稿费申请

- 发起时间：2026年8月6日 10:00 UTC
- 应付预付稿费：¥15\.00（按「应付预付稿费等于协议约定预付款金额」自动核算）
- 截止时间：2026年8月9日 10:00 UTC（按「预付稿费申请自发起起 72 小时有效」自动核算）

> **协同待办**：待平台签约方于2026年8月9日 10:00 UTC前接续预付稿费支付凭证。

#### 3. 平台签约方出具《预付稿费支付凭证》

2026年8月6日 12:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`confirmConfirmationAdvancePayment`](../delivery/release/paths/author-creations--contractId--advance-payment--confirmation.json#/post) · `ev:confirm-advance-payment`

- **承接第 5 幕第 2 步**：签约作者提交《预付稿费申请》

平台签约方向签约作者支付15元预付稿费并出具《预付稿费支付凭证》，后续结算分成时须先抵扣该笔预付款。

##### 预付稿费支付凭证

- 实付预付稿费：¥15\.00
- 确认时间：2026年8月6日 12:00 UTC

#### 4. 平台签约方发出《章节交稿申请》

2026年8月7日 09:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`requestRequestManuscriptDelivery`](../delivery/release/paths/author-creations--contractId--manuscript-deliveries.json#/post) · `ev:request-manuscript-delivery`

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

[`branch-relation.request.author-breach-penalty-request.manuscript-deliveryRequestAuthorBreachPenalty`](../delivery/release/paths/manuscript-delivery-requests--manuscriptDeliveryRequestId--compensations--author-breach-penalty.json#/post) · `ev:compensate-author-breach-penalty`

- **承接第 5 幕第 1 步**：立项策划编辑签署《作者创作协议书》
- **承接第 5 幕第 4 步**：平台签约方发出《章节交稿申请》

第1章交稿申请超过8月15日截止时间仍未交稿，触发断更违约。平台签约方在作者协议违约补偿分支上向签约作者发起100元的《作者断更违约金申请》。

##### 作者断更违约金申请

- 发起时间：2026年8月20日 09:00 UTC
- 应付违约金：¥100\.00（按「应付断更违约金等于作者创作协议约定金额」自动核算）
- 违约交稿申请编号：《章节交稿申请》（按「断更违约金申请关联超期的章节交稿申请编号」自动核算）
- 截止时间：2026年8月23日 09:00 UTC（按「断更违约金申请自发起起 72 小时有效」自动核算）

> **协同待办**：待签约作者于2026年8月23日 09:00 UTC前接续作者断更违约金回执。

#### 2. 签约作者出具《作者断更违约金回执》

2026年8月21日 09:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`confirmConfirmationAuthorBreachPenalty`](../delivery/release/paths/author-breach-penalty-requests--authorBreachPenaltyRequestId--confirmation.json#/post) · `ev:confirm-author-breach-penalty`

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

[`requestRequestDiscontinuationRefund`](../delivery/release/paths/subscriptions--contractId--discontinuation-refund.json#/post) · `ev:request-discontinuation-refund`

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

[`confirmConfirmationDiscontinuationRefund`](../delivery/release/paths/subscriptions--contractId--discontinuation-refund--confirmation.json#/post) · `ev:confirm-discontinuation-refund`

- **承接第 7 幕第 1 步**：订阅方提交《专栏断更退款申请》

内容提供方在退款窗口内完成39元全额退款，向订阅方出具《断更退款及免付回执》，并确认若该专栏再次上架时订阅方享有免付免费阅读资格。

##### 断更退款及免付回执

- 实退金额：¥39\.00
- 原订阅款到账确认编号：《订阅款到账确认》
- 确认时间：2026年8月29日 12:00 UTC
- 再次上架免费阅读资格：是

</details>

<a id="story-journey-monthly-royalty"></a>

### 订阅收入与月度稿酬结算

**端到端旅程** [订阅收入与月度稿酬结算](journeys.md#journey-journey-monthly-royalty)

**业务目标**：逐步核对订阅收入与月度稿酬结算中的单据流转、经办责任与履约依据。

#### 端到端分幕总览

| 幕 | 短故事 | 上下文 | 步数 | 关键产出凭证 | 移交目标 |
| --- | --- | --- | --- | --- | --- |
| 1 | 作者提交选题并审稿 | 专栏立项磋商 | 3 | 试写大纲与样稿 | 第 8 幕 |
| 2 | 订阅、确认到账与开通（sub1 · 第一位订阅读者） | 内容订阅协议 | 3 | 订阅款申请（应付订阅款 ¥39\.00）、订阅款到账确认（到账金额 ¥39\.00） | 第 4 幕、第 9 幕 |
| 3 | 预付费账户开户与缴存（sub1/@payment\-proof\-slot/） | 预付费账户协议 | 3 | 预付费账户协议书（账户可用余额 ¥100\.00）、预付账户缴存确认（实缴金额 ¥100\.00） | 第 4 幕 |
| 4 | 预付账户扣款（sub1/@payment\-proof\-slot/ · 第一位订阅读者） | 预付费账户协议 | 2 | 预付费扣款凭证（实际扣款金额 ¥39\.00） | 第 2 幕 |
| 5 | 订阅、确认到账与开通（sub2 · 第二位订阅读者） | 内容订阅协议 | 3 | 订阅款申请、订阅款到账确认 | 第 7 幕、第 9 幕 |
| 6 | 预付费账户开户与缴存（sub2/@payment\-proof\-slot/） | 预付费账户协议 | 3 | 预付费账户协议书（账户可用余额 ¥100\.00）、预付账户缴存确认（实缴金额 ¥100\.00） | 第 7 幕 |
| 7 | 预付账户扣款（sub2/@payment\-proof\-slot/ · 第二位订阅读者） | 预付费账户协议 | 2 | 预付费扣款凭证 | 第 5 幕 |
| 8 | 作者签约、预付款与首章交付 | 作者创作协议 | 5 | 作者创作协议书（预付稿费 ¥15\.00、断更违约金 ¥100\.00）、预付稿费支付凭证（实付预付稿费 ¥15\.00）、章节交稿确认 | 第 9 幕 |
| 9 | 作者月度分成抵扣结算 | 作者创作协议 | 2 | 专栏分成结算回执（实付分成金额 ¥8\.40） | — |

<details>
<summary>第 1 幕 · 作者提交选题并审稿</summary>

#### 1. 选题提案作者提交《专栏选题意向》

2026年8月1日 09:00 UTC · 选题提案作者（用户） → 立项策划编辑（用户）

[`openRfpTopicProposal`](../delivery/release/paths/topic-proposals.json#/post) · `ev:open-topic-proposal`

选题提案作者（专栏作者）在立项磋商渠道向立项策划编辑（专栏编辑）提交《专栏选题意向》，拟定选题为系统设计内功、计划30篇。

##### 专栏选题意向

- 约定文章数：30
- 发起时间：2026年8月1日 09:00 UTC
- 选题名称：系统设计内功
- 截止时间：2026年8月8日 09:00 UTC（按「专栏选题意向自发起起 7 天有效」自动核算）

> **协同待办**：待选题提案作者于2026年8月8日 09:00 UTC前接续试写大纲与样稿。

#### 2. 选题提案作者提交《试写大纲与样稿》

2026年8月3日 09:00 UTC · 选题提案作者（用户） → 立项策划编辑（用户）

[`proposeProposalSampleManuscript`](../delivery/release/paths/topic-proposals--proposalId--sample-manuscripts.json#/post) · `ev:propose-sample-manuscript`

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

[`proposeProposalSampleManuscript`](../delivery/release/paths/topic-proposals--proposalId--sample-manuscripts.json#/post) · `ev:propose-sample-manuscript`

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

[`signContractSubscription`](../delivery/release/paths/subscriptions.json#/post) · `ev:sign-subscription`

订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

##### 专栏订阅合同

- 订阅标价：¥39\.00
- 订阅专栏编号：column\-system\-design
- 签订时间：2026年8月10日 09:00 UTC

> **协同待办**：待内容提供方接续订阅款申请。

#### 2. 内容提供方发出《订阅款申请》

2026年8月10日 09:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`requestRequestSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment.json#/post) · `ev:request-subscription-payment`

- **承接第 2 幕第 1 步**：订阅方签署《专栏订阅合同》

内容提供方就该笔订阅发出39元的《订阅款申请》。

##### 订阅款申请

- 发起时间：2026年8月10日 09:00 UTC
- 应付订阅款：¥39\.00（按「应付订阅款等于合同标价」自动核算）
- 截止时间：2026年8月11日 09:00 UTC（按「订阅款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待订阅方于2026年8月11日 09:00 UTC前接续订阅款到账确认。

#### 3. 订阅方登记《订阅款到账确认》

2026年8月10日 10:15 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`confirmConfirmationSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment--confirmation.json#/post) · `ev:confirm-subscription-payment`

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

[`signContractPrepaidAccount`](../delivery/release/paths/prepaid-accounts.json#/post) · `ev:sign-prepaid-account`

预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

##### 预付费账户协议书

- 账户可用余额：¥100\.00
- 签订时间：2026年8月10日 08:30 UTC

> **协同待办**：待接续预付账户缴存申请、预付费扣款申请，责任方待明确。

#### 2. 预付账户发行方发出《预付账户缴存申请》

2026年8月10日 08:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`requestRequestPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding.json#/post) · `ev:request-prepaid-funding`

- **承接第 3 幕第 1 步**：预付账户持有人签署《预付费账户协议书》

预付账户发行方发出100元的《预付账户缴存申请》。

##### 预付账户缴存申请

- 发起时间：2026年8月10日 08:30 UTC
- 应缴存金额：¥100\.00（按「应缴存金额等于预付费账户约定余额」自动核算）
- 截止时间：2026年8月11日 08:30 UTC（按「预付账户缴存申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户持有人于2026年8月11日 08:30 UTC前接续预付账户缴存确认。

#### 3. 预付账户持有人签发《预付账户缴存确认》

2026年8月10日 08:45 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`confirmConfirmationPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding--confirmation.json#/post) · `ev:confirm-prepaid-funding`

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

[`requestRequestPrepaidDeduction`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-deductions.json#/post) · `ev:request-prepaid-deduction`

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

[`confirmConfirmationPrepaidDeduction`](../delivery/release/paths/prepaid-deduction-requests--prepaidDeductionRequestId--confirmation.json#/post) · `ev:confirm-prepaid-deduction`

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

[`signContractSubscription`](../delivery/release/paths/subscriptions.json#/post) · `ev:sign-subscription`

订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

##### 专栏订阅合同

- 订阅标价：¥39\.00
- 订阅专栏编号：column\-system\-design
- 签订时间：2026年8月12日 09:00 UTC

> **协同待办**：待内容提供方接续订阅款申请。

#### 2. 内容提供方发出《订阅款申请》

2026年8月12日 09:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`requestRequestSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment.json#/post) · `ev:request-subscription-payment`

- **承接第 5 幕第 1 步**：订阅方签署《专栏订阅合同》

内容提供方就该笔订阅发出39元的《订阅款申请》。

##### 订阅款申请

- 发起时间：2026年8月12日 09:00 UTC

> **协同待办**：待订阅方接续订阅款到账确认。

#### 3. 订阅方登记《订阅款到账确认》

2026年8月12日 10:15 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`confirmConfirmationSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment--confirmation.json#/post) · `ev:confirm-subscription-payment`

- **承接第 5 幕第 2 步**：内容提供方发出《订阅款申请》
- **承接第 7 幕第 2 步**：预付账户发行方出具《预付费扣款凭证》

这一步以《订阅款申请》、《预付费扣款凭证》为依据。

2026年8月12日 10:15 UTC，订阅方以《预付费扣款凭证》作为《订阅到账依据》，向内容提供方登记《订阅款到账确认》。

##### 订阅款到账确认

- 确认时间：2026年8月12日 10:15 UTC

> **协同待办**：待签约作者接续专栏分成结算申请。

</details>

<details>
<summary>第 6 幕 · 预付费账户开户与缴存（sub2/@payment-proof-slot/）</summary>

#### 1. 预付账户持有人签署《预付费账户协议书》

2026年8月10日 08:30 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`signContractPrepaidAccount`](../delivery/release/paths/prepaid-accounts.json#/post) · `ev:sign-prepaid-account`

预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

##### 预付费账户协议书

- 账户可用余额：¥100\.00
- 签订时间：2026年8月10日 08:30 UTC

> **协同待办**：待接续预付账户缴存申请、预付费扣款申请，责任方待明确。

#### 2. 预付账户发行方发出《预付账户缴存申请》

2026年8月10日 08:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`requestRequestPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding.json#/post) · `ev:request-prepaid-funding`

- **承接第 6 幕第 1 步**：预付账户持有人签署《预付费账户协议书》

预付账户发行方发出100元的《预付账户缴存申请》。

##### 预付账户缴存申请

- 发起时间：2026年8月10日 08:30 UTC
- 应缴存金额：¥100\.00（按「应缴存金额等于预付费账户约定余额」自动核算）
- 截止时间：2026年8月11日 08:30 UTC（按「预付账户缴存申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户持有人于2026年8月11日 08:30 UTC前接续预付账户缴存确认。

#### 3. 预付账户持有人签发《预付账户缴存确认》

2026年8月10日 08:45 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`confirmConfirmationPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding--confirmation.json#/post) · `ev:confirm-prepaid-funding`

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

[`requestRequestPrepaidDeduction`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-deductions.json#/post) · `ev:request-prepaid-deduction`

- **承接第 5 幕第 2 步**：内容提供方发出《订阅款申请》
- **承接第 6 幕第 1 步**：预付账户持有人签署《预付费账户协议书》
- **承接第 6 幕第 3 步**：预付账户持有人签发《预付账户缴存确认》

预付账户持有人提交一笔39元的《预付费扣款申请》。

##### 预付费扣款申请

- 申请扣款金额：¥39\.00
- 对应订阅款申请编号：《订阅款申请》
- 发起时间：2026年8月12日 09:30 UTC

> **协同待办**：待预付账户发行方接续预付费扣款凭证。

#### 2. 预付账户发行方出具《预付费扣款凭证》

2026年8月12日 09:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`confirmConfirmationPrepaidDeduction`](../delivery/release/paths/prepaid-deduction-requests--prepaidDeductionRequestId--confirmation.json#/post) · `ev:confirm-prepaid-deduction`

- **承接第 7 幕第 1 步**：预付账户持有人提交《预付费扣款申请》

预付账户发行方按《预付费扣款申请》扣款39元，向预付账户持有人出具《预付费扣款凭证》。这份凭证作为该笔订阅付款的《订阅到账依据》。

##### 预付费扣款凭证（扮演：订阅到账依据）

- 确认时间：2026年8月12日 09:30 UTC

> **协同待办**：待订阅方接续订阅款到账确认。

</details>

<details>
<summary>第 8 幕 · 作者签约、预付款与首章交付</summary>

#### 1. 立项策划编辑签署《作者创作协议书》

2026年8月6日 09:00 UTC · 立项策划编辑（用户） → 选题提案作者（用户）

[`sign-from-proposal.sample-manuscriptContractAuthorCreation`](../delivery/release/paths/sample-manuscripts--sampleManuscriptId--author-creations.json#/post) · `ev:sign-author-creation`

- **承接第 1 幕第 3 步**：选题提案作者修订《试写大纲与样稿》

立项策划编辑依据《专栏立项评审凭证》接受选题提案作者的第2版试写，签署《作者创作协议书》。双方约定预付稿费15元、分成比例30%、断更违约金100元。

##### 作者创作协议书

- 预付稿费：¥15\.00
- 断更违约金：¥100\.00
- 约定交稿总篇数：30
- 分成比例基点：3000
- 分成结算周期天数：30
- 签约专栏编号：column\-system\-design
- 立项评审凭证编号：approval\-sd\-01
- 签订时间：2026年8月6日 09:00 UTC

> **协同待办**：待接续预付稿费申请、章节交稿申请、专栏分成结算申请，责任方待明确。

#### 2. 签约作者提交《预付稿费申请》

2026年8月6日 10:00 UTC · 签约作者（用户） → 平台签约方（内容平台）

[`requestRequestAdvancePayment`](../delivery/release/paths/author-creations--contractId--advance-payment.json#/post) · `ev:request-advance-payment`

- **承接第 8 幕第 1 步**：立项策划编辑签署《作者创作协议书》

签约作者依协议向平台签约方提交《预付稿费申请》，应收预付款自动核算为15元。

##### 预付稿费申请

- 发起时间：2026年8月6日 10:00 UTC
- 应付预付稿费：¥15\.00（按「应付预付稿费等于协议约定预付款金额」自动核算）
- 截止时间：2026年8月9日 10:00 UTC（按「预付稿费申请自发起起 72 小时有效」自动核算）

> **协同待办**：待平台签约方于2026年8月9日 10:00 UTC前接续预付稿费支付凭证。

#### 3. 平台签约方出具《预付稿费支付凭证》

2026年8月6日 12:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`confirmConfirmationAdvancePayment`](../delivery/release/paths/author-creations--contractId--advance-payment--confirmation.json#/post) · `ev:confirm-advance-payment`

- **承接第 8 幕第 2 步**：签约作者提交《预付稿费申请》

平台签约方向签约作者支付15元预付稿费并出具《预付稿费支付凭证》，后续结算分成时须先抵扣该笔预付款。

##### 预付稿费支付凭证

- 实付预付稿费：¥15\.00
- 确认时间：2026年8月6日 12:00 UTC

> **协同待办**：待签约作者接续专栏分成结算申请。

#### 4. 平台签约方发出《章节交稿申请》

2026年8月7日 09:00 UTC · 平台签约方（内容平台） → 签约作者（用户）

[`requestRequestManuscriptDelivery`](../delivery/release/paths/author-creations--contractId--manuscript-deliveries.json#/post) · `ev:request-manuscript-delivery`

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

[`confirmConfirmationManuscriptDelivery`](../delivery/release/paths/manuscript-delivery-requests--manuscriptDeliveryRequestId--confirmation.json#/post) · `ev:confirm-manuscript-delivery`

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

[`requestRequestRoyaltySettlement`](../delivery/release/paths/author-creations--contractId--royalty-settlements.json#/post) · `ev:request-royalty-settlement`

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

[`confirmConfirmationRoyaltySettlement`](../delivery/release/paths/royalty-settlement-requests--royaltySettlementRequestId--confirmation.json#/post) · `ev:confirm-royalty-settlement`

- **承接第 9 幕第 1 步**：签约作者提交《专栏分成结算申请》

平台签约方在结算窗口内向签约作者支付8\.40元盈余分成，并出具《专栏分成结算回执》闭合本期收益结算。

##### 专栏分成结算回执

- 实付分成金额：¥8\.40
- 确认时间：2026年9月2日 10:00 UTC

</details>

<a id="story-journey-subscribe-prepaid"></a>

### 预付账户订阅

**端到端旅程** [预付账户订阅](journeys.md#journey-journey-subscribe-prepaid)

**业务目标**：逐步核对预付账户订阅中的单据流转、经办责任与履约依据。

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

[`signContractSubscription`](../delivery/release/paths/subscriptions.json#/post) · `ev:sign-subscription`

订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

##### 专栏订阅合同

- 订阅标价：¥39\.00
- 订阅专栏编号：column\-system\-design
- 签订时间：2026年8月10日 09:00 UTC

> **协同待办**：待内容提供方接续订阅款申请。

#### 2. 内容提供方发出《订阅款申请》

2026年8月10日 09:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`requestRequestSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment.json#/post) · `ev:request-subscription-payment`

- **承接第 1 幕第 1 步**：订阅方签署《专栏订阅合同》

内容提供方就该笔订阅发出39元的《订阅款申请》。

##### 订阅款申请

- 发起时间：2026年8月10日 09:00 UTC
- 应付订阅款：¥39\.00（按「应付订阅款等于合同标价」自动核算）
- 截止时间：2026年8月11日 09:00 UTC（按「订阅款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待订阅方于2026年8月11日 09:00 UTC前接续订阅款到账确认。

#### 3. 订阅方登记《订阅款到账确认》

2026年8月10日 10:15 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`confirmConfirmationSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment--confirmation.json#/post) · `ev:confirm-subscription-payment`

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

[`requestRequestAccess`](../delivery/release/paths/subscriptions--contractId--access.json#/post) · `ev:request-access`

- **承接第 1 幕第 3 步**：订阅方登记《订阅款到账确认》

这一步以《订阅款到账确认》为依据。

2026年8月10日 12:00 UTC，订阅方向内容提供方提交《专栏开通申请》。

##### 专栏开通申请

- 发起时间：2026年8月10日 12:00 UTC
- 截止时间：2026年8月11日 12:00 UTC（按「专栏开通申请自发起起 24 小时有效」自动核算）

> **协同待办**：待内容提供方于2026年8月11日 12:00 UTC前接续阅读权限开通回执。

#### 5. 内容提供方出具《阅读权限开通回执》

2026年8月10日 12:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`confirmConfirmationAccess`](../delivery/release/paths/subscriptions--contractId--access--confirmation.json#/post) · `ev:confirm-access`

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

[`signContractPrepaidAccount`](../delivery/release/paths/prepaid-accounts.json#/post) · `ev:sign-prepaid-account`

预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

##### 预付费账户协议书

- 账户可用余额：¥100\.00
- 签订时间：2026年8月10日 08:30 UTC

> **协同待办**：待接续预付账户缴存申请、预付费扣款申请，责任方待明确。

#### 2. 预付账户发行方发出《预付账户缴存申请》

2026年8月10日 08:30 UTC · 预付账户发行方（内容平台） → 预付账户持有人（用户）

[`requestRequestPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding.json#/post) · `ev:request-prepaid-funding`

- **承接第 2 幕第 1 步**：预付账户持有人签署《预付费账户协议书》

预付账户发行方发出100元的《预付账户缴存申请》。

##### 预付账户缴存申请

- 发起时间：2026年8月10日 08:30 UTC
- 应缴存金额：¥100\.00（按「应缴存金额等于预付费账户约定余额」自动核算）
- 截止时间：2026年8月11日 08:30 UTC（按「预付账户缴存申请自发起起 24 小时有效」自动核算）

> **协同待办**：待预付账户持有人于2026年8月11日 08:30 UTC前接续预付账户缴存确认。

#### 3. 预付账户持有人签发《预付账户缴存确认》

2026年8月10日 08:45 UTC · 预付账户持有人（用户） → 预付账户发行方（内容平台）

[`confirmConfirmationPrepaidFunding`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-funding--confirmation.json#/post) · `ev:confirm-prepaid-funding`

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

[`requestRequestPrepaidDeduction`](../delivery/release/paths/prepaid-accounts--contractId--prepaid-deductions.json#/post) · `ev:request-prepaid-deduction`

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

[`confirmConfirmationPrepaidDeduction`](../delivery/release/paths/prepaid-deduction-requests--prepaidDeductionRequestId--confirmation.json#/post) · `ev:confirm-prepaid-deduction`

- **承接第 3 幕第 1 步**：预付账户持有人提交《预付费扣款申请》

预付账户发行方按《预付费扣款申请》扣款39元，向预付账户持有人出具《预付费扣款凭证》。这份凭证作为该笔订阅付款的《订阅到账依据》。

##### 预付费扣款凭证（扮演：订阅到账依据）

- 确认时间：2026年8月10日 09:30 UTC
- 实际扣款金额：¥39\.00（按「实扣金额取自预付费扣款申请金额」自动核算）
- 对应订阅款申请编号：《订阅款申请》（按「预付费扣款凭证沿用扣款申请指定的订阅款申请编号」自动核算）

> **协同待办**：待订阅方接续订阅款到账确认。

</details>

<a id="story-journey-subscribe-third-party"></a>

### 第三方代付订阅

**端到端旅程** [第三方代付订阅](journeys.md#journey-journey-subscribe-third-party)

**业务目标**：逐步核对第三方代付订阅中的单据流转、经办责任与履约依据。

#### 端到端分幕总览

| 幕 | 短故事 | 上下文 | 步数 | 关键产出凭证 | 移交目标 |
| --- | --- | --- | --- | --- | --- |
| 1 | 订阅、确认到账与开通 | 内容订阅协议 | 5 | 订阅款申请（应付订阅款 ¥39\.00）、阅读权限开通回执 | 第 2 幕 |
| 2 | 第三方代付（subscribe\-core/@payment\-proof\-slot/） | 第三方代付协议 | 5 | 代付支付凭证（实际划付金额 ¥39\.00） | 第 1 幕 |

<details open>
<summary>第 1 幕 · 订阅、确认到账与开通</summary>

#### 1. 订阅方签署《专栏订阅合同》

2026年8月10日 09:00 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`signContractSubscription`](../delivery/release/paths/subscriptions.json#/post) · `ev:sign-subscription`

订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

##### 专栏订阅合同

- 订阅标价：¥39\.00
- 订阅专栏编号：column\-system\-design
- 签订时间：2026年8月10日 09:00 UTC

> **协同待办**：待内容提供方接续订阅款申请。

#### 2. 内容提供方发出《订阅款申请》

2026年8月10日 09:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`requestRequestSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment.json#/post) · `ev:request-subscription-payment`

- **承接第 1 幕第 1 步**：订阅方签署《专栏订阅合同》

内容提供方就该笔订阅发出39元的《订阅款申请》。

##### 订阅款申请

- 发起时间：2026年8月10日 09:00 UTC
- 应付订阅款：¥39\.00（按「应付订阅款等于合同标价」自动核算）
- 截止时间：2026年8月11日 09:00 UTC（按「订阅款申请自发起起 24 小时有效」自动核算）

> **协同待办**：待订阅方于2026年8月11日 09:00 UTC前接续订阅款到账确认。

#### 3. 订阅方登记《订阅款到账确认》

2026年8月10日 10:15 UTC · 订阅方（用户） → 内容提供方（内容平台）

[`confirmConfirmationSubscriptionPayment`](../delivery/release/paths/subscriptions--contractId--subscription-payment--confirmation.json#/post) · `ev:confirm-subscription-payment`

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

[`requestRequestAccess`](../delivery/release/paths/subscriptions--contractId--access.json#/post) · `ev:request-access`

- **承接第 1 幕第 3 步**：订阅方登记《订阅款到账确认》

这一步以《订阅款到账确认》为依据。

2026年8月10日 12:00 UTC，订阅方向内容提供方提交《专栏开通申请》。

##### 专栏开通申请

- 发起时间：2026年8月10日 12:00 UTC
- 截止时间：2026年8月11日 12:00 UTC（按「专栏开通申请自发起起 24 小时有效」自动核算）

> **协同待办**：待内容提供方于2026年8月11日 12:00 UTC前接续阅读权限开通回执。

#### 5. 内容提供方出具《阅读权限开通回执》

2026年8月10日 12:00 UTC · 内容提供方（内容平台） → 订阅方（用户）

[`confirmConfirmationAccess`](../delivery/release/paths/subscriptions--contractId--access--confirmation.json#/post) · `ev:confirm-access`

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

[`signContractPaymentMandate`](../delivery/release/paths/payment-mandates.json#/post) · `ev:sign-payment-mandate`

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

[`requestRequestAuthorization`](../delivery/release/paths/payment-mandates--contractId--authorization.json#/post) · `ev:request-authorization`

- **承接第 2 幕第 1 步**：付款委托方签署《代付委托书》

这一步以《代付委托书》为依据。

2026年8月10日 10:00 UTC，代付服务方向付款委托方提交《扣款授权申请》。

##### 扣款授权申请

- 发起时间：2026年8月10日 10:00 UTC
- 截止时间：2026年8月11日 10:00 UTC（按「扣款授权申请自发起起 24 小时有效」自动核算）

> **协同待办**：待付款委托方于2026年8月11日 10:00 UTC前接续扣款授权回执。

#### 3. 付款委托方签发《扣款授权回执》

2026年8月10日 10:00 UTC · 付款委托方（用户） → 代付服务方（支付机构）

[`confirmConfirmationAuthorization`](../delivery/release/paths/payment-mandates--contractId--authorization--confirmation.json#/post) · `ev:confirm-authorization`

- **承接第 2 幕第 2 步**：代付服务方提交《扣款授权申请》

这一步以《扣款授权申请》为依据。

2026年8月10日 10:00 UTC，付款委托方向代付服务方签发《扣款授权回执》。

##### 扣款授权回执

- 确认时间：2026年8月10日 10:00 UTC

> **协同待办**：待付款委托方接续代付指令。

#### 4. 付款委托方发出《代付指令》

2026年8月10日 10:00 UTC · 付款委托方（用户） → 代付服务方（支付机构）

[`requestRequestTransfer`](../delivery/release/paths/payment-mandates--contractId--transfer.json#/post) · `ev:request-transfer`

- **承接第 2 幕第 3 步**：付款委托方签发《扣款授权回执》

这一步以《扣款授权回执》为依据。

2026年8月10日 10:00 UTC，付款委托方向代付服务方发出《代付指令》。

##### 代付指令

- 发起时间：2026年8月10日 10:00 UTC
- 截止时间：2026年8月11日 10:00 UTC（按「代付指令自发起起 24 小时有效」自动核算）

> **协同待办**：待代付服务方于2026年8月11日 10:00 UTC前接续代付支付凭证。

#### 5. 代付服务方出具《代付支付凭证》

2026年8月10日 10:00 UTC · 代付服务方（支付机构） → 付款委托方（用户）

[`confirmConfirmationTransfer`](../delivery/release/paths/payment-mandates--contractId--transfer--confirmation.json#/post) · `ev:confirm-transfer`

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
