# 内容专栏订阅与第三方代付

读者委托支付机构付了 39 元，内容平台凭什么开通专栏？平台先按订阅合同开出 3,900 分的账单。支付机构按另一份委托书扣款，回执记载原账单编号和实付金额。

| 协议           | 参与方                 | 权责与凭证                                                                     |
| -------------- | ---------------------- | ------------------------------------------------------------------------------ |
| 内容订阅协议   | 订阅方、内容提供方     | 平台收取标价对应的订阅款。订阅人取得到账确认后申请开通，平台签发阅读权限回执。 |
| 第三方代付协议 | 付款委托方、代付服务方 | 同一读者授权扣款并指示划款，支付机构签发代付凭证。                             |

## 故事演练

- `subscribe-and-open` 先登记出版平台、专栏和首章。章节入口沿用前两次建档返回的编号，形成 `/publishers/{publisherId}/columns/{columnId}/chapters`。独立的主题资源通过 HAL 关联到出版平台。
- `confirmation.transfer` 在代付协议内记录划款事实，同时在订阅协议内充当 `role.payment-proof`。到账确认引用原回执编号，核对账单、金额与支付时间，再开通合同指定的专栏。
- `unpaid-at-deadline` 中，平台开出相同金额的账单。付款窗口自发起起算 24 小时。第 25 小时尝试确认到账，Bruno 预期 HTTP 409 和 `PAYMENT_WINDOW_CLOSED`，故事在此结束。

在仓库根目录运行以下命令，可查看两份协议的权责、回放故事并核对已提交的 OpenAPI 与 Bruno 集合。

```sh
pnpm nx build cli
pnpm evidence check --workspace examples/column-subscription --scope 3cfa87d0-ea5c-5e09-8f99-f72ccd3f5bc6 --scope 85fe38d7-592d-58c1-b742-015d970fd273
pnpm evidence story --workspace examples/column-subscription --flow subscribe-and-open --no-ai
pnpm evidence export --workspace examples/column-subscription --verify
```

建模参考见 [8X Flow 案例图](https://github.com/behring/8x-flow-diagram)。
