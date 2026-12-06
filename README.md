# 内容专栏订阅与多协议出版协作

## 业务背景

围绕知识专栏出版，同一业务生态横跨“提案立项 -> 作者创作 -> 编辑考核 -> 读者订阅 -> 断更退赔”五大合约协作与领域服务：读者既可以委托第三方支付机构代付（39 元 / 3,900 分），也可以通过预付费账户扣款开通专栏；专栏立项前需通过选题提案与两篇样稿核准；作者签约后的预付款与章节交稿同时支撑版税抵扣与编辑周度核验；专栏断更时则同时闭合读者退款与作者违约赔付。

## 核心建模模式

| 阶段 / 类型           | 上下文                         | 参与方                     | 权责与核心凭证                                                                                                   |
| --------------------- | ------------------------------ | -------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `pre_contract`        | `context.column-proposal`      | 拟定签约方、立项评审方     | 发布《专栏选题征集》（RFP）、提交样稿提案并由主编签发《主编立项核准》（`other_evidence`），满足门槛后转签正式协议。 |
| `contract`            | `context.content-subscription` | 订阅方、内容提供方         | 开具订阅账单、校验 `role.payment-proof` 到账凭证后开通阅读权限；发生专栏断更时执行读者退款与违约边界检验。       |
| `contract`            | `context.third-party-payment`  | 付款委托方、代付服务方     | 读者授权扣款并指示划款，支付机构签发《代付划款凭证》（通过 `plays_role` 扮演 `role.payment-proof`）。            |
| `contract`            | `context.prepaid-account`      | 账户持有人、账户发行方     | 开立预付费账户、完成充值入金并在消费扣款时签发《预付费扣款凭证》（同源扮演 `role.payment-proof`）。                |
| `contract`            | `context.author-creation`      | 签约作者、出版平台         | 支付创作预付款、按章交稿并关联编辑审稿结果，触发作者断更违约赔付（`breach_compensation`），最终跨合同核算版税抵扣。 |
| `contract`            | `context.editor-performance`   | 专栏编辑、出版主编         | 编辑季度目标自主审批与驳回重提，以及引用作者《章节交稿凭证》的周度编辑进度核验。                                 |
| `domain`              | `context.publishing`           | 出版平台、专栏、章节、主题 | 声明领域数据种子与嵌套资源路由（`/publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}` 等）。       |
| `domain`              | `context.account`              | 用户                       | `party.user` 在各业务上下文中分别扮演订阅方、预付账户持有人、作者和编辑。                                             |
| `domain`              | `context.payment-provider`     | 支付机构                   | `party.processor` 在代付协议中扮演代付服务方。                                                                     |

- **依赖倒置与双支付渠道替换**：订阅合同的《订阅付款申请》及金额、到账规则统一绑定凭证角色 `role.payment-proof`。第三方代付（`subscribe-and-open` 中的 `confirmation.transfer`）与预付费账户（`subscribe-with-prepaid` 中的 `confirmation.prepaid-deduction`）各自通过 `plays_role` 扮演同一角色，实现不改订阅核心规则即可切换支付通道；预付费余额不足时由 `eligibility` 规则触发 HTTP 422 拦截，24 小时付款窗口超时则由 `unpaid-at-deadline` 触发 HTTP 409 `state.conflict` 拒绝。
- **立项门禁、样稿交付与跨合同版税结算**：`author-onboarding-and-royalty` 从 `pre_contract` 上下文的选题提案开始，作者交付两篇样稿并取得《主编立项核准》后满足门槛规则进而签订《作者创作与版税合同》；随后经历预付款支付与多章节交稿，最终在 `royalty-settlement` 中跨合同引用读者订阅到账与作者预付款凭证完成版税抵扣结算。
- **自管理目标驳回重提与跨合同核验**：`editor-goal-and-weekly-review` 展示编辑器绩效合同内的季度目标首次提交被主编拒绝、编辑修正后重新申请并获批的过程，并通过《周度编辑进度核验》跨合同引用作者签发的《章节交稿凭证》完成核验闭环。
- **断更违约递归与终局边界**：`column-discontinued-refund` 演示专栏断更后既发起读者《专栏断更退款》，又触发面向作者的违约金索赔（`breach_compensation`），并验证两处违约升级至诉讼终局（`lawsuit`）时停止衍生违约规则。

## 产物流转与探索入口

- [完整故事报告](.evidence/stories/story.md) · [OpenAPI 3.1 契约](.evidence/delivery/release/openapi.json) · [HTTP 验收套件](.evidence/acceptance/evidence-acceptance.json)

## 运行案例

先在仓库根目录完成 `pnpm install` 和 `pnpm nx build cli`，然后执行以下三条命令（可将 `--flow` 替换为 `unpaid-at-deadline`、`subscribe-with-prepaid`、`column-discontinued-refund`、`author-onboarding-and-royalty` 或 `editor-goal-and-weekly-review`）：

```sh
pnpm evidence check --workspace examples/column-subscription --scope 3cfa87d0-ea5c-5e09-8f99-f72ccd3f5bc6 --scope 85fe38d7-592d-58c1-b742-015d970fd273 --scope 17f25936-e4d9-527e-8b5f-5f053debe73c --scope 661f9284-d088-533a-b1f7-0e6bc9e225c2 --scope 799af8f0-2c69-5c10-b020-30b53e223c0c
pnpm evidence story --workspace examples/column-subscription --flow subscribe-and-open
pnpm evidence export --workspace examples/column-subscription --verify
```

## 在桌面端体验

打开 `examples/column-subscription`，按 `Cmd/Ctrl+3` 进入业务流。可分别播放 `subscribe-and-open`、`subscribe-with-prepaid`、`author-onboarding-and-royalty`、`editor-goal-and-weekly-review` 与 `column-discontinued-refund`，沿到账依据或跨合同引用观察 `plays_role` 桥接与多协议证据链；在付款申请处查看超时假设，到交付中心核对 `unpaid-at-deadline` 与余额不足的拒绝原因。卡片按当前模型的规则显示，也可以用「和 AI 一起续写异常分支」讨论尚未建模的情况。
