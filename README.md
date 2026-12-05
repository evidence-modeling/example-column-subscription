# 内容专栏订阅与第三方代付

## 业务背景

读者委托支付机构付了 39 元，内容平台凭什么开通专栏？平台先按订阅合同开出 3,900 分的账单。支付机构按另一份委托书扣款，回执记载原账单编号和实付金额。

## 核心建模模式

| 协议           | 参与方                 | 权责与凭证                                                                     |
| -------------- | ---------------------- | ------------------------------------------------------------------------------ |
| 内容订阅协议   | 订阅方、内容提供方     | 平台收取标价对应的订阅款。订阅人取得到账确认后申请开通，平台签发阅读权限回执。 |
| 第三方代付协议 | 付款委托方、代付服务方 | 同一读者授权扣款并指示划款，支付机构签发代付凭证。                             |

- `subscribe-and-open` 将出版平台、专栏和首章声明为领域数据种子，业务步骤从签订《专栏订阅合同》开始。领域服务通过嵌套路径 `/publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}` 提供章节查询。独立的主题资源通过 HAL 关联到出版平台。
- `confirmation.transfer` 在代付协议内记录划款事实，同时通过 `plays_role` 在订阅协议内充当 `role.payment-proof`（凭证扮演凭证角色）。故事与画布无需拆出冗余动作步骤，即可直接展示该回执对《订阅付款申请》的履约闭合，并沿 `roleify_link` 高亮跨合同桥接。到账确认引用原回执编号，核对账单、金额与支付时间，再开通合同指定的专栏。
- `unpaid-at-deadline` 中，平台开出相同金额的账单。付款窗口自发起起算 24 小时。第 25 小时尝试确认到账，Bruno 预期 HTTP 409 和 `state.conflict`，故事在此结束。

## 产物流转与探索入口

- [完整故事报告](.evidence/stories/story.md) · [OpenAPI 3.1 契约](.evidence/delivery/release/openapi.json) · [HTTP 验收套件](.evidence/acceptance/evidence-acceptance.json)

## 运行案例

先在仓库根目录完成 `pnpm install` 和 `pnpm nx build cli`，然后执行以下三条命令。

```sh
pnpm evidence check --workspace examples/column-subscription --scope 3cfa87d0-ea5c-5e09-8f99-f72ccd3f5bc6 --scope 85fe38d7-592d-58c1-b742-015d970fd273 --scope 17f25936-e4d9-527e-8b5f-5f053debe73c --scope 661f9284-d088-533a-b1f7-0e6bc9e225c2 --scope 799af8f0-2c69-5c10-b020-30b53e223c0c
pnpm evidence story --workspace examples/column-subscription --flow subscribe-and-open
pnpm evidence export --workspace examples/column-subscription --verify
```

## 在桌面端体验

打开 `examples/column-subscription`，按 `Cmd/Ctrl+3` 进入业务流。播放 `subscribe-and-open`，沿到账依据找到代付回执并观察跨合同 `plays_role` 桥接高亮。在付款申请处查看超时假设，到交付中心核对 `unpaid-at-deadline` 的拒绝原因。卡片按当前模型的规则显示，也可以用「和 AI 一起续写异常分支」讨论尚未建模的情况。
