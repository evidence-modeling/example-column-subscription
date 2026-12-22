# 内容专栏订阅与多协议出版协作

在 Evidence 桌面端打开本仓库根目录。已安装 Evidence CLI 时，可以在这里运行 `evidence inspect --workspace .`。

下文的 `pnpm` 命令和参考服务使用 [Evidence 主仓库](https://github.com/evidence-modeling/Evidence) 的工具链。在主仓库根目录运行以下命令，后续命令也从该目录执行。

```sh
pnpm install
pnpm examples:fetch column-subscription
pnpm nx build cli
```

## 业务背景

围绕知识专栏出版，同一业务生态横跨“提案立项 -> 作者创作 -> 编辑考核 -> 读者订阅 -> 断更退赔”五大合约协作与领域服务：读者既可以委托第三方支付机构代付（39 元 / 3,900 分），也可以通过预付费账户扣款开通专栏；专栏立项前需通过选题提案与两篇样稿核准；作者签约后的预付款与章节交稿同时支撑版税抵扣与编辑周度核验；专栏断更时则同时闭合读者退款与作者违约赔付。

## 核心建模模式

| 阶段 / 类型    | 上下文                         | 参与方                     | 权责与核心凭证                                                                                                      |
| -------------- | ------------------------------ | -------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `pre_contract` | `context.column-proposal`      | 拟定签约方、立项评审方     | 发布《专栏选题征集》（RFP）、提交样稿提案并由主编签发《主编立项核准》（`other_evidence`），满足门槛后转签正式协议。 |
| `contract`     | `context.content-subscription` | 订阅方、内容提供方         | 开具订阅账单、校验 `role.payment-proof` 到账凭证后开通阅读权限；发生专栏断更时执行读者退款与违约边界检验。          |
| `contract`     | `context.third-party-payment`  | 付款委托方、代付服务方     | 读者授权扣款并指示划款，支付机构签发《代付划款凭证》（通过 `plays_role` 扮演 `role.payment-proof`）。               |
| `contract`     | `context.prepaid-account`      | 账户持有人、账户发行方     | 开立预付费账户、完成充值入金并在消费扣款时签发《预付费扣款凭证》（同源扮演 `role.payment-proof`）。                 |
| `contract`     | `context.author-creation`      | 签约作者、出版平台         | 支付创作预付款、按章交稿并关联编辑审稿结果，触发作者断更违约赔付（`breach_compensation`），最终跨合同核算版税抵扣。 |
| `contract`     | `context.editor-performance`   | 专栏编辑、出版主编         | 编辑季度目标自主审批与驳回重提，以及引用作者《章节交稿凭证》的周度编辑进度核验。                                    |
| `domain`       | `context.publishing`           | 出版平台、专栏、章节、主题 | 声明领域数据种子与嵌套资源路由（`/publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}` 等）。          |
| `domain`       | `context.account`              | 用户                       | `party.user` 在各业务上下文中分别扮演订阅方、预付账户持有人、作者和编辑。                                           |
| `domain`       | `context.payment-provider`     | 支付机构                   | `party.processor` 在代付协议中扮演代付服务方。                                                                      |

- **依赖倒置与双支付渠道替换**：订阅合同的《订阅付款申请》及金额、到账规则统一绑定凭证角色 `role.payment-proof`。第三方代付（`journey-subscribe-third-party` 中的 `confirmation.transfer`）与预付费账户（`journey-subscribe-prepaid` 中的 `confirmation.prepaid-deduction`）各自通过 `plays_role` 扮演同一角色，实现不改订阅核心规则即可切换支付通道；`fund-prepaid-account` 提供开户与缴存前置；余额不足由规则反例验证 HTTP 422，付款窗口超期由 `state.deadline_expired` 自动验证 HTTP 409。
- **立项门禁、样稿交付与跨合同版税结算**：`author-onboarding` 从选题与样稿评审到签约、预付稿费与首章交稿。`monthly-author-royalty` 引用该故事和两次别名化的 `journey-subscribe-prepaid`，汇总 78 元实收、计算 23.40 元毛分成并抵扣 15 元预付款。样稿不足由 `rule.sample-count-threshold` 的反例验证。
- **自管理目标驳回重提与跨合同核验**：`editor-goal-and-weekly-review` 展示编辑器绩效合同内的季度目标首次提交被主编拒绝、编辑修正后重新申请并获批的过程，并通过《周度编辑进度核验》跨合同引用作者签发的《章节交稿凭证》完成核验闭环。
- **断更违约递归与终局边界**：`column-discontinued-refund` 演示专栏断更后既发起读者《专栏断更退款》，又触发面向作者的违约金索赔（`breach_compensation`），并验证两处违约升级至诉讼终局（`lawsuit`）时停止衍生违约规则。

## 产物流转与探索入口

- [完整故事报告](.evidence/stories/story.md) · [OpenAPI 3.1 契约](.evidence/delivery/release/openapi.json) · [HTTP 验收计划](.evidence/acceptance/evidence-acceptance.json)

## 运行案例

先在仓库根目录完成 `pnpm install` 和 `pnpm nx build cli`，然后执行以下三条命令（可将 `--flow` 替换为 `fund-prepaid-account`、`journey-subscribe-prepaid`、`column-discontinued-refund`、`author-onboarding`、`monthly-author-royalty` 或 `editor-goal-and-weekly-review`）：

```sh
pnpm evidence check --workspace examples/column-subscription --scope 3cfa87d0-ea5c-5e09-8f99-f72ccd3f5bc6 --scope 85fe38d7-592d-58c1-b742-015d970fd273 --scope 17f25936-e4d9-527e-8b5f-5f053debe73c --scope 661f9284-d088-533a-b1f7-0e6bc9e225c2 --scope 799af8f0-2c69-5c10-b020-30b53e223c0c
pnpm evidence story --workspace examples/column-subscription --flow journey-subscribe-third-party
pnpm evidence export --workspace examples/column-subscription --verify
```

## 出版聚合与订阅验收

[出版生命周期](.evidence/model/domain-stories/domain-story--column-lifecycle.json) 由平台运营创建出版方，再由出版方管理员创建草稿、添加和更新章节、删除临时章节，最后发布并回读专栏。`PUT` 清除未重传的章节摘要，保留创建时写入的 `chapter_code`。`DELETE` 返回空的 `204`，每次成功写入都会推进整棵聚合的强 `ETag`。草稿没有章节时发布会返回 `422`，已发布的章节禁止编辑或删除。成交价由订阅合同记录。

`journey-subscribe-third-party` 使用新建的专栏 ID 签约并开通阅读权限。单独验收订阅上下文时，执行器按预置数据的 URI 先发起 `GET`。在仓库根目录运行下列命令可以验证这两条路径。

```sh
node tools/verify-fulfillment-examples.mjs --example column-subscription
```

[参考服务](reference-server/server.mjs) 只实现出版上下文。测试在回环地址启动临时服务，用两组本地测试身份验证归属隔离，再用业务 Stub 跑完订阅旅程。

## 在桌面端体验

打开 `examples/column-subscription`，按 `Cmd/Ctrl+3` 进入业务流。可分别播放 `journey-subscribe-third-party`、`journey-subscribe-prepaid`、`journey-monthly-royalty` 与 `journey-discontinued-refund`，展开「前置已达成事实」查看跨合同凭证。在付款申请处推演超期，在交付中心查看超期派生校验和余额不足规则反例。卡片按当前模型的规则显示，也可以用「和 AI 一起续写异常分支」讨论尚未建模的情况。
