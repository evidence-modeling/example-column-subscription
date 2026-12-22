# 业务调用说明

[研发任务](tasks.md) · [实现计划](plan.json) · [HTTP 验收计划](../../acceptance/evidence-acceptance.json)

<a id="cap-read-route-ledger-28c0dc90-fa64-5e31-9a0-1534c1db92ba6c7ab845d92afe75301ffccacfac25f331dde3561b9f0e751a95"></a>

## [读取资源集合](slices/cap-read-route-ledger-28c0dc90-fa64-5e31-9a0-1534c1db92ba6c7ab845d92afe75301ffccacfac25f331dde3561b9f0e751a95.json)

<a id="cap-read-route-ledger-28c0dc90-fa64-5e31-9a0-1534c1db92ba6c7ab845d92afe75301ffccacfac25f331dde3561b9f0e751a95--interaction-7651b6d0a0a0cd838aee35960e58384ad9bc3e2a77a86372c1e0a01b612a712d"></a>

### 读取资源集合

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account`
- **关联任务** [服务端](tasks.md#implementation-task-5233ad263fb01c6cbbea9cc1747e6bb1d7277a5765a9c6c22194378e490b6db4) · [前端对接](tasks.md#implementation-task-05f2fc1e0e90ef5af4a13e8c6b9344bab681422ab55beffa968655a4fe8ac6ea) · [HTTP 验收](tasks.md#implementation-task-40ea96060157f51ad374d1a684d2a2f0662a05e374211f0be6a085905810200c)
- **成功结果** `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.started_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.expired_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.bill_id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.deduct_minor`

<a id="cap-read-route-ledger-28c0dc90-fa64-5e31-9a0-1534c1db92ba6c7ab845d92afe75301ffccacfac25f331dde3561b9f0e751a95--interaction-7651b6d0a0a0cd838aee35960e58384ad9bc3e2a77a86372c1e0a01b612a712d--4b19517c12fdc6b885f8f9a5f5aa732e477484fe2ed463759b27ba72f1961ced"></a>

#### `read.context-prepaid-account-7a9541634335#get-1`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `ledgerRequestPrepaidDeduction` · `GET /prepaid-accounts/{contractId}/prepaid-deductions`
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`

<a id="cap-read-route-ledger-28c0dc90-fa64-5e31-9a0-1534c1db92ba6c7ab845d92afe75301ffccacfac25f331dde3561b9f0e751a95--interaction-f5defc6151caa3d416dc39be3ddb328a9d62c32cfa1c4e782704554e1f443f9c"></a>

### 读取资源集合

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account`
- **关联任务** [服务端](tasks.md#implementation-task-5233ad263fb01c6cbbea9cc1747e6bb1d7277a5765a9c6c22194378e490b6db4) · [前端对接](tasks.md#implementation-task-05f2fc1e0e90ef5af4a13e8c6b9344bab681422ab55beffa968655a4fe8ac6ea) · [HTTP 验收](tasks.md#implementation-task-40ea96060157f51ad374d1a684d2a2f0662a05e374211f0be6a085905810200c)
- **成功结果** `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.started_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.expired_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.bill_id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.deduct_minor`

<a id="cap-read-route-ledger-28c0dc90-fa64-5e31-9a0-1534c1db92ba6c7ab845d92afe75301ffccacfac25f331dde3561b9f0e751a95--interaction-f5defc6151caa3d416dc39be3ddb328a9d62c32cfa1c4e782704554e1f443f9c--005271ed15be27b22d46ff02f05ea935a2fc0547facf8ca0c4b59b2f56836894"></a>

#### `read.context-prepaid-account-7a9541634335#get-2`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `ledgerRequestPrepaidDeduction` · `GET /prepaid-accounts/{contractId}/prepaid-deductions`
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`

<a id="cap-read-route-ledger-55c6a003-2eeb-5e1d-a30-e5e9e2ab18916cec7f4f89f1d3f674cd4b5fe3549c85ff87e7e1237338224834"></a>

## [读取资源集合](slices/cap-read-route-ledger-55c6a003-2eeb-5e1d-a30-e5e9e2ab18916cec7f4f89f1d3f674cd4b5fe3549c85ff87e7e1237338224834.json)

<a id="cap-read-route-ledger-55c6a003-2eeb-5e1d-a30-e5e9e2ab18916cec7f4f89f1d3f674cd4b5fe3549c85ff87e7e1237338224834--interaction-21da36ed4ebc9d763144d1b0447d7c778ac9736d3200b597efeeafa4f8b11477"></a>

### 读取资源集合

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#weekly-review-req` · `editor-goal-and-weekly-review#agree-performance`
- **关联任务** [服务端](tasks.md#implementation-task-c8825eecf3ca2ee209d13f0a9437ce4a25bc4730e29c292c83d6744ad25df943) · [前端对接](tasks.md#implementation-task-df8da62ac39e0a13d676006c204087d6ca2dce5e4e4359c3beaf1516e75c001b) · [HTTP 验收](tasks.md#implementation-task-a23fb6320c278c5728b6b08e971d27b5010783ff84f1dd1cddabae2905d12e5b)
- **成功结果** `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.id` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.started_at` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.expired_at` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.week_label`

<a id="cap-read-route-ledger-55c6a003-2eeb-5e1d-a30-e5e9e2ab18916cec7f4f89f1d3f674cd4b5fe3549c85ff87e7e1237338224834--interaction-21da36ed4ebc9d763144d1b0447d7c778ac9736d3200b597efeeafa4f8b11477--766599ff421bd618cd4dbfe26a3a4647497f0b2cada30be330e7ffb797f2d59b"></a>

#### `read.context-editor-performance-8f69828a9eba#get-4`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `ledgerRequestWeeklyReview` · `GET /editor-performances/{contractId}/weekly-reviews`
- **场景前置** `editor-goal-and-weekly-review#weekly-review-req` · `editor-goal-and-weekly-review#agree-performance`
- **资源绑定** `contractId` 来自 `editor-goal-and-weekly-review_capture_16_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.weekly-review-evidence-backed`

<a id="cap-read-route-ledger-55c6a003-2eeb-5e1d-a30-e5e9e2ab18916cec7f4f89f1d3f674cd4b5fe3549c85ff87e7e1237338224834--interaction-f16b2926c16e1da54ec8237b22b6d1db31b6876e34b5d350400bf6812010f7f5"></a>

### 读取资源集合

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#weekly-review-req` · `editor-goal-and-weekly-review#agree-performance`
- **关联任务** [服务端](tasks.md#implementation-task-c8825eecf3ca2ee209d13f0a9437ce4a25bc4730e29c292c83d6744ad25df943) · [前端对接](tasks.md#implementation-task-df8da62ac39e0a13d676006c204087d6ca2dce5e4e4359c3beaf1516e75c001b) · [HTTP 验收](tasks.md#implementation-task-a23fb6320c278c5728b6b08e971d27b5010783ff84f1dd1cddabae2905d12e5b)
- **成功结果** `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.id` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.started_at` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.expired_at` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.week_label`

<a id="cap-read-route-ledger-55c6a003-2eeb-5e1d-a30-e5e9e2ab18916cec7f4f89f1d3f674cd4b5fe3549c85ff87e7e1237338224834--interaction-f16b2926c16e1da54ec8237b22b6d1db31b6876e34b5d350400bf6812010f7f5--cdc68072780e557f5d5e8709855095f101370cb1e9baa0d976a0b14b5fd4e90d"></a>

#### `read.context-editor-performance-8f69828a9eba#get-3`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `ledgerRequestWeeklyReview` · `GET /editor-performances/{contractId}/weekly-reviews`
- **场景前置** `editor-goal-and-weekly-review#weekly-review-req` · `editor-goal-and-weekly-review#agree-performance`
- **资源绑定** `contractId` 来自 `editor-goal-and-weekly-review_capture_16_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.weekly-review-evidence-backed`

<a id="cap-read-route-ledger-8e037162-f67a-523a-bef-261f6691c64ef53b0b9636dcdde32fd4c5ec5d192578dc950198077c8bf6491b"></a>

## [读取资源集合](slices/cap-read-route-ledger-8e037162-f67a-523a-bef-261f6691c64ef53b0b9636dcdde32fd4c5ec5d192578dc950198077c8bf6491b.json)

<a id="cap-read-route-ledger-8e037162-f67a-523a-bef-261f6691c64ef53b0b9636dcdde32fd4c5ec5d192578dc950198077c8bf6491b--interaction-9cccb7a28473f557ced146e9a63cc9c4a4a3e82617ec53e004cbc03caa004284"></a>

### 读取资源集合

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `editorial-manuscript-delivery#deliver-ch1-req` · `editorial-manuscript-delivery#sign-author`
- **关联任务** [服务端](tasks.md#implementation-task-600bc02948f0e0db276eb745765db16576baac0b727123b907882d6a575f5d09) · [前端对接](tasks.md#implementation-task-36bc840dc2f875d6217a9ccf118dabbbd8f1de0ece07e047bec2cf9fc330961a) · [HTTP 验收](tasks.md#implementation-task-d278e62cc34723ea815e1c2c76d666dcdc481a6053c662e114d1736860141d45)
- **成功结果** `8e037162-f67a-523a-bef6-583816db1dea` · `8e037162-f67a-523a-bef6-583816db1dea.id` · `8e037162-f67a-523a-bef6-583816db1dea.started_at` · `8e037162-f67a-523a-bef6-583816db1dea.expired_at` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_id` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_index`

<a id="cap-read-route-ledger-8e037162-f67a-523a-bef-261f6691c64ef53b0b9636dcdde32fd4c5ec5d192578dc950198077c8bf6491b--interaction-9cccb7a28473f557ced146e9a63cc9c4a4a3e82617ec53e004cbc03caa004284--3ddd105e5d7010d14dc28df8b6ddff78838a7b9c321fc278ba8c12c5a343ddc9"></a>

#### `read.context-author-creation-4b3b04265360#get-2`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `ledgerRequestManuscriptDelivery` · `GET /author-creations/{contractId}/manuscript-deliveries`
- **场景前置** `editorial-manuscript-delivery#deliver-ch1-req` · `editorial-manuscript-delivery#sign-author`
- **资源绑定** `contractId` 来自 `editorial-manuscript-delivery_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`

<a id="cap-read-route-ledger-8e037162-f67a-523a-bef-261f6691c64ef53b0b9636dcdde32fd4c5ec5d192578dc950198077c8bf6491b--interaction-a2bc979ae4fdaa104b5357fe1e8b5b75e0b18d862483847b8d74913933eb11fc"></a>

### 读取资源集合

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `editorial-manuscript-delivery#deliver-ch1-req` · `editorial-manuscript-delivery#sign-author`
- **关联任务** [服务端](tasks.md#implementation-task-600bc02948f0e0db276eb745765db16576baac0b727123b907882d6a575f5d09) · [前端对接](tasks.md#implementation-task-36bc840dc2f875d6217a9ccf118dabbbd8f1de0ece07e047bec2cf9fc330961a) · [HTTP 验收](tasks.md#implementation-task-d278e62cc34723ea815e1c2c76d666dcdc481a6053c662e114d1736860141d45)
- **成功结果** `8e037162-f67a-523a-bef6-583816db1dea` · `8e037162-f67a-523a-bef6-583816db1dea.id` · `8e037162-f67a-523a-bef6-583816db1dea.started_at` · `8e037162-f67a-523a-bef6-583816db1dea.expired_at` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_id` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_index`

<a id="cap-read-route-ledger-8e037162-f67a-523a-bef-261f6691c64ef53b0b9636dcdde32fd4c5ec5d192578dc950198077c8bf6491b--interaction-a2bc979ae4fdaa104b5357fe1e8b5b75e0b18d862483847b8d74913933eb11fc--1d97a9dd7d63c90fb3cacac4be0f2c48f1693d1644d83d6129fc8bf81826eedb"></a>

#### `read.context-author-creation-4b3b04265360#get-1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `ledgerRequestManuscriptDelivery` · `GET /author-creations/{contractId}/manuscript-deliveries`
- **场景前置** `editorial-manuscript-delivery#deliver-ch1-req` · `editorial-manuscript-delivery#sign-author`
- **资源绑定** `contractId` 来自 `editorial-manuscript-delivery_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`

<a id="cap-read-route-ledger-a83ba6bc-3131-57dd-af7-1c24c593df03e29e727be950d3ace2d016599d57c6b4f32ce0ee041766355b82"></a>

## [读取资源集合](slices/cap-read-route-ledger-a83ba6bc-3131-57dd-af7-1c24c593df03e29e727be950d3ace2d016599d57c6b4f32ce0ee041766355b82.json)

<a id="cap-read-route-ledger-a83ba6bc-3131-57dd-af7-1c24c593df03e29e727be950d3ace2d016599d57c6b4f32ce0ee041766355b82--interaction-96cd4ccd9cb4609a9c544a18c1fc533d04c0720422e2b1fc6aa43f066d14c33a"></a>

### 读取资源集合

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#sign-author`
- **关联任务** [服务端](tasks.md#implementation-task-cecedda0e2d7a6c78500dfafb0a100385434570fbb8b8c9fde1f7252fbfbd30f) · [前端对接](tasks.md#implementation-task-1324daeb672416e65eb3ea92f9f5c243b7bc30503d144d5cfcf46ab8a22ff998) · [HTTP 验收](tasks.md#implementation-task-6521fe7923df0986d715e550d5a7c9576f631a1db20a99b9ccb46925782823bf)
- **成功结果** `a83ba6bc-3131-57dd-af71-9413845ad3dd` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.id` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.started_at` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.expired_at` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.period_start` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.period_end` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.gross_subscription_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.gross_royalty_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.advance_offset_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.net_payout_minor`

<a id="cap-read-route-ledger-a83ba6bc-3131-57dd-af7-1c24c593df03e29e727be950d3ace2d016599d57c6b4f32ce0ee041766355b82--interaction-96cd4ccd9cb4609a9c544a18c1fc533d04c0720422e2b1fc6aa43f066d14c33a--550a98827d5f789297815010cca89955c9c10b7c603b46018fe96e9308f4640a"></a>

#### `read.context-author-creation-0ad5b1432534#get-2`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `ledgerRequestRoyaltySettlement` · `GET /author-creations/{contractId}/royalty-settlements`
- **场景前置** `author-contract-onboarding#sign-author`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_40_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.royalty-settlement-completed`

<a id="cap-read-route-ledger-a83ba6bc-3131-57dd-af7-1c24c593df03e29e727be950d3ace2d016599d57c6b4f32ce0ee041766355b82--interaction-e54637ba0a40046e699cc0f369a1c7ae1905bc7166cec69f1f46a668f7510c6a"></a>

### 读取资源集合

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#sign-author`
- **关联任务** [服务端](tasks.md#implementation-task-cecedda0e2d7a6c78500dfafb0a100385434570fbb8b8c9fde1f7252fbfbd30f) · [前端对接](tasks.md#implementation-task-1324daeb672416e65eb3ea92f9f5c243b7bc30503d144d5cfcf46ab8a22ff998) · [HTTP 验收](tasks.md#implementation-task-6521fe7923df0986d715e550d5a7c9576f631a1db20a99b9ccb46925782823bf)
- **成功结果** `a83ba6bc-3131-57dd-af71-9413845ad3dd` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.id` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.started_at` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.expired_at` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.period_start` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.period_end` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.gross_subscription_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.gross_royalty_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.advance_offset_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.net_payout_minor`

<a id="cap-read-route-ledger-a83ba6bc-3131-57dd-af7-1c24c593df03e29e727be950d3ace2d016599d57c6b4f32ce0ee041766355b82--interaction-e54637ba0a40046e699cc0f369a1c7ae1905bc7166cec69f1f46a668f7510c6a--7545a711d661c36cf2a80def025d9b1c71b360352b65d65807fd72a2ca390857"></a>

#### `read.context-author-creation-0ad5b1432534#get-1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `ledgerRequestRoyaltySettlement` · `GET /author-creations/{contractId}/royalty-settlements`
- **场景前置** `author-contract-onboarding#sign-author`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_40_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.royalty-settlement-completed`

<a id="cap-read-route-ledger-f7a25ae1-f192-5c1d-896-569820ac5ece7aa22a69af6db783db9af18474985f3b4c5a848254da42f7407f"></a>

## [读取资源集合](slices/cap-read-route-ledger-f7a25ae1-f192-5c1d-896-569820ac5ece7aa22a69af6db783db9af18474985f3b4c5a848254da42f7407f.json)

<a id="cap-read-route-ledger-f7a25ae1-f192-5c1d-896-569820ac5ece7aa22a69af6db783db9af18474985f3b4c5a848254da42f7407f--interaction-02879a82d815be0e30e4d726044b7e60111160c96adc922610fd2aeab70b1ea8"></a>

### 读取资源集合

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#goal-1` · `editor-goal-and-weekly-review#agree-performance`
- **关联任务** [服务端](tasks.md#implementation-task-71dbeed79dbfc0b669aa9f198ab5cb7784c80b7d78bb02a882db72ca43bae7ab) · [前端对接](tasks.md#implementation-task-fff12a6c53cdbc1e36c935e19734a7a240c311df2872a5ec21ba5d127615d34b) · [HTTP 验收](tasks.md#implementation-task-178ceec926d4146979c779632fe3bcdcc786a0e920ae7de620b03cbdb20aa058)
- **成功结果** `f7a25ae1-f192-5c1d-8968-8a2cde8b8131` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.id` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.started_at` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.expired_at` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.column_id` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.target_launched_chapters`

<a id="cap-read-route-ledger-f7a25ae1-f192-5c1d-896-569820ac5ece7aa22a69af6db783db9af18474985f3b4c5a848254da42f7407f--interaction-02879a82d815be0e30e4d726044b7e60111160c96adc922610fd2aeab70b1ea8--732ef68313620107125a4d919c6e0b7c356cd7f154e66724a0dbba0e388c252d"></a>

#### `read.context-editor-performance-8f69828a9eba#get-1`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `ledgerRequestEditorialGoal` · `GET /editor-performances/{contractId}/editorial-goals`
- **场景前置** `editor-goal-and-weekly-review#goal-1` · `editor-goal-and-weekly-review#agree-performance`
- **资源绑定** `contractId` 来自 `editor-goal-and-weekly-review_capture_16_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.editorial-goal-approved`

<a id="cap-read-route-ledger-f7a25ae1-f192-5c1d-896-569820ac5ece7aa22a69af6db783db9af18474985f3b4c5a848254da42f7407f--interaction-d0b0c5ff62cb524e24bdc912a0bdc522d945a779afb45a8baee52c41485b16dc"></a>

### 读取资源集合

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#goal-1` · `editor-goal-and-weekly-review#agree-performance`
- **关联任务** [服务端](tasks.md#implementation-task-71dbeed79dbfc0b669aa9f198ab5cb7784c80b7d78bb02a882db72ca43bae7ab) · [前端对接](tasks.md#implementation-task-fff12a6c53cdbc1e36c935e19734a7a240c311df2872a5ec21ba5d127615d34b) · [HTTP 验收](tasks.md#implementation-task-178ceec926d4146979c779632fe3bcdcc786a0e920ae7de620b03cbdb20aa058)
- **成功结果** `f7a25ae1-f192-5c1d-8968-8a2cde8b8131` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.id` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.started_at` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.expired_at` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.column_id` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.target_launched_chapters`

<a id="cap-read-route-ledger-f7a25ae1-f192-5c1d-896-569820ac5ece7aa22a69af6db783db9af18474985f3b4c5a848254da42f7407f--interaction-d0b0c5ff62cb524e24bdc912a0bdc522d945a779afb45a8baee52c41485b16dc--7991d38f6f6181977e083b82c7e88e144f5e77a97fccaf2d75c37909bead8689"></a>

#### `read.context-editor-performance-8f69828a9eba#get-2`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `ledgerRequestEditorialGoal` · `GET /editor-performances/{contractId}/editorial-goals`
- **场景前置** `editor-goal-and-weekly-review#goal-1` · `editor-goal-and-weekly-review#agree-performance`
- **资源绑定** `contractId` 来自 `editor-goal-and-weekly-review_capture_16_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.editorial-goal-approved`

<a id="cap-read-route-list-33aba223-16cb-5551-95e3--47a8219beaa250bd3ecb02324da64295951d9510e0164a5ace878a6c4e888b0a"></a>

## [代付委托书列表](slices/cap-read-route-list-33aba223-16cb-5551-95e3--47a8219beaa250bd3ecb02324da64295951d9510e0164a5ace878a6c4e888b0a.json)

<a id="cap-read-route-list-33aba223-16cb-5551-95e3--47a8219beaa250bd3ecb02324da64295951d9510e0164a5ace878a6c4e888b0a--interaction-cc05838f9a6265fca341cc44d1fb0c919a41dba3f1f888c623219610157d7655"></a>

### 代付委托书列表

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **关联任务** [服务端](tasks.md#implementation-task-0dd811217888785620326529c548e9f825b7cd23a2044706d1167547c750ad77) · [前端对接](tasks.md#implementation-task-2026b3713a226111e3de87048a2a24b01b2ad0bd3cdd1a29e32c2bdfbc3f431b) · [HTTP 验收](tasks.md#implementation-task-0bab3fefeb8856979b078103377bbeffb86a48fb1d410102e64f856aa86dddb9)
- **成功结果** `33aba223-16cb-5551-95e3-9a7657fe9036` · `33aba223-16cb-5551-95e3-9a7657fe9036.id` · `33aba223-16cb-5551-95e3-9a7657fe9036.signed_at` · `33aba223-16cb-5551-95e3-9a7657fe9036.bill_id` · `33aba223-16cb-5551-95e3-9a7657fe9036.amount_minor`

<a id="cap-read-route-list-33aba223-16cb-5551-95e3--47a8219beaa250bd3ecb02324da64295951d9510e0164a5ace878a6c4e888b0a--interaction-cc05838f9a6265fca341cc44d1fb0c919a41dba3f1f888c623219610157d7655--ffef96245097dfe3882ef7aaa46f5a4fda276eb00a93260a4d02f891d121c354"></a>

#### `read.context-third-party-payment-193227ea7f82#get-2`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `listContractPaymentMandate` · `GET /payment-mandates`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-33aba223-16cb-5551-95e3--47a8219beaa250bd3ecb02324da64295951d9510e0164a5ace878a6c4e888b0a--interaction-fea8990c13890c820df2cc6bf8f08cbdf3cebd1e7ac397098d424a3cb5caebc5"></a>

### 代付委托书列表

- **角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **关联任务** [服务端](tasks.md#implementation-task-0dd811217888785620326529c548e9f825b7cd23a2044706d1167547c750ad77) · [前端对接](tasks.md#implementation-task-2026b3713a226111e3de87048a2a24b01b2ad0bd3cdd1a29e32c2bdfbc3f431b) · [HTTP 验收](tasks.md#implementation-task-0bab3fefeb8856979b078103377bbeffb86a48fb1d410102e64f856aa86dddb9)
- **成功结果** `33aba223-16cb-5551-95e3-9a7657fe9036` · `33aba223-16cb-5551-95e3-9a7657fe9036.id` · `33aba223-16cb-5551-95e3-9a7657fe9036.signed_at` · `33aba223-16cb-5551-95e3-9a7657fe9036.bill_id` · `33aba223-16cb-5551-95e3-9a7657fe9036.amount_minor`

<a id="cap-read-route-list-33aba223-16cb-5551-95e3--47a8219beaa250bd3ecb02324da64295951d9510e0164a5ace878a6c4e888b0a--interaction-fea8990c13890c820df2cc6bf8f08cbdf3cebd1e7ac397098d424a3cb5caebc5--7fb98809418d63a6be251e68548eee663df22bcefd3b7bfcd8f7261e9604a1b1"></a>

#### `read.context-third-party-payment-193227ea7f82#get-1`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `listContractPaymentMandate` · `GET /payment-mandates`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-5f5bb769-3754-5080-938a--01cc71171c576d18045066ea68073d234e6d4cd82d60a5b0c7be4cea6313563d"></a>

## [专栏选题意向列表](slices/cap-read-route-list-5f5bb769-3754-5080-938a--01cc71171c576d18045066ea68073d234e6d4cd82d60a5b0c7be4cea6313563d.json)

<a id="cap-read-route-list-5f5bb769-3754-5080-938a--01cc71171c576d18045066ea68073d234e6d4cd82d60a5b0c7be4cea6313563d--interaction-b1d36ec1cdbf0f4056616079d1bfda158139944bb98476e0813c65668e3b7ee4"></a>

### 专栏选题意向列表

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-proposal-channel#topic-proposal`
- **关联任务** [服务端](tasks.md#implementation-task-33a45610496bead05ac818795dbb5293a55975ef76ce4f2c05980434a9a47c6a) · [前端对接](tasks.md#implementation-task-654c0a02d36b725193c959bf662f3adab2c04e4396ab6b2c1ae38381fca3e4b7) · [HTTP 验收](tasks.md#implementation-task-798142d88fc014bd0c44d8a7127b4cf3946a7b35030fe002326e876cfdee4254)
- **成功结果** `5f5bb769-3754-5080-938a-96f71b415ada` · `5f5bb769-3754-5080-938a-96f71b415ada.id` · `5f5bb769-3754-5080-938a-96f71b415ada.started_at` · `5f5bb769-3754-5080-938a-96f71b415ada.expired_at` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_title` · `5f5bb769-3754-5080-938a-96f71b415ada.target_chapters` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_id`

<a id="cap-read-route-list-5f5bb769-3754-5080-938a--01cc71171c576d18045066ea68073d234e6d4cd82d60a5b0c7be4cea6313563d--interaction-b1d36ec1cdbf0f4056616079d1bfda158139944bb98476e0813c65668e3b7ee4--6515dfec6ba3f115c60fd53f7fc6a96e4c8b63d3b85be9a268012b5d52109abc"></a>

#### `read.context-column-proposal-b6a2538a47b4#get-4`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `listRfpTopicProposal` · `GET /topic-proposals`
- **场景前置** `author-proposal-channel#topic-proposal`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-5f5bb769-3754-5080-938a--01cc71171c576d18045066ea68073d234e6d4cd82d60a5b0c7be4cea6313563d--interaction-d035d3416c2bdebae3fb1e0b1ecfbbfe3ab5c1be3f7b22e50cd012573bd7d546"></a>

### 专栏选题意向列表

- **角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **业务前置** `author-proposal-channel#topic-proposal`
- **关联任务** [服务端](tasks.md#implementation-task-33a45610496bead05ac818795dbb5293a55975ef76ce4f2c05980434a9a47c6a) · [前端对接](tasks.md#implementation-task-654c0a02d36b725193c959bf662f3adab2c04e4396ab6b2c1ae38381fca3e4b7) · [HTTP 验收](tasks.md#implementation-task-798142d88fc014bd0c44d8a7127b4cf3946a7b35030fe002326e876cfdee4254)
- **成功结果** `5f5bb769-3754-5080-938a-96f71b415ada` · `5f5bb769-3754-5080-938a-96f71b415ada.id` · `5f5bb769-3754-5080-938a-96f71b415ada.started_at` · `5f5bb769-3754-5080-938a-96f71b415ada.expired_at` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_title` · `5f5bb769-3754-5080-938a-96f71b415ada.target_chapters` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_id`

<a id="cap-read-route-list-5f5bb769-3754-5080-938a--01cc71171c576d18045066ea68073d234e6d4cd82d60a5b0c7be4cea6313563d--interaction-d035d3416c2bdebae3fb1e0b1ecfbbfe3ab5c1be3f7b22e50cd012573bd7d546--2964ee2514b73559f0ea5591d1a49666ce957d2e08eb7c638d0d5da9b5dd2972"></a>

#### `read.context-column-proposal-b6a2538a47b4#get-3`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `listRfpTopicProposal` · `GET /topic-proposals`
- **场景前置** `author-proposal-channel#topic-proposal`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-6984198f-a156-5ee1-ac26--2294bac9267d42a8ce52ee4971320408f7cecf04a7e4b6111451a358339412c8"></a>

## [预付费账户协议书列表](slices/cap-read-route-list-6984198f-a156-5ee1-ac26--2294bac9267d42a8ce52ee4971320408f7cecf04a7e4b6111451a358339412c8.json)

<a id="cap-read-route-list-6984198f-a156-5ee1-ac26--2294bac9267d42a8ce52ee4971320408f7cecf04a7e4b6111451a358339412c8--interaction-512730f0193b90e28108af78dc56582103fc5cddd9cd5d26563a4442dd8c5c22"></a>

### 预付费账户协议书列表

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `fund-prepaid-account#open-account`
- **关联任务** [服务端](tasks.md#implementation-task-700c7638e7ab8d6a8c5aeb56e025dd3534df732cd20e5d52b5f510623ba52dd4) · [前端对接](tasks.md#implementation-task-039526ffefb9041322ea4098d4cdc756a75508289e0018b12d7676d94ccec409) · [HTTP 验收](tasks.md#implementation-task-fdcf93dced4533f7751da9e374685692f4384a07916bf525ed2cc1ccf8ea26b8)
- **成功结果** `6984198f-a156-5ee1-ac26-b777257264b9` · `6984198f-a156-5ee1-ac26-b777257264b9.id` · `6984198f-a156-5ee1-ac26-b777257264b9.signed_at` · `6984198f-a156-5ee1-ac26-b777257264b9.balance_minor`

<a id="cap-read-route-list-6984198f-a156-5ee1-ac26--2294bac9267d42a8ce52ee4971320408f7cecf04a7e4b6111451a358339412c8--interaction-512730f0193b90e28108af78dc56582103fc5cddd9cd5d26563a4442dd8c5c22--24bb4397475937465d32a0537d81cdfd3148ef8c431d420c38eb05eceafa7f80"></a>

#### `read.context-prepaid-account-8c94e6206e4b#get-1`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `listContractPrepaidAccount` · `GET /prepaid-accounts`
- **场景前置** `fund-prepaid-account#open-account`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-6984198f-a156-5ee1-ac26--2294bac9267d42a8ce52ee4971320408f7cecf04a7e4b6111451a358339412c8--interaction-f1d1bf32bdef2243de7aae913a695dcb4fc600ece1e50dc97d21935f0540edce"></a>

### 预付费账户协议书列表

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `fund-prepaid-account#open-account`
- **关联任务** [服务端](tasks.md#implementation-task-700c7638e7ab8d6a8c5aeb56e025dd3534df732cd20e5d52b5f510623ba52dd4) · [前端对接](tasks.md#implementation-task-039526ffefb9041322ea4098d4cdc756a75508289e0018b12d7676d94ccec409) · [HTTP 验收](tasks.md#implementation-task-fdcf93dced4533f7751da9e374685692f4384a07916bf525ed2cc1ccf8ea26b8)
- **成功结果** `6984198f-a156-5ee1-ac26-b777257264b9` · `6984198f-a156-5ee1-ac26-b777257264b9.id` · `6984198f-a156-5ee1-ac26-b777257264b9.signed_at` · `6984198f-a156-5ee1-ac26-b777257264b9.balance_minor`

<a id="cap-read-route-list-6984198f-a156-5ee1-ac26--2294bac9267d42a8ce52ee4971320408f7cecf04a7e4b6111451a358339412c8--interaction-f1d1bf32bdef2243de7aae913a695dcb4fc600ece1e50dc97d21935f0540edce--cc43dac89b2eddc021bd8f916da56dc6a5c8f8245e4dcbd859cf42f4b1ecdae8"></a>

#### `read.context-prepaid-account-8c94e6206e4b#get-2`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `listContractPrepaidAccount` · `GET /prepaid-accounts`
- **场景前置** `fund-prepaid-account#open-account`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-7a179103-bcba-540b-ac33--ac2f2ebd1c239398de84f43f4cb218fac3b06356cf6ca6be5ecc050f70201c93"></a>

## [专栏立项评审凭证列表](slices/cap-read-route-list-7a179103-bcba-540b-ac33--ac2f2ebd1c239398de84f43f4cb218fac3b06356cf6ca6be5ecc050f70201c93.json)

<a id="cap-read-route-list-7a179103-bcba-540b-ac33--ac2f2ebd1c239398de84f43f4cb218fac3b06356cf6ca6be5ecc050f70201c93--interaction-ec8bd22125df94932f49bd4b54af6bcd959c1801306f5da125d09b9dcb2ba3e4"></a>

### 专栏立项评审凭证列表

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **关联任务** [服务端](tasks.md#implementation-task-51aa4e311a8aecd90296c96815156188a0f2407572ee9e7d4f0bedfd92c9d629) · [前端对接](tasks.md#implementation-task-f971cd8acc4cde5c99b016dea0c6c39370a6d72df8e43f5e918f13401be39594) · [HTTP 验收](tasks.md#implementation-task-74ddf58f18c94c49b76fc416e0e108e88eaca50d8eb19feabeea02a5f338230b)
- **成功结果** `7a179103-bcba-540b-ac33-c98d53973c2b` · `7a179103-bcba-540b-ac33-c98d53973c2b.id` · `7a179103-bcba-540b-ac33-c98d53973c2b.created_at` · `7a179103-bcba-540b-ac33-c98d53973c2b.approved_chapters` · `7a179103-bcba-540b-ac33-c98d53973c2b.approved_price_minor`

<a id="cap-read-route-list-7a179103-bcba-540b-ac33--ac2f2ebd1c239398de84f43f4cb218fac3b06356cf6ca6be5ecc050f70201c93--interaction-ec8bd22125df94932f49bd4b54af6bcd959c1801306f5da125d09b9dcb2ba3e4--644a8a15bf0c6ccda821e787f21175c52aaa7b2ae8e52fc2f18f7d7420238ed4"></a>

#### `read.column-reviews#get-2`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `listEvidenceEditorialApproval` · `GET /editorial-approvals`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-7a179103-bcba-540b-ac33--ac2f2ebd1c239398de84f43f4cb218fac3b06356cf6ca6be5ecc050f70201c93--interaction-fe527de9c790ac0f9e42ddfdded59f572eecba832af7638a791c4c714df8a820"></a>

### 专栏立项评审凭证列表

- **角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **关联任务** [服务端](tasks.md#implementation-task-51aa4e311a8aecd90296c96815156188a0f2407572ee9e7d4f0bedfd92c9d629) · [前端对接](tasks.md#implementation-task-f971cd8acc4cde5c99b016dea0c6c39370a6d72df8e43f5e918f13401be39594) · [HTTP 验收](tasks.md#implementation-task-74ddf58f18c94c49b76fc416e0e108e88eaca50d8eb19feabeea02a5f338230b)
- **成功结果** `7a179103-bcba-540b-ac33-c98d53973c2b` · `7a179103-bcba-540b-ac33-c98d53973c2b.id` · `7a179103-bcba-540b-ac33-c98d53973c2b.created_at` · `7a179103-bcba-540b-ac33-c98d53973c2b.approved_chapters` · `7a179103-bcba-540b-ac33-c98d53973c2b.approved_price_minor`

<a id="cap-read-route-list-7a179103-bcba-540b-ac33--ac2f2ebd1c239398de84f43f4cb218fac3b06356cf6ca6be5ecc050f70201c93--interaction-fe527de9c790ac0f9e42ddfdded59f572eecba832af7638a791c4c714df8a820--86bd504ab655afb06cd8599af60a2a5b8ef1c525a97a7c1ff81e812f5b008072"></a>

#### `read.column-reviews#get-1`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `listEvidenceEditorialApproval` · `GET /editorial-approvals`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-84ada3a1-7c62-58ac-b6a7--8608b178804cbdb007d5a17310d82a654c4e57b0fb533f55c04ca14af2164a50"></a>

## [专栏订阅合同列表](slices/cap-read-route-list-84ada3a1-7c62-58ac-b6a7--8608b178804cbdb007d5a17310d82a654c4e57b0fb533f55c04ca14af2164a50.json)

<a id="cap-read-route-list-84ada3a1-7c62-58ac-b6a7--8608b178804cbdb007d5a17310d82a654c4e57b0fb533f55c04ca14af2164a50--interaction-0780ffb49ff105650847e17ab64bd1d0bcf7b8b731c83e7f4414ef52ad0791df"></a>

### 专栏订阅合同列表

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **关联任务** [服务端](tasks.md#implementation-task-73e810b2616e15ef88234dc3848c43b3a26b5137ab6afd1680a8b7dab4854307) · [前端对接](tasks.md#implementation-task-b53221808130cc8d442b79bd6d03f02aa32e48e0761b61b044aa9b5219888513) · [HTTP 验收](tasks.md#implementation-task-1c7adbe93541428b35ddcf448df1a10d7649ec651436bea1d97e2962522a147a)
- **成功结果** `84ada3a1-7c62-58ac-b6a7-ac699c065298` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.signed_at` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.column_id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.price_minor`

<a id="cap-read-route-list-84ada3a1-7c62-58ac-b6a7--8608b178804cbdb007d5a17310d82a654c4e57b0fb533f55c04ca14af2164a50--interaction-0780ffb49ff105650847e17ab64bd1d0bcf7b8b731c83e7f4414ef52ad0791df--1f268335202c75f37618635ecb434fa1982a503ae5fca6da85708dad9190a125"></a>

#### `read.context-content-subscription-7a9541634335#get-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `listContractSubscription` · `GET /subscriptions`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-84ada3a1-7c62-58ac-b6a7--8608b178804cbdb007d5a17310d82a654c4e57b0fb533f55c04ca14af2164a50--interaction-7e981a6ce2ea0c1db5782888e164df85b65ca811dab1afc908bde65d3d3b4876"></a>

### 专栏订阅合同列表

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **关联任务** [服务端](tasks.md#implementation-task-73e810b2616e15ef88234dc3848c43b3a26b5137ab6afd1680a8b7dab4854307) · [前端对接](tasks.md#implementation-task-b53221808130cc8d442b79bd6d03f02aa32e48e0761b61b044aa9b5219888513) · [HTTP 验收](tasks.md#implementation-task-1c7adbe93541428b35ddcf448df1a10d7649ec651436bea1d97e2962522a147a)
- **成功结果** `84ada3a1-7c62-58ac-b6a7-ac699c065298` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.signed_at` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.column_id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.price_minor`

<a id="cap-read-route-list-84ada3a1-7c62-58ac-b6a7--8608b178804cbdb007d5a17310d82a654c4e57b0fb533f55c04ca14af2164a50--interaction-7e981a6ce2ea0c1db5782888e164df85b65ca811dab1afc908bde65d3d3b4876--8f26432198e9c1868708f056d262cf10314b717309cb64cd750c5fd67b2e13c0"></a>

#### `read.context-content-subscription-7a9541634335#get-2`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `listContractSubscription` · `GET /subscriptions`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-8bbf686c-30b4-5af4-af87--15cfa9ffb0f42fa2c28f8526119cfdb7972deec495f7c2eacc5c1c2f56ea7189"></a>

## [读取资源集合](slices/cap-read-route-list-8bbf686c-30b4-5af4-af87--15cfa9ffb0f42fa2c28f8526119cfdb7972deec495f7c2eacc5c1c2f56ea7189.json)

<a id="cap-read-route-list-8bbf686c-30b4-5af4-af87--15cfa9ffb0f42fa2c28f8526119cfdb7972deec495f7c2eacc5c1c2f56ea7189--interaction-7759c7d10714739ae1542dfad9d1a130ab7f4a89fc13ff96a4a87154f47447e1"></a>

### 读取资源集合

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-proposal-channel#sample-draft` · `author-proposal-channel#topic-proposal`
- **关联任务** [服务端](tasks.md#implementation-task-46c9e4f9fc705893240005eb8f417f0433f7774d323b172b6f71530803a85f66) · [前端对接](tasks.md#implementation-task-fcfe3c168e8590e8bd62b8b9c77560e00bc2674701be806aecc65b0e6aeb0eb2) · [HTTP 验收](tasks.md#implementation-task-ba8c511d3141b7706f2dd8cb74d836f560425d830477a6269f28d84eeee07c64)
- **成功结果** `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.id` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.started_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.expired_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.outline_version` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.sample_chapter_count`

<a id="cap-read-route-list-8bbf686c-30b4-5af4-af87--15cfa9ffb0f42fa2c28f8526119cfdb7972deec495f7c2eacc5c1c2f56ea7189--interaction-7759c7d10714739ae1542dfad9d1a130ab7f4a89fc13ff96a4a87154f47447e1--d8f95e64e370e71bc89df7f4af81237d7fcd94db0c1fe48c64d3948c30278471"></a>

#### `read.context-column-proposal-b6a2538a47b4#get-2`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `listProposalSampleManuscript` · `GET /topic-proposals/{proposalId}/sample-manuscripts`
- **场景前置** `author-proposal-channel#sample-draft` · `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `author-proposal-channel_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-8bbf686c-30b4-5af4-af87--15cfa9ffb0f42fa2c28f8526119cfdb7972deec495f7c2eacc5c1c2f56ea7189--interaction-7daab3845fb8ae4af2e90120acb6a1b6cf8efc8003dfd69dd35c05c5e2014493"></a>

### 读取资源集合

- **角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **业务前置** `author-proposal-channel#sample-draft` · `author-proposal-channel#topic-proposal`
- **关联任务** [服务端](tasks.md#implementation-task-46c9e4f9fc705893240005eb8f417f0433f7774d323b172b6f71530803a85f66) · [前端对接](tasks.md#implementation-task-fcfe3c168e8590e8bd62b8b9c77560e00bc2674701be806aecc65b0e6aeb0eb2) · [HTTP 验收](tasks.md#implementation-task-ba8c511d3141b7706f2dd8cb74d836f560425d830477a6269f28d84eeee07c64)
- **成功结果** `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.id` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.started_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.expired_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.outline_version` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.sample_chapter_count`

<a id="cap-read-route-list-8bbf686c-30b4-5af4-af87--15cfa9ffb0f42fa2c28f8526119cfdb7972deec495f7c2eacc5c1c2f56ea7189--interaction-7daab3845fb8ae4af2e90120acb6a1b6cf8efc8003dfd69dd35c05c5e2014493--9218241462e1573b9f128d319a50df96614b730d6d16731b57ec711925148b72"></a>

#### `read.context-column-proposal-b6a2538a47b4#get-1`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `listProposalSampleManuscript` · `GET /topic-proposals/{proposalId}/sample-manuscripts`
- **场景前置** `author-proposal-channel#sample-draft` · `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `author-proposal-channel_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-9caeefc3-5421-5800-936a--301fd5193c4f3292d3719fa812bd7b255151d7a659d0921814fba931c07e5465"></a>

## [作者创作协议书列表](slices/cap-read-route-list-9caeefc3-5421-5800-936a--301fd5193c4f3292d3719fa812bd7b255151d7a659d0921814fba931c07e5465.json)

<a id="cap-read-route-list-9caeefc3-5421-5800-936a--301fd5193c4f3292d3719fa812bd7b255151d7a659d0921814fba931c07e5465--interaction-9447325452ed3a11e3fe46eb464301158af282cc4122e257d3ecb8be8febdf5f"></a>

### 作者创作协议书列表

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `editorial-manuscript-delivery#sign-author`
- **关联任务** [服务端](tasks.md#implementation-task-d68d6fb16720ab3a328d472fe5df1693864e4940c674726b37b69ed89acf6303) · [前端对接](tasks.md#implementation-task-8314317f7e43919c828c08607929507cb0257f608750ac6b6625b1b5b37d38ec) · [HTTP 验收](tasks.md#implementation-task-9f35ec69ad6750da7dc57d0f21b4a7f1f393df0b6e79c200b126cbaf07d86add)
- **成功结果** `9caeefc3-5421-5800-936a-9f5a1b8db802` · `9caeefc3-5421-5800-936a-9f5a1b8db802.id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.signed_at` · `9caeefc3-5421-5800-936a-9f5a1b8db802.column_id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.planned_chapters` · `9caeefc3-5421-5800-936a-9f5a1b8db802.advance_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.royalty_rate_bps` · `9caeefc3-5421-5800-936a-9f5a1b8db802.breach_penalty_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.settlement_cycle_days`

<a id="cap-read-route-list-9caeefc3-5421-5800-936a--301fd5193c4f3292d3719fa812bd7b255151d7a659d0921814fba931c07e5465--interaction-9447325452ed3a11e3fe46eb464301158af282cc4122e257d3ecb8be8febdf5f--eec642b41372c67696c7d5bd59a6c50640c4f3f4e0d6ee62b651c9c2258677fa"></a>

#### `read.context-author-creation-4b3b04265360#get-3`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `listContractAuthorCreation` · `GET /author-creations`
- **场景前置** `editorial-manuscript-delivery#sign-author`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-9caeefc3-5421-5800-936a--301fd5193c4f3292d3719fa812bd7b255151d7a659d0921814fba931c07e5465--interaction-a2ab470976c49bd3b43877eb2325b2fb79669a1aaff5e341f5f4a95b1227ccca"></a>

### 作者创作协议书列表

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `editorial-manuscript-delivery#sign-author`
- **关联任务** [服务端](tasks.md#implementation-task-d68d6fb16720ab3a328d472fe5df1693864e4940c674726b37b69ed89acf6303) · [前端对接](tasks.md#implementation-task-8314317f7e43919c828c08607929507cb0257f608750ac6b6625b1b5b37d38ec) · [HTTP 验收](tasks.md#implementation-task-9f35ec69ad6750da7dc57d0f21b4a7f1f393df0b6e79c200b126cbaf07d86add)
- **成功结果** `9caeefc3-5421-5800-936a-9f5a1b8db802` · `9caeefc3-5421-5800-936a-9f5a1b8db802.id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.signed_at` · `9caeefc3-5421-5800-936a-9f5a1b8db802.column_id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.planned_chapters` · `9caeefc3-5421-5800-936a-9f5a1b8db802.advance_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.royalty_rate_bps` · `9caeefc3-5421-5800-936a-9f5a1b8db802.breach_penalty_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.settlement_cycle_days`

<a id="cap-read-route-list-9caeefc3-5421-5800-936a--301fd5193c4f3292d3719fa812bd7b255151d7a659d0921814fba931c07e5465--interaction-a2ab470976c49bd3b43877eb2325b2fb79669a1aaff5e341f5f4a95b1227ccca--b43dec86952f7dd2898dd6f648739a897efa67f2b3abbd3a6da2b1bea05be090"></a>

#### `read.context-author-creation-4b3b04265360#get-4`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `listContractAuthorCreation` · `GET /author-creations`
- **场景前置** `editorial-manuscript-delivery#sign-author`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-dd9aada8-e838-53cb-9a7a--a249dc91b644f990c36899ac79edd772d9fd1850d448573d16e5cb02efd23c3e"></a>

## [编辑绩效约定书列表](slices/cap-read-route-list-dd9aada8-e838-53cb-9a7a--a249dc91b644f990c36899ac79edd772d9fd1850d448573d16e5cb02efd23c3e.json)

<a id="cap-read-route-list-dd9aada8-e838-53cb-9a7a--a249dc91b644f990c36899ac79edd772d9fd1850d448573d16e5cb02efd23c3e--interaction-5eab77efa361b93a1e5679d33c9d2ac46036db97c9a3df5a52a49eb841ea0e89"></a>

### 编辑绩效约定书列表

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#agree-performance`
- **关联任务** [服务端](tasks.md#implementation-task-025394432a1c83d559d90cf46e6e8afa24f328aae8cccf29f68797d4bc77bcff) · [前端对接](tasks.md#implementation-task-4775878551c1611ec353d2a8915a9e9fbfdc50a63ba9dfb8a462bca644ecdfb5) · [HTTP 验收](tasks.md#implementation-task-dc12689692b367d7a4a050a028933d1073e72590d631fa8d96d2fab0134b2029)
- **成功结果** `dd9aada8-e838-53cb-9a7a-186a53d34c8f` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.id` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.signed_at` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.cycle_label`

<a id="cap-read-route-list-dd9aada8-e838-53cb-9a7a--a249dc91b644f990c36899ac79edd772d9fd1850d448573d16e5cb02efd23c3e--interaction-5eab77efa361b93a1e5679d33c9d2ac46036db97c9a3df5a52a49eb841ea0e89--cda0433d5d7cef1844b9de37906086363dda38cb636c6f7e6799ba7631d7deba"></a>

#### `read.context-editor-performance-8f69828a9eba#get-5`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `listContractEditorPerformance` · `GET /editor-performances`
- **场景前置** `editor-goal-and-weekly-review#agree-performance`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-list-dd9aada8-e838-53cb-9a7a--a249dc91b644f990c36899ac79edd772d9fd1850d448573d16e5cb02efd23c3e--interaction-e21694a27306a9a8b009fa32218b4616af615d77d0349d6df33a86f9bce9f7a1"></a>

### 编辑绩效约定书列表

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#agree-performance`
- **关联任务** [服务端](tasks.md#implementation-task-025394432a1c83d559d90cf46e6e8afa24f328aae8cccf29f68797d4bc77bcff) · [前端对接](tasks.md#implementation-task-4775878551c1611ec353d2a8915a9e9fbfdc50a63ba9dfb8a462bca644ecdfb5) · [HTTP 验收](tasks.md#implementation-task-dc12689692b367d7a4a050a028933d1073e72590d631fa8d96d2fab0134b2029)
- **成功结果** `dd9aada8-e838-53cb-9a7a-186a53d34c8f` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.id` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.signed_at` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.cycle_label`

<a id="cap-read-route-list-dd9aada8-e838-53cb-9a7a--a249dc91b644f990c36899ac79edd772d9fd1850d448573d16e5cb02efd23c3e--interaction-e21694a27306a9a8b009fa32218b4616af615d77d0349d6df33a86f9bce9f7a1--ae4800253304a93817dcd88f0a2f83847978d526ac6f30a6db00b6e04203d33d"></a>

#### `read.context-editor-performance-8f69828a9eba#get-6`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `listContractEditorPerformance` · `GET /editor-performances`
- **场景前置** `editor-goal-and-weekly-review#agree-performance`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-052d19e6-cf20-5983-b576--e8247956fff4ed6e337d20076df2865a0aa1889fe5fdebb53a717940034f1185"></a>

## [读取资源详情](slices/cap-read-route-read-052d19e6-cf20-5983-b576--e8247956fff4ed6e337d20076df2865a0aa1889fe5fdebb53a717940034f1185.json)

<a id="cap-read-route-read-052d19e6-cf20-5983-b576--e8247956fff4ed6e337d20076df2865a0aa1889fe5fdebb53a717940034f1185--interaction-5eaeed00070e70ee72d7debb709bcc13f64e73406f8f92180adea7b516864096"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#pay-advance`
- **关联任务** [服务端](tasks.md#implementation-task-4856c16c2ab1b56fc9c3cc0b48a18d399af704007dd9beb1c43ccedad28cbfdd) · [前端对接](tasks.md#implementation-task-5ccfce0c6be661475ec4abfc7af59f4920090b89dd089634e14f25b0f18938fb) · [HTTP 验收](tasks.md#implementation-task-b6f36a696ef4c4ead3d8128fcd25eb8e083bd6b1ec20300ce03877abe593857c)
- **成功结果** `052d19e6-cf20-5983-b576-c86b86b5be5d` · `052d19e6-cf20-5983-b576-c86b86b5be5d.id` · `052d19e6-cf20-5983-b576-c86b86b5be5d.confirmed_at` · `052d19e6-cf20-5983-b576-c86b86b5be5d.paid_minor`

<a id="cap-read-route-read-052d19e6-cf20-5983-b576--e8247956fff4ed6e337d20076df2865a0aa1889fe5fdebb53a717940034f1185--interaction-5eaeed00070e70ee72d7debb709bcc13f64e73406f8f92180adea7b516864096--73705ece8c3e873c52350a2a05881dac3404337a6bbb875752343bbcac5c8c9f"></a>

#### `read.context-author-creation-24691ca224a3#get-6`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `readConfirmationAdvancePayment` · `GET /advance-payment-confirmations/{advancePaymentConfirmationId}`
- **场景前置** `author-contract-onboarding#pay-advance`
- **资源绑定** `advancePaymentConfirmationId` 来自 `read_11_advancePaymentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-052d19e6-cf20-5983-b576--e8247956fff4ed6e337d20076df2865a0aa1889fe5fdebb53a717940034f1185--interaction-7d7d1cc2661309fc1820dbc2568f372469d85161fae3b880008af97597c7e3ce"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#pay-advance`
- **关联任务** [服务端](tasks.md#implementation-task-4856c16c2ab1b56fc9c3cc0b48a18d399af704007dd9beb1c43ccedad28cbfdd) · [前端对接](tasks.md#implementation-task-5ccfce0c6be661475ec4abfc7af59f4920090b89dd089634e14f25b0f18938fb) · [HTTP 验收](tasks.md#implementation-task-b6f36a696ef4c4ead3d8128fcd25eb8e083bd6b1ec20300ce03877abe593857c)
- **成功结果** `052d19e6-cf20-5983-b576-c86b86b5be5d` · `052d19e6-cf20-5983-b576-c86b86b5be5d.id` · `052d19e6-cf20-5983-b576-c86b86b5be5d.confirmed_at` · `052d19e6-cf20-5983-b576-c86b86b5be5d.paid_minor`

<a id="cap-read-route-read-052d19e6-cf20-5983-b576--e8247956fff4ed6e337d20076df2865a0aa1889fe5fdebb53a717940034f1185--interaction-7d7d1cc2661309fc1820dbc2568f372469d85161fae3b880008af97597c7e3ce--57ca31eee64815fe0e39f5838c99e43e68cfc3705202a98ff1f67aaaff1bc305"></a>

#### `read.context-author-creation-24691ca224a3#get-5`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `readConfirmationAdvancePayment` · `GET /advance-payment-confirmations/{advancePaymentConfirmationId}`
- **场景前置** `author-contract-onboarding#pay-advance`
- **资源绑定** `advancePaymentConfirmationId` 来自 `read_11_advancePaymentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-089cd2f9-809f-595b-854c--ec923f3914ce015cf6452834bf8f700be522d2980efc41601af02492e8b957b0"></a>

## [读取资源详情](slices/cap-read-route-read-089cd2f9-809f-595b-854c--ec923f3914ce015cf6452834bf8f700be522d2980efc41601af02492e8b957b0.json)

<a id="cap-read-route-read-089cd2f9-809f-595b-854c--ec923f3914ce015cf6452834bf8f700be522d2980efc41601af02492e8b957b0--interaction-2fab79b4e863e23fd4b94ce333ddd8ae922c860363c92109b527048e504b179a"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `reader-discontinued-refund#refunded`
- **关联任务** [服务端](tasks.md#implementation-task-a0db97004832d67d6ac3671063d6837b661fbb8356440f564afeebc60ceb7324) · [前端对接](tasks.md#implementation-task-67f6906c083b8e3cfcaf28d90e53e0cc1c6419557f499ad1d76333185628bf5a) · [HTTP 验收](tasks.md#implementation-task-7a5e804a9b6d1a381d2539540bf629d78e9ab481dd146cea8627d307161fab8b)
- **成功结果** `089cd2f9-809f-595b-854c-105042cec326` · `089cd2f9-809f-595b-854c-105042cec326.id` · `089cd2f9-809f-595b-854c-105042cec326.confirmed_at` · `089cd2f9-809f-595b-854c-105042cec326.refunded_minor` · `089cd2f9-809f-595b-854c-105042cec326.free_reaccess_eligible` · `089cd2f9-809f-595b-854c-105042cec326.original_payment_id`

<a id="cap-read-route-read-089cd2f9-809f-595b-854c--ec923f3914ce015cf6452834bf8f700be522d2980efc41601af02492e8b957b0--interaction-2fab79b4e863e23fd4b94ce333ddd8ae922c860363c92109b527048e504b179a--a6936f8d127e0f797129273287db577283b2eb63a5a079bd24df766903205f61"></a>

#### `read.context-content-subscription-1a9d32ba3c97#get-6`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `readConfirmationDiscontinuationRefund` · `GET /discontinuation-refund-confirmations/{discontinuationRefundConfirmationId}`
- **场景前置** `reader-discontinued-refund#refunded`
- **资源绑定** `discontinuationRefundConfirmationId` 来自 `read_39_discontinuationRefundConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-089cd2f9-809f-595b-854c--ec923f3914ce015cf6452834bf8f700be522d2980efc41601af02492e8b957b0--interaction-c45c8fd27494b5d451bd809aaa7a0bd3d6e036a9e209bffd07b65fd7762b0072"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `reader-discontinued-refund#refunded`
- **关联任务** [服务端](tasks.md#implementation-task-a0db97004832d67d6ac3671063d6837b661fbb8356440f564afeebc60ceb7324) · [前端对接](tasks.md#implementation-task-67f6906c083b8e3cfcaf28d90e53e0cc1c6419557f499ad1d76333185628bf5a) · [HTTP 验收](tasks.md#implementation-task-7a5e804a9b6d1a381d2539540bf629d78e9ab481dd146cea8627d307161fab8b)
- **成功结果** `089cd2f9-809f-595b-854c-105042cec326` · `089cd2f9-809f-595b-854c-105042cec326.id` · `089cd2f9-809f-595b-854c-105042cec326.confirmed_at` · `089cd2f9-809f-595b-854c-105042cec326.refunded_minor` · `089cd2f9-809f-595b-854c-105042cec326.free_reaccess_eligible` · `089cd2f9-809f-595b-854c-105042cec326.original_payment_id`

<a id="cap-read-route-read-089cd2f9-809f-595b-854c--ec923f3914ce015cf6452834bf8f700be522d2980efc41601af02492e8b957b0--interaction-c45c8fd27494b5d451bd809aaa7a0bd3d6e036a9e209bffd07b65fd7762b0072--abc9d02b64f2b0dac2a497491fc1e0a0a52449a6b488b4e6ace5ccc0d8198b38"></a>

#### `read.context-content-subscription-1a9d32ba3c97#get-5`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `readConfirmationDiscontinuationRefund` · `GET /discontinuation-refund-confirmations/{discontinuationRefundConfirmationId}`
- **场景前置** `reader-discontinued-refund#refunded`
- **资源绑定** `discontinuationRefundConfirmationId` 来自 `read_39_discontinuationRefundConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-0c59e394-a1a0-5266-b903--556236712cbf5c6d3104f7d4cad71b18168ac07c220c3a74575a9b9f5a53bd21"></a>

## [读取资源详情](slices/cap-read-route-read-0c59e394-a1a0-5266-b903--556236712cbf5c6d3104f7d4cad71b18168ac07c220c3a74575a9b9f5a53bd21.json)

<a id="cap-read-route-read-0c59e394-a1a0-5266-b903--556236712cbf5c6d3104f7d4cad71b18168ac07c220c3a74575a9b9f5a53bd21--interaction-365bcd0c7c928bb7740f08c40eb0216624ac88951b7e73f3f761d617c6a7b79a"></a>

### 读取资源详情

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#weekly-review-confirm`
- **关联任务** [服务端](tasks.md#implementation-task-9046f87a41cf9809c9c789467cf18e80edbf3f746807ba25809b9c8b2db01afc) · [前端对接](tasks.md#implementation-task-abc9624a3b2ff531021fe43acf0f8eea5a7ca8b7ddf7ae5165951e3f3cdfa763) · [HTTP 验收](tasks.md#implementation-task-5ed40c9deeb0bc1d2c03eb2a4de33f3e39c2501b53b060c43cd0794b9c546a36)
- **成功结果** `0c59e394-a1a0-5266-b903-f0798371dfb1` · `0c59e394-a1a0-5266-b903-f0798371dfb1.id` · `0c59e394-a1a0-5266-b903-f0798371dfb1.confirmed_at` · `0c59e394-a1a0-5266-b903-f0798371dfb1.verified_chapters_count` · `0c59e394-a1a0-5266-b903-f0798371dfb1.on_track`

<a id="cap-read-route-read-0c59e394-a1a0-5266-b903--556236712cbf5c6d3104f7d4cad71b18168ac07c220c3a74575a9b9f5a53bd21--interaction-365bcd0c7c928bb7740f08c40eb0216624ac88951b7e73f3f761d617c6a7b79a--7efbdf27797f361755ca87b905ba5b57629178a517938961ae480ed1fdf81c38"></a>

#### `read.context-editor-performance-8f69828a9eba#get-13`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `readConfirmationWeeklyReview` · `GET /weekly-review-confirmations/{weeklyReviewConfirmationId}`
- **场景前置** `editor-goal-and-weekly-review#weekly-review-confirm`
- **资源绑定** `weeklyReviewConfirmationId` 来自 `read_26_weeklyReviewConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-0c59e394-a1a0-5266-b903--556236712cbf5c6d3104f7d4cad71b18168ac07c220c3a74575a9b9f5a53bd21--interaction-b637f95f445c8d50091f6fb4768f7a79ba7703222c8c11712501d410547d291c"></a>

### 读取资源详情

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#weekly-review-confirm`
- **关联任务** [服务端](tasks.md#implementation-task-9046f87a41cf9809c9c789467cf18e80edbf3f746807ba25809b9c8b2db01afc) · [前端对接](tasks.md#implementation-task-abc9624a3b2ff531021fe43acf0f8eea5a7ca8b7ddf7ae5165951e3f3cdfa763) · [HTTP 验收](tasks.md#implementation-task-5ed40c9deeb0bc1d2c03eb2a4de33f3e39c2501b53b060c43cd0794b9c546a36)
- **成功结果** `0c59e394-a1a0-5266-b903-f0798371dfb1` · `0c59e394-a1a0-5266-b903-f0798371dfb1.id` · `0c59e394-a1a0-5266-b903-f0798371dfb1.confirmed_at` · `0c59e394-a1a0-5266-b903-f0798371dfb1.verified_chapters_count` · `0c59e394-a1a0-5266-b903-f0798371dfb1.on_track`

<a id="cap-read-route-read-0c59e394-a1a0-5266-b903--556236712cbf5c6d3104f7d4cad71b18168ac07c220c3a74575a9b9f5a53bd21--interaction-b637f95f445c8d50091f6fb4768f7a79ba7703222c8c11712501d410547d291c--a4f9374ca92d6dcaf508b9f9cbaf9707beebf51750735d030272a3cdb42eb1ec"></a>

#### `read.context-editor-performance-8f69828a9eba#get-14`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `readConfirmationWeeklyReview` · `GET /weekly-review-confirmations/{weeklyReviewConfirmationId}`
- **场景前置** `editor-goal-and-weekly-review#weekly-review-confirm`
- **资源绑定** `weeklyReviewConfirmationId` 来自 `read_26_weeklyReviewConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-1066129f-0bbb-5624-90ce--d99cb03513d031b5fce7e42699553797fd73a887182f63d206edfed5437b314f"></a>

## [读取资源详情](slices/cap-read-route-read-1066129f-0bbb-5624-90ce--d99cb03513d031b5fce7e42699553797fd73a887182f63d206edfed5437b314f.json)

<a id="cap-read-route-read-1066129f-0bbb-5624-90ce--d99cb03513d031b5fce7e42699553797fd73a887182f63d206edfed5437b314f--interaction-775536539e6db0422b422dea9f0c8a68e2ea1990e7b19a627274b95fe997dae5"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#bill-1`
- **关联任务** [服务端](tasks.md#implementation-task-72d0a81fd5d54aa7250b20b6c41ddac24e18373fff0a90b052146418561532a1) · [前端对接](tasks.md#implementation-task-bfe2544f89d76ed3414e6940fa1488b5ab2106b809b18f82fad3ef05307df4a3) · [HTTP 验收](tasks.md#implementation-task-9e682e1948d0089663cdf05afd470f496db6d957ea063933539054daeb503d08)
- **成功结果** `1066129f-0bbb-5624-90ce-244ad5841aa3` · `1066129f-0bbb-5624-90ce-244ad5841aa3.id` · `1066129f-0bbb-5624-90ce-244ad5841aa3.started_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.expired_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.amount_due_minor`

<a id="cap-read-route-read-1066129f-0bbb-5624-90ce--d99cb03513d031b5fce7e42699553797fd73a887182f63d206edfed5437b314f--interaction-775536539e6db0422b422dea9f0c8a68e2ea1990e7b19a627274b95fe997dae5--26e2d183823bfcbeea285e504b87efd8fa6a25f87932e4394033c2a725346d19"></a>

#### `read.context-content-subscription-7a9541634335#get-19`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `readRequestSubscriptionPayment` · `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **场景前置** `subscribe-core#bill-1`
- **资源绑定** `subscriptionPaymentRequestId` 来自 `journey-subscribe-prepaid_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`

<a id="cap-read-route-read-1066129f-0bbb-5624-90ce--d99cb03513d031b5fce7e42699553797fd73a887182f63d206edfed5437b314f--interaction-f5a78eada6155f4a5a11c2be62acd1ef137e36aa0d10f74e7f7337764384f55a"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#bill-1`
- **关联任务** [服务端](tasks.md#implementation-task-72d0a81fd5d54aa7250b20b6c41ddac24e18373fff0a90b052146418561532a1) · [前端对接](tasks.md#implementation-task-bfe2544f89d76ed3414e6940fa1488b5ab2106b809b18f82fad3ef05307df4a3) · [HTTP 验收](tasks.md#implementation-task-9e682e1948d0089663cdf05afd470f496db6d957ea063933539054daeb503d08)
- **成功结果** `1066129f-0bbb-5624-90ce-244ad5841aa3` · `1066129f-0bbb-5624-90ce-244ad5841aa3.id` · `1066129f-0bbb-5624-90ce-244ad5841aa3.started_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.expired_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.amount_due_minor`

<a id="cap-read-route-read-1066129f-0bbb-5624-90ce--d99cb03513d031b5fce7e42699553797fd73a887182f63d206edfed5437b314f--interaction-f5a78eada6155f4a5a11c2be62acd1ef137e36aa0d10f74e7f7337764384f55a--9f329383b38437e8565380b8359b66b060d781012d4bd2675a4f81a955faefd5"></a>

#### `read.context-content-subscription-7a9541634335#get-20`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `readRequestSubscriptionPayment` · `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **场景前置** `subscribe-core#bill-1`
- **资源绑定** `subscriptionPaymentRequestId` 来自 `journey-subscribe-prepaid_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`

<a id="cap-read-route-read-28c0dc90-fa64-5e31-9a08--677501b0ca1094a281dace4347c21adfc865ef0e93ef43e33cfe9bb9cdd1abbc"></a>

## [读取资源详情](slices/cap-read-route-read-28c0dc90-fa64-5e31-9a08--677501b0ca1094a281dace4347c21adfc865ef0e93ef43e33cfe9bb9cdd1abbc.json)

<a id="cap-read-route-read-28c0dc90-fa64-5e31-9a08--677501b0ca1094a281dace4347c21adfc865ef0e93ef43e33cfe9bb9cdd1abbc--interaction-b78e31dbf910003e2cd47b39f94d882859954a907a897c6dc1b36493f8d23357"></a>

### 读取资源详情

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`
- **关联任务** [服务端](tasks.md#implementation-task-efdc86056136b437b3533f714b5b9ebcdc7b04aac9cb2d660d542de92d5683c7) · [前端对接](tasks.md#implementation-task-d105da6206ed72bbdf5d049589165f7f847a6901c56e883533f1ea06a2ccbdbf) · [HTTP 验收](tasks.md#implementation-task-a39cccfceeea935f3b9f1e691bee61b36d88777710eb5c268cd7720405dc1eb0)
- **成功结果** `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.started_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.expired_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.bill_id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.deduct_minor`

<a id="cap-read-route-read-28c0dc90-fa64-5e31-9a08--677501b0ca1094a281dace4347c21adfc865ef0e93ef43e33cfe9bb9cdd1abbc--interaction-b78e31dbf910003e2cd47b39f94d882859954a907a897c6dc1b36493f8d23357--7bca7b8ab2f84a99caf0c6500988ce36510ba752737c040cf89cb7d5c4d9448a"></a>

#### `read.context-prepaid-account-7a9541634335#get-7`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `readRequestPrepaidDeduction` · `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}`
- **场景前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`
- **资源绑定** `prepaidDeductionRequestId` 来自 `journey-subscribe-prepaid_capture_13_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`

<a id="cap-read-route-read-28c0dc90-fa64-5e31-9a08--677501b0ca1094a281dace4347c21adfc865ef0e93ef43e33cfe9bb9cdd1abbc--interaction-d84a631d3c6d76aabb71ed454d54fd0a74086ab80264c4faba677e34f56269d9"></a>

### 读取资源详情

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`
- **关联任务** [服务端](tasks.md#implementation-task-efdc86056136b437b3533f714b5b9ebcdc7b04aac9cb2d660d542de92d5683c7) · [前端对接](tasks.md#implementation-task-d105da6206ed72bbdf5d049589165f7f847a6901c56e883533f1ea06a2ccbdbf) · [HTTP 验收](tasks.md#implementation-task-a39cccfceeea935f3b9f1e691bee61b36d88777710eb5c268cd7720405dc1eb0)
- **成功结果** `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.started_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.expired_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.bill_id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.deduct_minor`

<a id="cap-read-route-read-28c0dc90-fa64-5e31-9a08--677501b0ca1094a281dace4347c21adfc865ef0e93ef43e33cfe9bb9cdd1abbc--interaction-d84a631d3c6d76aabb71ed454d54fd0a74086ab80264c4faba677e34f56269d9--062356d4ad6ce7e74814917b23ae9c0ce1a923cbb04b100240cc5a9f70fe4b6c"></a>

#### `read.context-prepaid-account-7a9541634335#get-8`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `readRequestPrepaidDeduction` · `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}`
- **场景前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`
- **资源绑定** `prepaidDeductionRequestId` 来自 `journey-subscribe-prepaid_capture_13_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`

<a id="cap-read-route-read-2fcaefe7-857a-5c2c-8cc4--838ddee5fc8f25fae1275f8744efdb7035a95d847e55e97ea70d04915ba744d5"></a>

## [读取资源详情](slices/cap-read-route-read-2fcaefe7-857a-5c2c-8cc4--838ddee5fc8f25fae1275f8744efdb7035a95d847e55e97ea70d04915ba744d5.json)

<a id="cap-read-route-read-2fcaefe7-857a-5c2c-8cc4--838ddee5fc8f25fae1275f8744efdb7035a95d847e55e97ea70d04915ba744d5--interaction-5da0ae2a4fc24a1e753996ae998acc88feab888a2acfd12ade9a8561e958a926"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#request-advance`
- **关联任务** [服务端](tasks.md#implementation-task-09f77f40ce69b2a877408cb3e0bb37f1bc45bbe7309dd3469a9667afa2fd6c59) · [前端对接](tasks.md#implementation-task-a0fcf77fc8bf3b7b03bd4d47ac434533e0b21edde2554171183e1b53b7fdcbf2) · [HTTP 验收](tasks.md#implementation-task-defaf51d05c499f59e8c40a959baafef6e5c897206e0cb7d7fb24b107166309f)
- **成功结果** `2fcaefe7-857a-5c2c-8cc4-a01a83b65119` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.id` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.started_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.expired_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.amount_due_minor`

<a id="cap-read-route-read-2fcaefe7-857a-5c2c-8cc4--838ddee5fc8f25fae1275f8744efdb7035a95d847e55e97ea70d04915ba744d5--interaction-5da0ae2a4fc24a1e753996ae998acc88feab888a2acfd12ade9a8561e958a926--6d0dc5bbd6f7476ae4b2305facbef59a48198767c65265f44cb89a1233c1faf4"></a>

#### `read.context-author-creation-24691ca224a3#get-8`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `readRequestAdvancePayment` · `GET /advance-payment-requests/{advancePaymentRequestId}`
- **场景前置** `author-contract-onboarding#request-advance`
- **资源绑定** `advancePaymentRequestId` 来自 `author-contract-onboarding_capture_10_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`

<a id="cap-read-route-read-2fcaefe7-857a-5c2c-8cc4--838ddee5fc8f25fae1275f8744efdb7035a95d847e55e97ea70d04915ba744d5--interaction-5f53eca95c2634614396b91fe17fffc88daf08062bb22fc68c42707143730713"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#request-advance`
- **关联任务** [服务端](tasks.md#implementation-task-09f77f40ce69b2a877408cb3e0bb37f1bc45bbe7309dd3469a9667afa2fd6c59) · [前端对接](tasks.md#implementation-task-a0fcf77fc8bf3b7b03bd4d47ac434533e0b21edde2554171183e1b53b7fdcbf2) · [HTTP 验收](tasks.md#implementation-task-defaf51d05c499f59e8c40a959baafef6e5c897206e0cb7d7fb24b107166309f)
- **成功结果** `2fcaefe7-857a-5c2c-8cc4-a01a83b65119` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.id` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.started_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.expired_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.amount_due_minor`

<a id="cap-read-route-read-2fcaefe7-857a-5c2c-8cc4--838ddee5fc8f25fae1275f8744efdb7035a95d847e55e97ea70d04915ba744d5--interaction-5f53eca95c2634614396b91fe17fffc88daf08062bb22fc68c42707143730713--a09f91b8f6a567b0c4a976e26428e78b8725346ed2b7fff05a1c841b88afde79"></a>

#### `read.context-author-creation-24691ca224a3#get-7`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `readRequestAdvancePayment` · `GET /advance-payment-requests/{advancePaymentRequestId}`
- **场景前置** `author-contract-onboarding#request-advance`
- **资源绑定** `advancePaymentRequestId` 来自 `author-contract-onboarding_capture_10_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`

<a id="cap-read-route-read-33aba223-16cb-5551-95e3--5b93f8d3824478a91ceb8211e2078a4d294745e59c510c96c949655b7ea667be"></a>

## [读取资源详情](slices/cap-read-route-read-33aba223-16cb-5551-95e3--5b93f8d3824478a91ceb8211e2078a4d294745e59c510c96c949655b7ea667be.json)

<a id="cap-read-route-read-33aba223-16cb-5551-95e3--5b93f8d3824478a91ceb8211e2078a4d294745e59c510c96c949655b7ea667be--interaction-aaf53a34ee90f6edeeac4346bb3267beefb9791ef537e5fe9928919f70bd4ce2"></a>

### 读取资源详情

- **角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **关联任务** [服务端](tasks.md#implementation-task-fbf40542b0a6d5aefab24c13987827438446230a04d17246fc4720bb38d21978) · [前端对接](tasks.md#implementation-task-dae06cb9c6c94c64e42976b1e5eed59ba6e1633e92277f8a5df0c2c0d2f87464) · [HTTP 验收](tasks.md#implementation-task-cde5b2e454cfa579c497f7b15d25e0a72733f4e5c60a23d6714c59d7e1de5779)
- **成功结果** `33aba223-16cb-5551-95e3-9a7657fe9036` · `33aba223-16cb-5551-95e3-9a7657fe9036.id` · `33aba223-16cb-5551-95e3-9a7657fe9036.signed_at` · `33aba223-16cb-5551-95e3-9a7657fe9036.bill_id` · `33aba223-16cb-5551-95e3-9a7657fe9036.amount_minor`

<a id="cap-read-route-read-33aba223-16cb-5551-95e3--5b93f8d3824478a91ceb8211e2078a4d294745e59c510c96c949655b7ea667be--interaction-aaf53a34ee90f6edeeac4346bb3267beefb9791ef537e5fe9928919f70bd4ce2--ff14f21407d571bdb88997eb3849631d1c8b29250923f7a7f4c2bf27859495cb"></a>

#### `read.context-third-party-payment-193227ea7f82#get-15`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `readContractPaymentMandate` · `GET /payment-mandates/{contractId}`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-33aba223-16cb-5551-95e3--5b93f8d3824478a91ceb8211e2078a4d294745e59c510c96c949655b7ea667be--interaction-ccc3885781d3522614298320be44fa232f3a6a9bcabc80a95cf69ad91dcd23ff"></a>

### 读取资源详情

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **关联任务** [服务端](tasks.md#implementation-task-fbf40542b0a6d5aefab24c13987827438446230a04d17246fc4720bb38d21978) · [前端对接](tasks.md#implementation-task-dae06cb9c6c94c64e42976b1e5eed59ba6e1633e92277f8a5df0c2c0d2f87464) · [HTTP 验收](tasks.md#implementation-task-cde5b2e454cfa579c497f7b15d25e0a72733f4e5c60a23d6714c59d7e1de5779)
- **成功结果** `33aba223-16cb-5551-95e3-9a7657fe9036` · `33aba223-16cb-5551-95e3-9a7657fe9036.id` · `33aba223-16cb-5551-95e3-9a7657fe9036.signed_at` · `33aba223-16cb-5551-95e3-9a7657fe9036.bill_id` · `33aba223-16cb-5551-95e3-9a7657fe9036.amount_minor`

<a id="cap-read-route-read-33aba223-16cb-5551-95e3--5b93f8d3824478a91ceb8211e2078a4d294745e59c510c96c949655b7ea667be--interaction-ccc3885781d3522614298320be44fa232f3a6a9bcabc80a95cf69ad91dcd23ff--9b788d416a8bfc17c6a6aee0a58b626cbab992f82ef78453521dd1e15dccbb05"></a>

#### `read.context-third-party-payment-193227ea7f82#get-16`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `readContractPaymentMandate` · `GET /payment-mandates/{contractId}`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-35686bd3-15ff-5312-8cb3--b6c2742bbf8fb7688fa86c216deb7e0c728438ba66e775f87da67d275af64099"></a>

## [读取资源详情](slices/cap-read-route-read-35686bd3-15ff-5312-8cb3--b6c2742bbf8fb7688fa86c216deb7e0c728438ba66e775f87da67d275af64099.json)

<a id="cap-read-route-read-35686bd3-15ff-5312-8cb3--b6c2742bbf8fb7688fa86c216deb7e0c728438ba66e775f87da67d275af64099--interaction-300c12f4a6426a51c67a8a11336a565954b6f72b59010535481e72dfd689b5f3"></a>

### 读取资源详情

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `fund-prepaid-account#confirm-funding`
- **关联任务** [服务端](tasks.md#implementation-task-cbc142507fe5192b5fa8105a0da3adb0d3c5fc7a3b41a8cd13015e99aee6d45e) · [前端对接](tasks.md#implementation-task-911dc0fbb2128415fac91811f3112595efe937a7241c2296353cbc24d74f8847) · [HTTP 验收](tasks.md#implementation-task-fcbb5d7132bb13f0528f6663d4fde68179cb06de34adf5d3716571134cfa1997)
- **成功结果** `35686bd3-15ff-5312-8cb3-83f3bfb9918e` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.id` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.confirmed_at` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.paid_minor`

<a id="cap-read-route-read-35686bd3-15ff-5312-8cb3--b6c2742bbf8fb7688fa86c216deb7e0c728438ba66e775f87da67d275af64099--interaction-300c12f4a6426a51c67a8a11336a565954b6f72b59010535481e72dfd689b5f3--583cf72e5b42515fe5841880c7a50aaea49101e706b0557322375578ca280c90"></a>

#### `read.context-prepaid-account-8c94e6206e4b#get-7`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `readConfirmationPrepaidFunding` · `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **场景前置** `fund-prepaid-account#confirm-funding`
- **资源绑定** `prepaidFundingConfirmationId` 来自 `read_4_prepaidFundingConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-35686bd3-15ff-5312-8cb3--b6c2742bbf8fb7688fa86c216deb7e0c728438ba66e775f87da67d275af64099--interaction-39fdca2c45c2af48c8658ced43a37b69de40c0e8905513929827f5a94d4e5dc3"></a>

### 读取资源详情

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `fund-prepaid-account#confirm-funding`
- **关联任务** [服务端](tasks.md#implementation-task-cbc142507fe5192b5fa8105a0da3adb0d3c5fc7a3b41a8cd13015e99aee6d45e) · [前端对接](tasks.md#implementation-task-911dc0fbb2128415fac91811f3112595efe937a7241c2296353cbc24d74f8847) · [HTTP 验收](tasks.md#implementation-task-fcbb5d7132bb13f0528f6663d4fde68179cb06de34adf5d3716571134cfa1997)
- **成功结果** `35686bd3-15ff-5312-8cb3-83f3bfb9918e` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.id` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.confirmed_at` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.paid_minor`

<a id="cap-read-route-read-35686bd3-15ff-5312-8cb3--b6c2742bbf8fb7688fa86c216deb7e0c728438ba66e775f87da67d275af64099--interaction-39fdca2c45c2af48c8658ced43a37b69de40c0e8905513929827f5a94d4e5dc3--7f0fa4108bfe88675462c341f8a5f403fa0739eccb7ff01d4dd18977e76ad8e1"></a>

#### `read.context-prepaid-account-8c94e6206e4b#get-8`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `readConfirmationPrepaidFunding` · `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **场景前置** `fund-prepaid-account#confirm-funding`
- **资源绑定** `prepaidFundingConfirmationId` 来自 `read_4_prepaidFundingConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-3cb14aa1-30f3-58e5-b20e--bdabe09f3f467723ce42eb78b26d76030f29a8dfaa439d7f900abbd7670ea47a"></a>

## [读取资源详情](slices/cap-read-route-read-3cb14aa1-30f3-58e5-b20e--bdabe09f3f467723ce42eb78b26d76030f29a8dfaa439d7f900abbd7670ea47a.json)

<a id="cap-read-route-read-3cb14aa1-30f3-58e5-b20e--bdabe09f3f467723ce42eb78b26d76030f29a8dfaa439d7f900abbd7670ea47a--interaction-bbf47294bc4aaad9f2d208738dc43c548dde3a2ac20f7f7103a8f5f7bfd0697e"></a>

### 读取资源详情

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize`
- **关联任务** [服务端](tasks.md#implementation-task-2923731dd1b7489fa78e8182d245ef8ae6132e37a83df2d549af3babc3f470c8) · [前端对接](tasks.md#implementation-task-69741ab3382f5a8472d4cbb1b5a48cb148c3ef3f7c3d8ee84fb8f03a4c66b470) · [HTTP 验收](tasks.md#implementation-task-0c10d372c709d46a26038501d1c1a383714bc909a12a64fff2a74eaa9f6b1e41)
- **成功结果** `3cb14aa1-30f3-58e5-b20e-6fccf7481e36` · `3cb14aa1-30f3-58e5-b20e-6fccf7481e36.id` · `3cb14aa1-30f3-58e5-b20e-6fccf7481e36.confirmed_at`

<a id="cap-read-route-read-3cb14aa1-30f3-58e5-b20e--bdabe09f3f467723ce42eb78b26d76030f29a8dfaa439d7f900abbd7670ea47a--interaction-bbf47294bc4aaad9f2d208738dc43c548dde3a2ac20f7f7103a8f5f7bfd0697e--5458dcfcf731030770939ac27a99e73a104f23f10013d597260f41b734cbe68c"></a>

#### `read.context-third-party-payment-193227ea7f82#get-12`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `readConfirmationAuthorization` · `GET /authorization-confirmations/{authorizationConfirmationId}`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize`
- **资源绑定** `authorizationConfirmationId` 来自 `read_28_authorizationConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-3cb14aa1-30f3-58e5-b20e--bdabe09f3f467723ce42eb78b26d76030f29a8dfaa439d7f900abbd7670ea47a--interaction-d27e739fc740b1d881fcaa58851c40acfaba59ea24a287f62eb3b9ccbc3d310f"></a>

### 读取资源详情

- **角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize`
- **关联任务** [服务端](tasks.md#implementation-task-2923731dd1b7489fa78e8182d245ef8ae6132e37a83df2d549af3babc3f470c8) · [前端对接](tasks.md#implementation-task-69741ab3382f5a8472d4cbb1b5a48cb148c3ef3f7c3d8ee84fb8f03a4c66b470) · [HTTP 验收](tasks.md#implementation-task-0c10d372c709d46a26038501d1c1a383714bc909a12a64fff2a74eaa9f6b1e41)
- **成功结果** `3cb14aa1-30f3-58e5-b20e-6fccf7481e36` · `3cb14aa1-30f3-58e5-b20e-6fccf7481e36.id` · `3cb14aa1-30f3-58e5-b20e-6fccf7481e36.confirmed_at`

<a id="cap-read-route-read-3cb14aa1-30f3-58e5-b20e--bdabe09f3f467723ce42eb78b26d76030f29a8dfaa439d7f900abbd7670ea47a--interaction-d27e739fc740b1d881fcaa58851c40acfaba59ea24a287f62eb3b9ccbc3d310f--519ab6da757f23289184b1acdab39146c7b0b864547e0934cc4012b4b69b4b0e"></a>

#### `read.context-third-party-payment-193227ea7f82#get-11`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `readConfirmationAuthorization` · `GET /authorization-confirmations/{authorizationConfirmationId}`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize`
- **资源绑定** `authorizationConfirmationId` 来自 `read_28_authorizationConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-43924237-1329-5945-b9ae--4fa42b581e77cae4e226b3724ec55ae0d2c1d14e2e569da8011b5576c7fa66be"></a>

## [读取资源详情](slices/cap-read-route-read-43924237-1329-5945-b9ae--4fa42b581e77cae4e226b3724ec55ae0d2c1d14e2e569da8011b5576c7fa66be.json)

<a id="cap-read-route-read-43924237-1329-5945-b9ae--4fa42b581e77cae4e226b3724ec55ae0d2c1d14e2e569da8011b5576c7fa66be--interaction-266b6b4658fc70b4f8301b458cf65a7d1296149354ef09db4d368f01e4f06695"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-breach-penalty#breach-penalty`
- **关联任务** [服务端](tasks.md#implementation-task-2c28cb0f826a604305f7f417b754a701b8b4a32ded972756a8d576d17353309f) · [前端对接](tasks.md#implementation-task-f62abab7a0572c0ab00c68b3099b6bfa93e049e26879dcbd7dee243a42225923) · [HTTP 验收](tasks.md#implementation-task-c3101e815cb75c40099c2b6c143d30a4f199090cdc0113a1db75330e40c46a08)
- **成功结果** `43924237-1329-5945-b9ae-d69b9a04be81` · `43924237-1329-5945-b9ae-d69b9a04be81.id` · `43924237-1329-5945-b9ae-d69b9a04be81.started_at` · `43924237-1329-5945-b9ae-d69b9a04be81.expired_at` · `43924237-1329-5945-b9ae-d69b9a04be81.missed_request_id` · `43924237-1329-5945-b9ae-d69b9a04be81.penalty_due_minor`

<a id="cap-read-route-read-43924237-1329-5945-b9ae--4fa42b581e77cae4e226b3724ec55ae0d2c1d14e2e569da8011b5576c7fa66be--interaction-266b6b4658fc70b4f8301b458cf65a7d1296149354ef09db4d368f01e4f06695--26f27c17cd2c682e2b9b0d11ce17ea728e0298368531b9c5854f82bc774041fc"></a>

#### `read.context-author-creation-e9e119e0688f#get-8`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `readRequestAuthorBreachPenalty` · `GET /author-breach-penalty-requests/{authorBreachPenaltyRequestId}`
- **场景前置** `author-breach-penalty#breach-penalty`
- **资源绑定** `authorBreachPenaltyRequestId` 来自 `author-breach-penalty_capture_17_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.author-breach-penalty-completed`

<a id="cap-read-route-read-43924237-1329-5945-b9ae--4fa42b581e77cae4e226b3724ec55ae0d2c1d14e2e569da8011b5576c7fa66be--interaction-968a73bd08d4fbb58e056b3a547f6345dc3d15458d27183ed845e4fd408f5891"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-breach-penalty#breach-penalty`
- **关联任务** [服务端](tasks.md#implementation-task-2c28cb0f826a604305f7f417b754a701b8b4a32ded972756a8d576d17353309f) · [前端对接](tasks.md#implementation-task-f62abab7a0572c0ab00c68b3099b6bfa93e049e26879dcbd7dee243a42225923) · [HTTP 验收](tasks.md#implementation-task-c3101e815cb75c40099c2b6c143d30a4f199090cdc0113a1db75330e40c46a08)
- **成功结果** `43924237-1329-5945-b9ae-d69b9a04be81` · `43924237-1329-5945-b9ae-d69b9a04be81.id` · `43924237-1329-5945-b9ae-d69b9a04be81.started_at` · `43924237-1329-5945-b9ae-d69b9a04be81.expired_at` · `43924237-1329-5945-b9ae-d69b9a04be81.missed_request_id` · `43924237-1329-5945-b9ae-d69b9a04be81.penalty_due_minor`

<a id="cap-read-route-read-43924237-1329-5945-b9ae--4fa42b581e77cae4e226b3724ec55ae0d2c1d14e2e569da8011b5576c7fa66be--interaction-968a73bd08d4fbb58e056b3a547f6345dc3d15458d27183ed845e4fd408f5891--6e905f33c46c972175feea132f93d1ce1e98919419932fc9cd9c622f1d366e1a"></a>

#### `read.context-author-creation-e9e119e0688f#get-7`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `readRequestAuthorBreachPenalty` · `GET /author-breach-penalty-requests/{authorBreachPenaltyRequestId}`
- **场景前置** `author-breach-penalty#breach-penalty`
- **资源绑定** `authorBreachPenaltyRequestId` 来自 `author-breach-penalty_capture_17_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.author-breach-penalty-completed`

<a id="cap-read-route-read-55c6a003-2eeb-5e1d-a309--2ac9fa508216a7a0bc57adad36843a0b26a771dd94a3d2fb80fa0a795761ae63"></a>

## [读取资源详情](slices/cap-read-route-read-55c6a003-2eeb-5e1d-a309--2ac9fa508216a7a0bc57adad36843a0b26a771dd94a3d2fb80fa0a795761ae63.json)

<a id="cap-read-route-read-55c6a003-2eeb-5e1d-a309--2ac9fa508216a7a0bc57adad36843a0b26a771dd94a3d2fb80fa0a795761ae63--interaction-4069b844343ad282e462c046e8b14b80b0c2faf8f05c1c54be4deb2e7359b18c"></a>

### 读取资源详情

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#weekly-review-req`
- **关联任务** [服务端](tasks.md#implementation-task-ff9fcf799e143f06b9b10c0625336f28567a89e08986cc14ef80b1b62138b991) · [前端对接](tasks.md#implementation-task-c538b33e0261377abc0732b0dc6aeb8581985e9ba22ce35d5e40c2a56098403b) · [HTTP 验收](tasks.md#implementation-task-9a47c571c6a0331542b94ad70e1d1e9c62e8785e2d0c4533210e1d53d8b9d3a0)
- **成功结果** `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.id` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.started_at` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.expired_at` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.week_label`

<a id="cap-read-route-read-55c6a003-2eeb-5e1d-a309--2ac9fa508216a7a0bc57adad36843a0b26a771dd94a3d2fb80fa0a795761ae63--interaction-4069b844343ad282e462c046e8b14b80b0c2faf8f05c1c54be4deb2e7359b18c--c28c03ad43a3287e5c3024b6f8d2b956efea1f9179bcc3a9eb9f9c495734c6a1"></a>

#### `read.context-editor-performance-8f69828a9eba#get-19`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `readRequestWeeklyReview` · `GET /weekly-review-requests/{weeklyReviewRequestId}`
- **场景前置** `editor-goal-and-weekly-review#weekly-review-req`
- **资源绑定** `weeklyReviewRequestId` 来自 `editor-goal-and-weekly-review_capture_25_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.weekly-review-evidence-backed`

<a id="cap-read-route-read-55c6a003-2eeb-5e1d-a309--2ac9fa508216a7a0bc57adad36843a0b26a771dd94a3d2fb80fa0a795761ae63--interaction-6e906f84e47f51e61e4d083d671c784251c2449a248076b57471cadb9766339d"></a>

### 读取资源详情

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#weekly-review-req`
- **关联任务** [服务端](tasks.md#implementation-task-ff9fcf799e143f06b9b10c0625336f28567a89e08986cc14ef80b1b62138b991) · [前端对接](tasks.md#implementation-task-c538b33e0261377abc0732b0dc6aeb8581985e9ba22ce35d5e40c2a56098403b) · [HTTP 验收](tasks.md#implementation-task-9a47c571c6a0331542b94ad70e1d1e9c62e8785e2d0c4533210e1d53d8b9d3a0)
- **成功结果** `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.id` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.started_at` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.expired_at` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.week_label`

<a id="cap-read-route-read-55c6a003-2eeb-5e1d-a309--2ac9fa508216a7a0bc57adad36843a0b26a771dd94a3d2fb80fa0a795761ae63--interaction-6e906f84e47f51e61e4d083d671c784251c2449a248076b57471cadb9766339d--71df0e7e7077a544f36ad64320ad5fceb91422251b89fc98b94e41a93ca22022"></a>

#### `read.context-editor-performance-8f69828a9eba#get-20`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `readRequestWeeklyReview` · `GET /weekly-review-requests/{weeklyReviewRequestId}`
- **场景前置** `editor-goal-and-weekly-review#weekly-review-req`
- **资源绑定** `weeklyReviewRequestId` 来自 `editor-goal-and-weekly-review_capture_25_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.weekly-review-evidence-backed`

<a id="cap-read-route-read-5f5bb769-3754-5080-938a--e93c75e6e48bf6ddc9ac4ac650ed0077eefb14530c2d8c8296f2a3ad065793ec"></a>

## [读取资源详情](slices/cap-read-route-read-5f5bb769-3754-5080-938a--e93c75e6e48bf6ddc9ac4ac650ed0077eefb14530c2d8c8296f2a3ad065793ec.json)

<a id="cap-read-route-read-5f5bb769-3754-5080-938a--e93c75e6e48bf6ddc9ac4ac650ed0077eefb14530c2d8c8296f2a3ad065793ec--interaction-050dc3b68e8892e79d9b8538170b311ba0b1e781eedd141c8d7e17d26366a9a3"></a>

### 读取资源详情

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-proposal-channel#topic-proposal`
- **关联任务** [服务端](tasks.md#implementation-task-43ab5917c48126c7b9c1a6fcd5646305bd6e3636bc3459dbbafc62d17cf0cecd) · [前端对接](tasks.md#implementation-task-8b08bfb8cc1703543572ab0822ab37298701ddf1c3a06c9cac1f0ad8b4aa9760) · [HTTP 验收](tasks.md#implementation-task-0e1a85baf7e6a81b5af0dcb77424e0d0cbf752473c086f3b99a05b3ef14d10d1)
- **成功结果** `5f5bb769-3754-5080-938a-96f71b415ada` · `5f5bb769-3754-5080-938a-96f71b415ada.id` · `5f5bb769-3754-5080-938a-96f71b415ada.started_at` · `5f5bb769-3754-5080-938a-96f71b415ada.expired_at` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_title` · `5f5bb769-3754-5080-938a-96f71b415ada.target_chapters` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_id`

<a id="cap-read-route-read-5f5bb769-3754-5080-938a--e93c75e6e48bf6ddc9ac4ac650ed0077eefb14530c2d8c8296f2a3ad065793ec--interaction-050dc3b68e8892e79d9b8538170b311ba0b1e781eedd141c8d7e17d26366a9a3--19463a1e775d1311b043c913c1893f72a85508a29dee8a751fb0d38cf1660208"></a>

#### `read.context-column-proposal-b6a2538a47b4#get-8`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `readRfpTopicProposal` · `GET /topic-proposals/{proposalId}`
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `author-proposal-channel_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-5f5bb769-3754-5080-938a--e93c75e6e48bf6ddc9ac4ac650ed0077eefb14530c2d8c8296f2a3ad065793ec--interaction-e34eaa158c46c3312513a5437909abb83243b7ca31aa4f0d2a897e2635329a59"></a>

### 读取资源详情

- **角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **业务前置** `author-proposal-channel#topic-proposal`
- **关联任务** [服务端](tasks.md#implementation-task-43ab5917c48126c7b9c1a6fcd5646305bd6e3636bc3459dbbafc62d17cf0cecd) · [前端对接](tasks.md#implementation-task-8b08bfb8cc1703543572ab0822ab37298701ddf1c3a06c9cac1f0ad8b4aa9760) · [HTTP 验收](tasks.md#implementation-task-0e1a85baf7e6a81b5af0dcb77424e0d0cbf752473c086f3b99a05b3ef14d10d1)
- **成功结果** `5f5bb769-3754-5080-938a-96f71b415ada` · `5f5bb769-3754-5080-938a-96f71b415ada.id` · `5f5bb769-3754-5080-938a-96f71b415ada.started_at` · `5f5bb769-3754-5080-938a-96f71b415ada.expired_at` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_title` · `5f5bb769-3754-5080-938a-96f71b415ada.target_chapters` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_id`

<a id="cap-read-route-read-5f5bb769-3754-5080-938a--e93c75e6e48bf6ddc9ac4ac650ed0077eefb14530c2d8c8296f2a3ad065793ec--interaction-e34eaa158c46c3312513a5437909abb83243b7ca31aa4f0d2a897e2635329a59--1dd2611b92ce092ccb7c1117ed773d2db5a202f45b4f5171818f962a1d5dd8f1"></a>

#### `read.context-column-proposal-b6a2538a47b4#get-7`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `readRfpTopicProposal` · `GET /topic-proposals/{proposalId}`
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `author-proposal-channel_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-61987c58-6813-585f-ab09--913a1fb4d1c02f50001ac0050f2445282330192b20b789ee87ab70d84b2cfce7"></a>

## [读取资源详情](slices/cap-read-route-read-61987c58-6813-585f-ab09--913a1fb4d1c02f50001ac0050f2445282330192b20b789ee87ab70d84b2cfce7.json)

<a id="cap-read-route-read-61987c58-6813-585f-ab09--913a1fb4d1c02f50001ac0050f2445282330192b20b789ee87ab70d84b2cfce7--interaction-012b5a27db8e440b911d186cbb676d0050fa2ae8e9fa88a17e31f4af060099c0"></a>

### 读取资源详情

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1`
- **关联任务** [服务端](tasks.md#implementation-task-78de44db6de23ce5d8502b966d0653aa0afb4c0f5df803a6d3cc618bc8c72b69) · [前端对接](tasks.md#implementation-task-39da754a79352c162ae2abd834c839e28825299deee5383471900a67a61c11c0) · [HTTP 验收](tasks.md#implementation-task-ae821bcb7735967598e1b58d1fda575292582f0d9f754a9fbee5afb63d5075b1)
- **成功结果** `61987c58-6813-585f-ab09-e5cff42129f3` · `61987c58-6813-585f-ab09-e5cff42129f3.id` · `61987c58-6813-585f-ab09-e5cff42129f3.confirmed_at` · `61987c58-6813-585f-ab09-e5cff42129f3.bill_id` · `61987c58-6813-585f-ab09-e5cff42129f3.paid_minor`

<a id="cap-read-route-read-61987c58-6813-585f-ab09--913a1fb4d1c02f50001ac0050f2445282330192b20b789ee87ab70d84b2cfce7--interaction-012b5a27db8e440b911d186cbb676d0050fa2ae8e9fa88a17e31f4af060099c0--eb84988bfbe63448d7b77573eed7956c46f98811bca52b6dc8aec0ce5a4d6cf9"></a>

#### `read.context-prepaid-account-7a9541634335#get-6`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `readConfirmationPrepaidDeduction` · `GET /prepaid-deduction-confirmations/{prepaidDeductionConfirmationId}`
- **场景前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1`
- **资源绑定** `prepaidDeductionConfirmationId` 来自 `read_14_prepaidDeductionConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-61987c58-6813-585f-ab09--913a1fb4d1c02f50001ac0050f2445282330192b20b789ee87ab70d84b2cfce7--interaction-c18e25c55228ac6823f3e47390ca9151841ae93db88196a688da7d67c77ed888"></a>

### 读取资源详情

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1`
- **关联任务** [服务端](tasks.md#implementation-task-78de44db6de23ce5d8502b966d0653aa0afb4c0f5df803a6d3cc618bc8c72b69) · [前端对接](tasks.md#implementation-task-39da754a79352c162ae2abd834c839e28825299deee5383471900a67a61c11c0) · [HTTP 验收](tasks.md#implementation-task-ae821bcb7735967598e1b58d1fda575292582f0d9f754a9fbee5afb63d5075b1)
- **成功结果** `61987c58-6813-585f-ab09-e5cff42129f3` · `61987c58-6813-585f-ab09-e5cff42129f3.id` · `61987c58-6813-585f-ab09-e5cff42129f3.confirmed_at` · `61987c58-6813-585f-ab09-e5cff42129f3.bill_id` · `61987c58-6813-585f-ab09-e5cff42129f3.paid_minor`

<a id="cap-read-route-read-61987c58-6813-585f-ab09--913a1fb4d1c02f50001ac0050f2445282330192b20b789ee87ab70d84b2cfce7--interaction-c18e25c55228ac6823f3e47390ca9151841ae93db88196a688da7d67c77ed888--98665e59abcfcc852ebe47eee2aa4da70ca10c807e2960ae8729de1699848842"></a>

#### `read.context-prepaid-account-7a9541634335#get-5`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `readConfirmationPrepaidDeduction` · `GET /prepaid-deduction-confirmations/{prepaidDeductionConfirmationId}`
- **场景前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1`
- **资源绑定** `prepaidDeductionConfirmationId` 来自 `read_14_prepaidDeductionConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-6984198f-a156-5ee1-ac26--873f1e0da73bdb225836fa1fb0a68505bbb67ce6c437ceaae882415972db0eb7"></a>

## [读取资源详情](slices/cap-read-route-read-6984198f-a156-5ee1-ac26--873f1e0da73bdb225836fa1fb0a68505bbb67ce6c437ceaae882415972db0eb7.json)

<a id="cap-read-route-read-6984198f-a156-5ee1-ac26--873f1e0da73bdb225836fa1fb0a68505bbb67ce6c437ceaae882415972db0eb7--interaction-15ea12999281d727f7dbcf12c8247012ececd926c4af33b0a55675450186a2c8"></a>

### 读取资源详情

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `fund-prepaid-account#open-account`
- **关联任务** [服务端](tasks.md#implementation-task-c08892977c5b64dd143699d11216510e47361e0cbba843f1f3720a7fbe9434d4) · [前端对接](tasks.md#implementation-task-31ccf942ddef4a3781c1cc88be04b067803653986708dbfb7373234ca4186978) · [HTTP 验收](tasks.md#implementation-task-cfd960f6a30e8d5ee2951ac35bf173f831d518f48e61afa6aee6882ff3b6177d)
- **成功结果** `6984198f-a156-5ee1-ac26-b777257264b9` · `6984198f-a156-5ee1-ac26-b777257264b9.id` · `6984198f-a156-5ee1-ac26-b777257264b9.signed_at` · `6984198f-a156-5ee1-ac26-b777257264b9.balance_minor`

<a id="cap-read-route-read-6984198f-a156-5ee1-ac26--873f1e0da73bdb225836fa1fb0a68505bbb67ce6c437ceaae882415972db0eb7--interaction-15ea12999281d727f7dbcf12c8247012ececd926c4af33b0a55675450186a2c8--48e6ac371550991cf8b88d01c594934798dd3ae8a78b40a0601eaeaaa5d7d32b"></a>

#### `read.context-prepaid-account-8c94e6206e4b#get-10`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `readContractPrepaidAccount` · `GET /prepaid-accounts/{contractId}`
- **场景前置** `fund-prepaid-account#open-account`
- **资源绑定** `contractId` 来自 `fund-prepaid-account_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-6984198f-a156-5ee1-ac26--873f1e0da73bdb225836fa1fb0a68505bbb67ce6c437ceaae882415972db0eb7--interaction-773585fa33dee915774a0c9ee45876764fb7856827dcd12e47426f5117fcce9f"></a>

### 读取资源详情

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `fund-prepaid-account#open-account`
- **关联任务** [服务端](tasks.md#implementation-task-c08892977c5b64dd143699d11216510e47361e0cbba843f1f3720a7fbe9434d4) · [前端对接](tasks.md#implementation-task-31ccf942ddef4a3781c1cc88be04b067803653986708dbfb7373234ca4186978) · [HTTP 验收](tasks.md#implementation-task-cfd960f6a30e8d5ee2951ac35bf173f831d518f48e61afa6aee6882ff3b6177d)
- **成功结果** `6984198f-a156-5ee1-ac26-b777257264b9` · `6984198f-a156-5ee1-ac26-b777257264b9.id` · `6984198f-a156-5ee1-ac26-b777257264b9.signed_at` · `6984198f-a156-5ee1-ac26-b777257264b9.balance_minor`

<a id="cap-read-route-read-6984198f-a156-5ee1-ac26--873f1e0da73bdb225836fa1fb0a68505bbb67ce6c437ceaae882415972db0eb7--interaction-773585fa33dee915774a0c9ee45876764fb7856827dcd12e47426f5117fcce9f--e0b8977fc26b8492c4a02bddaca226b9145ae26ae0b9d85d751fb031af01f29a"></a>

#### `read.context-prepaid-account-8c94e6206e4b#get-9`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `readContractPrepaidAccount` · `GET /prepaid-accounts/{contractId}`
- **场景前置** `fund-prepaid-account#open-account`
- **资源绑定** `contractId` 来自 `fund-prepaid-account_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-7a179103-bcba-540b-ac33--bbff988007e9d90c7a0c3f6908a13f947316974b3f32f0cf4e9989d31d6515e0"></a>

## [读取资源详情](slices/cap-read-route-read-7a179103-bcba-540b-ac33--bbff988007e9d90c7a0c3f6908a13f947316974b3f32f0cf4e9989d31d6515e0.json)

<a id="cap-read-route-read-7a179103-bcba-540b-ac33--bbff988007e9d90c7a0c3f6908a13f947316974b3f32f0cf4e9989d31d6515e0--interaction-e11b6ed2778784e4a96d22cd4d90e8a8a2c916314b573ee89689e0968f66ea1f"></a>

### 读取资源详情

- **角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **业务前置** `read.column-reviews#get-2`
- **关联任务** [服务端](tasks.md#implementation-task-df97829dec44f516afcefb40f6caefc164f4441d119afa864559e869543a8175) · [前端对接](tasks.md#implementation-task-31a2351ea69c246f65d35885dcf2409b7fd001d62703fbe2017a791f50cac5e1) · [HTTP 验收](tasks.md#implementation-task-c2e9feb9cd014dfdea35e0bab6b621b4cb6840900b18b18e642c6c53b183e51d)
- **成功结果** `7a179103-bcba-540b-ac33-c98d53973c2b` · `7a179103-bcba-540b-ac33-c98d53973c2b.id` · `7a179103-bcba-540b-ac33-c98d53973c2b.created_at` · `7a179103-bcba-540b-ac33-c98d53973c2b.approved_chapters` · `7a179103-bcba-540b-ac33-c98d53973c2b.approved_price_minor`

<a id="cap-read-route-read-7a179103-bcba-540b-ac33--bbff988007e9d90c7a0c3f6908a13f947316974b3f32f0cf4e9989d31d6515e0--interaction-e11b6ed2778784e4a96d22cd4d90e8a8a2c916314b573ee89689e0968f66ea1f--8402cf3fb3d81ffed5574fe2330cfe11336174ec3fae212b02f3ea0eea2dc9f3"></a>

#### `read.column-reviews#get-3`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `readEvidenceEditorialApproval` · `GET /editorial-approvals/{editorialApprovalId}`
- **场景前置** `read.column-reviews#get-2`
- **资源绑定** `editorialApprovalId` 来自 `read_1_editorialApprovalId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-7a179103-bcba-540b-ac33--bbff988007e9d90c7a0c3f6908a13f947316974b3f32f0cf4e9989d31d6515e0--interaction-e83a6a9f5d9525cde08c10e44eddfaea503bd3e773371a17c60408c5ed9584e7"></a>

### 读取资源详情

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `read.column-reviews#get-3`
- **关联任务** [服务端](tasks.md#implementation-task-df97829dec44f516afcefb40f6caefc164f4441d119afa864559e869543a8175) · [前端对接](tasks.md#implementation-task-31a2351ea69c246f65d35885dcf2409b7fd001d62703fbe2017a791f50cac5e1) · [HTTP 验收](tasks.md#implementation-task-c2e9feb9cd014dfdea35e0bab6b621b4cb6840900b18b18e642c6c53b183e51d)
- **成功结果** `7a179103-bcba-540b-ac33-c98d53973c2b` · `7a179103-bcba-540b-ac33-c98d53973c2b.id` · `7a179103-bcba-540b-ac33-c98d53973c2b.created_at` · `7a179103-bcba-540b-ac33-c98d53973c2b.approved_chapters` · `7a179103-bcba-540b-ac33-c98d53973c2b.approved_price_minor`

<a id="cap-read-route-read-7a179103-bcba-540b-ac33--bbff988007e9d90c7a0c3f6908a13f947316974b3f32f0cf4e9989d31d6515e0--interaction-e83a6a9f5d9525cde08c10e44eddfaea503bd3e773371a17c60408c5ed9584e7--e90bd931876c0a6f09532a94495962286d191a71c4224b22010bd518ea57ea9d"></a>

#### `read.column-reviews#get-4`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `readEvidenceEditorialApproval` · `GET /editorial-approvals/{editorialApprovalId}`
- **场景前置** `read.column-reviews#get-3`
- **资源绑定** `editorialApprovalId` 来自 `read_2_editorialApprovalId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-7b1dff83-be05-5a2d-a2a7--f75160a4915e0a25af8907ccdbce0a4659a7deb3afea0f447912df4c632e59ea"></a>

## [读取资源详情](slices/cap-read-route-read-7b1dff83-be05-5a2d-a2a7--f75160a4915e0a25af8907ccdbce0a4659a7deb3afea0f447912df4c632e59ea.json)

<a id="cap-read-route-read-7b1dff83-be05-5a2d-a2a7--f75160a4915e0a25af8907ccdbce0a4659a7deb3afea0f447912df4c632e59ea--interaction-1ff8404d00fe62d07aaadb4f7028461c84c1e372ec4a432ddfad778a04ae2f69"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#paid-1`
- **关联任务** [服务端](tasks.md#implementation-task-99645fba0adc01e658c92feb7ca5975c0682abd138f235e49328f01bcdb57596) · [前端对接](tasks.md#implementation-task-d18cbcc67ee3f0c4903437b4d0abb0f75f5ea59b1cacb06dbbe1c44ef56d866e) · [HTTP 验收](tasks.md#implementation-task-250602a2ab982a1c59774f0a9168e559f45e49b926bc8c3b71999ebec3d42ff4)
- **成功结果** `7b1dff83-be05-5a2d-a2a7-732b34b52992` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.confirmed_at` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.receipt_id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.paid_minor`

<a id="cap-read-route-read-7b1dff83-be05-5a2d-a2a7--f75160a4915e0a25af8907ccdbce0a4659a7deb3afea0f447912df4c632e59ea--interaction-1ff8404d00fe62d07aaadb4f7028461c84c1e372ec4a432ddfad778a04ae2f69--be419d91358709339ef0744b02a4f69ee4581e5250215fc586a30e7e16da04d9"></a>

#### `read.context-content-subscription-7a9541634335#get-14`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `readConfirmationSubscriptionPayment` · `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **场景前置** `subscribe-core#paid-1`
- **资源绑定** `subscriptionPaymentConfirmationId` 来自 `read_17_subscriptionPaymentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-7b1dff83-be05-5a2d-a2a7--f75160a4915e0a25af8907ccdbce0a4659a7deb3afea0f447912df4c632e59ea--interaction-3659a3f20d58432fccdf0cdb7375bd3a77344438b1bddfccbf2db743e9312e27"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#paid-1`
- **关联任务** [服务端](tasks.md#implementation-task-99645fba0adc01e658c92feb7ca5975c0682abd138f235e49328f01bcdb57596) · [前端对接](tasks.md#implementation-task-d18cbcc67ee3f0c4903437b4d0abb0f75f5ea59b1cacb06dbbe1c44ef56d866e) · [HTTP 验收](tasks.md#implementation-task-250602a2ab982a1c59774f0a9168e559f45e49b926bc8c3b71999ebec3d42ff4)
- **成功结果** `7b1dff83-be05-5a2d-a2a7-732b34b52992` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.confirmed_at` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.receipt_id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.paid_minor`

<a id="cap-read-route-read-7b1dff83-be05-5a2d-a2a7--f75160a4915e0a25af8907ccdbce0a4659a7deb3afea0f447912df4c632e59ea--interaction-3659a3f20d58432fccdf0cdb7375bd3a77344438b1bddfccbf2db743e9312e27--1d8067ac334437cda6a3cc34ef3a89261d43ad392669a0025bce5c7c5715c6af"></a>

#### `read.context-content-subscription-7a9541634335#get-13`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `readConfirmationSubscriptionPayment` · `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **场景前置** `subscribe-core#paid-1`
- **资源绑定** `subscriptionPaymentConfirmationId` 来自 `read_17_subscriptionPaymentConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-84ada3a1-7c62-58ac-b6a7--05a046c80fc716ba3e33f0ab2243c8e3269d0d9be7d4ccb70b032f3f0ba3df06"></a>

## [读取资源详情](slices/cap-read-route-read-84ada3a1-7c62-58ac-b6a7--05a046c80fc716ba3e33f0ab2243c8e3269d0d9be7d4ccb70b032f3f0ba3df06.json)

<a id="cap-read-route-read-84ada3a1-7c62-58ac-b6a7--05a046c80fc716ba3e33f0ab2243c8e3269d0d9be7d4ccb70b032f3f0ba3df06--interaction-e638e12932c9e1e531f23d77b90903215c5046a0e70ceffff8575d9890de75d3"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-1fc3550f66fa5fd234399dc7960ce156fddb9ac9d6fe964f0f2f0796025091cc) · [前端对接](tasks.md#implementation-task-dbd974f659e9020386b2f4ada992c4be5b63fa34cf62772f16d854502a60e011) · [HTTP 验收](tasks.md#implementation-task-5237cd00a62808e852611271b2423dca751d2955fc34619b66613ba329a23242)
- **成功结果** `84ada3a1-7c62-58ac-b6a7-ac699c065298` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.signed_at` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.column_id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.price_minor`

<a id="cap-read-route-read-84ada3a1-7c62-58ac-b6a7--05a046c80fc716ba3e33f0ab2243c8e3269d0d9be7d4ccb70b032f3f0ba3df06--interaction-e638e12932c9e1e531f23d77b90903215c5046a0e70ceffff8575d9890de75d3--dbaa3a01cae082ab1536bc2878bdeb3224717e486815fa9a445a93bd06306a82"></a>

#### `read.context-content-subscription-7a9541634335#get-16`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `readContractSubscription` · `GET /subscriptions/{contractId}`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-84ada3a1-7c62-58ac-b6a7--05a046c80fc716ba3e33f0ab2243c8e3269d0d9be7d4ccb70b032f3f0ba3df06--interaction-f7a1b063175926a78b86376711434244d18f810db0496a15280c2ab75477b6df"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-1fc3550f66fa5fd234399dc7960ce156fddb9ac9d6fe964f0f2f0796025091cc) · [前端对接](tasks.md#implementation-task-dbd974f659e9020386b2f4ada992c4be5b63fa34cf62772f16d854502a60e011) · [HTTP 验收](tasks.md#implementation-task-5237cd00a62808e852611271b2423dca751d2955fc34619b66613ba329a23242)
- **成功结果** `84ada3a1-7c62-58ac-b6a7-ac699c065298` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.signed_at` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.column_id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.price_minor`

<a id="cap-read-route-read-84ada3a1-7c62-58ac-b6a7--05a046c80fc716ba3e33f0ab2243c8e3269d0d9be7d4ccb70b032f3f0ba3df06--interaction-f7a1b063175926a78b86376711434244d18f810db0496a15280c2ab75477b6df--b83e83ff1215bc0301028595fbc09a47a8d5ea80d8b3aa9f002aff5db1e24331"></a>

#### `read.context-content-subscription-7a9541634335#get-15`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `readContractSubscription` · `GET /subscriptions/{contractId}`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-86de5e6b-ae2b-5598-b526--e6f2bf21cdd40deced30ccafc9a71bcdca1c26fae558b102e368ec6a8d4a3bb3"></a>

## [读取资源详情](slices/cap-read-route-read-86de5e6b-ae2b-5598-b526--e6f2bf21cdd40deced30ccafc9a71bcdca1c26fae558b102e368ec6a8d4a3bb3.json)

<a id="cap-read-route-read-86de5e6b-ae2b-5598-b526--e6f2bf21cdd40deced30ccafc9a71bcdca1c26fae558b102e368ec6a8d4a3bb3--interaction-4dc1abf5a8f296766429830e78fd149c82f4ea639f8c7f01d5b860750717c11a"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-breach-penalty#breach-penalty-paid`
- **关联任务** [服务端](tasks.md#implementation-task-7ac9c69e9f04b81f9553005c33b4d7aad50e161385129f117fcbecafec6d1651) · [前端对接](tasks.md#implementation-task-69f67a2c50f1d362288e045a21333a084e82277fe88f1718b828db1a729821af) · [HTTP 验收](tasks.md#implementation-task-dc004571a49d93e09a0a7e5c4f8c55420f20e30e3ff7953555d81e6191ed5a91)
- **成功结果** `86de5e6b-ae2b-5598-b526-6dd50f93f300` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.id` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.confirmed_at` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.paid_minor`

<a id="cap-read-route-read-86de5e6b-ae2b-5598-b526--e6f2bf21cdd40deced30ccafc9a71bcdca1c26fae558b102e368ec6a8d4a3bb3--interaction-4dc1abf5a8f296766429830e78fd149c82f4ea639f8c7f01d5b860750717c11a--6a2d9147108519db69e2f05ee7370285b30082687be75b4a75aae08c6e7129d2"></a>

#### `read.context-author-creation-e9e119e0688f#get-6`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `readConfirmationAuthorBreachPenalty` · `GET /author-breach-penalty-confirmations/{authorBreachPenaltyConfirmationId}`
- **场景前置** `author-breach-penalty#breach-penalty-paid`
- **资源绑定** `authorBreachPenaltyConfirmationId` 来自 `read_19_authorBreachPenaltyConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-86de5e6b-ae2b-5598-b526--e6f2bf21cdd40deced30ccafc9a71bcdca1c26fae558b102e368ec6a8d4a3bb3--interaction-7b291d77eb407dc19adff8e7a3651c29a88d84df602295ceecc754e6c0953198"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-breach-penalty#breach-penalty-paid`
- **关联任务** [服务端](tasks.md#implementation-task-7ac9c69e9f04b81f9553005c33b4d7aad50e161385129f117fcbecafec6d1651) · [前端对接](tasks.md#implementation-task-69f67a2c50f1d362288e045a21333a084e82277fe88f1718b828db1a729821af) · [HTTP 验收](tasks.md#implementation-task-dc004571a49d93e09a0a7e5c4f8c55420f20e30e3ff7953555d81e6191ed5a91)
- **成功结果** `86de5e6b-ae2b-5598-b526-6dd50f93f300` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.id` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.confirmed_at` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.paid_minor`

<a id="cap-read-route-read-86de5e6b-ae2b-5598-b526--e6f2bf21cdd40deced30ccafc9a71bcdca1c26fae558b102e368ec6a8d4a3bb3--interaction-7b291d77eb407dc19adff8e7a3651c29a88d84df602295ceecc754e6c0953198--6fa8e485024384c59b1984ef839e77e6b050d132d2fdbbd9ec54e92c4fd14583"></a>

#### `read.context-author-creation-e9e119e0688f#get-5`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `readConfirmationAuthorBreachPenalty` · `GET /author-breach-penalty-confirmations/{authorBreachPenaltyConfirmationId}`
- **场景前置** `author-breach-penalty#breach-penalty-paid`
- **资源绑定** `authorBreachPenaltyConfirmationId` 来自 `read_19_authorBreachPenaltyConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-8bbf686c-30b4-5af4-af87--0d886bb8e8a65d8c1dd328b2698040ba72192c7b6015bb2c3d3d644c5725ae82"></a>

## [读取资源详情](slices/cap-read-route-read-8bbf686c-30b4-5af4-af87--0d886bb8e8a65d8c1dd328b2698040ba72192c7b6015bb2c3d3d644c5725ae82.json)

<a id="cap-read-route-read-8bbf686c-30b4-5af4-af87--0d886bb8e8a65d8c1dd328b2698040ba72192c7b6015bb2c3d3d644c5725ae82--interaction-5ecef407493716230c5e4fbf5baf054f6c6b7b81e289752be3279cf57099d5e2"></a>

### 读取资源详情

- **角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **业务前置** `author-proposal-channel#sample-draft`
- **关联任务** [服务端](tasks.md#implementation-task-0bcf656b12d1cff9f4efb89737b9b1cd10bda6edae4a7062055f2ed6e4aa57e9) · [前端对接](tasks.md#implementation-task-c478250c2593ed001b3f50293eb5cdf00a90a7c4709ec21a29eaa006b9b3251e) · [HTTP 验收](tasks.md#implementation-task-cdbabb83014b35b21ba64ba8b01056bebe202ea213f1ada78642a35e952db0e6)
- **成功结果** `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.id` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.started_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.expired_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.outline_version` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.sample_chapter_count`

<a id="cap-read-route-read-8bbf686c-30b4-5af4-af87--0d886bb8e8a65d8c1dd328b2698040ba72192c7b6015bb2c3d3d644c5725ae82--interaction-5ecef407493716230c5e4fbf5baf054f6c6b7b81e289752be3279cf57099d5e2--ad200403a1f6853d4ebf4b9d5dfdfe2fe3410537e7f95e6a2b1bf99d75f3fb1d"></a>

#### `read.context-column-proposal-b6a2538a47b4#get-5`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `readProposalSampleManuscript` · `GET /sample-manuscripts/{sampleManuscriptId}`
- **场景前置** `author-proposal-channel#sample-draft`
- **资源绑定** `sampleManuscriptId` 来自 `read_4_sampleManuscriptId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-8bbf686c-30b4-5af4-af87--0d886bb8e8a65d8c1dd328b2698040ba72192c7b6015bb2c3d3d644c5725ae82--interaction-de113aea34349fea7703e516986535d5b0f3915158559c84e153b8fc6ab9dc85"></a>

### 读取资源详情

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-proposal-channel#sample-draft`
- **关联任务** [服务端](tasks.md#implementation-task-0bcf656b12d1cff9f4efb89737b9b1cd10bda6edae4a7062055f2ed6e4aa57e9) · [前端对接](tasks.md#implementation-task-c478250c2593ed001b3f50293eb5cdf00a90a7c4709ec21a29eaa006b9b3251e) · [HTTP 验收](tasks.md#implementation-task-cdbabb83014b35b21ba64ba8b01056bebe202ea213f1ada78642a35e952db0e6)
- **成功结果** `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.id` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.started_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.expired_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.outline_version` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.sample_chapter_count`

<a id="cap-read-route-read-8bbf686c-30b4-5af4-af87--0d886bb8e8a65d8c1dd328b2698040ba72192c7b6015bb2c3d3d644c5725ae82--interaction-de113aea34349fea7703e516986535d5b0f3915158559c84e153b8fc6ab9dc85--1991f2bc107a13d1e58805d0f6172b847db58a8e9be421f193f821ddb4471967"></a>

#### `read.context-column-proposal-b6a2538a47b4#get-6`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `readProposalSampleManuscript` · `GET /sample-manuscripts/{sampleManuscriptId}`
- **场景前置** `author-proposal-channel#sample-draft`
- **资源绑定** `sampleManuscriptId` 来自 `read_4_sampleManuscriptId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-8e037162-f67a-523a-bef6--7787310ea4d636117a311e6f87ac3b7351fb9ed594b18f4a14c7a9a44de53767"></a>

## [读取资源详情](slices/cap-read-route-read-8e037162-f67a-523a-bef6--7787310ea4d636117a311e6f87ac3b7351fb9ed594b18f4a14c7a9a44de53767.json)

<a id="cap-read-route-read-8e037162-f67a-523a-bef6--7787310ea4d636117a311e6f87ac3b7351fb9ed594b18f4a14c7a9a44de53767--interaction-6826760b5ebad1de7f5af6c7dbb6495979b42726c96816b84e1c8e739320862a"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `editorial-manuscript-delivery#deliver-ch1-req`
- **关联任务** [服务端](tasks.md#implementation-task-af179f2bfd00d6886739a09630df850428ee8ba8cc25b53b4dc05d0aa58af48b) · [前端对接](tasks.md#implementation-task-f860dfc4b745b65b3500bd16c42dada01adcda90ac53b3d3ed848d41007d65c3) · [HTTP 验收](tasks.md#implementation-task-19e28a73daf7e807d9354da874fa1ae4539a89d243d3287f8b713c9d2f7e05bc)
- **成功结果** `8e037162-f67a-523a-bef6-583816db1dea` · `8e037162-f67a-523a-bef6-583816db1dea.id` · `8e037162-f67a-523a-bef6-583816db1dea.started_at` · `8e037162-f67a-523a-bef6-583816db1dea.expired_at` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_id` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_index`

<a id="cap-read-route-read-8e037162-f67a-523a-bef6--7787310ea4d636117a311e6f87ac3b7351fb9ed594b18f4a14c7a9a44de53767--interaction-6826760b5ebad1de7f5af6c7dbb6495979b42726c96816b84e1c8e739320862a--6d72d18e765564b24738c1fc3943479152a3cf78263a7fd247ee4a79a91291a6"></a>

#### `read.context-author-creation-4b3b04265360#get-11`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `readRequestManuscriptDelivery` · `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **场景前置** `editorial-manuscript-delivery#deliver-ch1-req`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `editorial-manuscript-delivery_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`

<a id="cap-read-route-read-8e037162-f67a-523a-bef6--7787310ea4d636117a311e6f87ac3b7351fb9ed594b18f4a14c7a9a44de53767--interaction-ee83a3fc57b330fad91c1408737787793aa705328548db86bcd5750f7df86f1a"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `editorial-manuscript-delivery#deliver-ch1-req`
- **关联任务** [服务端](tasks.md#implementation-task-af179f2bfd00d6886739a09630df850428ee8ba8cc25b53b4dc05d0aa58af48b) · [前端对接](tasks.md#implementation-task-f860dfc4b745b65b3500bd16c42dada01adcda90ac53b3d3ed848d41007d65c3) · [HTTP 验收](tasks.md#implementation-task-19e28a73daf7e807d9354da874fa1ae4539a89d243d3287f8b713c9d2f7e05bc)
- **成功结果** `8e037162-f67a-523a-bef6-583816db1dea` · `8e037162-f67a-523a-bef6-583816db1dea.id` · `8e037162-f67a-523a-bef6-583816db1dea.started_at` · `8e037162-f67a-523a-bef6-583816db1dea.expired_at` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_id` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_index`

<a id="cap-read-route-read-8e037162-f67a-523a-bef6--7787310ea4d636117a311e6f87ac3b7351fb9ed594b18f4a14c7a9a44de53767--interaction-ee83a3fc57b330fad91c1408737787793aa705328548db86bcd5750f7df86f1a--2cbb46db3e1b2833d18c05563115998d234674705f7c81729a38160b248f32af"></a>

#### `read.context-author-creation-4b3b04265360#get-12`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `readRequestManuscriptDelivery` · `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **场景前置** `editorial-manuscript-delivery#deliver-ch1-req`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `editorial-manuscript-delivery_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`

<a id="cap-read-route-read-925f4273-ef12-5261-ae8c--6c1bb7ccb3f68732795a7a1fec03ccea11e2ab90156d9be49c6deda2fc81256a"></a>

## [读取资源详情](slices/cap-read-route-read-925f4273-ef12-5261-ae8c--6c1bb7ccb3f68732795a7a1fec03ccea11e2ab90156d9be49c6deda2fc81256a.json)

<a id="cap-read-route-read-925f4273-ef12-5261-ae8c--6c1bb7ccb3f68732795a7a1fec03ccea11e2ab90156d9be49c6deda2fc81256a--interaction-18f4c2fff17920bc483f9db8c1abdd0f99fe3aec27aa429b6d6f3865ad4b83df"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#open`
- **关联任务** [服务端](tasks.md#implementation-task-1340d4a09aae65bf104c9a6e0b6265f70ececea35cc56c781def9d23d8094d3a) · [前端对接](tasks.md#implementation-task-544a3115becfe4382144192c1e827ad7bc0f45b90dd5e17fdb1178be5d7363dd) · [HTTP 验收](tasks.md#implementation-task-7e78682db47a8d674099e2936e23bec4d55270e2232d985023d09af4be249d2a)
- **成功结果** `925f4273-ef12-5261-ae8c-54d5c612ce49` · `925f4273-ef12-5261-ae8c-54d5c612ce49.id` · `925f4273-ef12-5261-ae8c-54d5c612ce49.started_at` · `925f4273-ef12-5261-ae8c-54d5c612ce49.expired_at`

<a id="cap-read-route-read-925f4273-ef12-5261-ae8c--6c1bb7ccb3f68732795a7a1fec03ccea11e2ab90156d9be49c6deda2fc81256a--interaction-18f4c2fff17920bc483f9db8c1abdd0f99fe3aec27aa429b6d6f3865ad4b83df--9658c131667c67685879a16b332fb70a0cdc1bf20d1d0d2223cf7e7965132b89"></a>

#### `read.context-content-subscription-7a9541634335#get-17`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `readRequestAccess` · `GET /access-requests/{accessRequestId}`
- **场景前置** `subscribe-core#open`
- **资源绑定** `accessRequestId` 来自 `journey-subscribe-prepaid_capture_20_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-925f4273-ef12-5261-ae8c--6c1bb7ccb3f68732795a7a1fec03ccea11e2ab90156d9be49c6deda2fc81256a--interaction-2ecf2af87a67c7735ae0e220bcc4b770b178390f456df52f099b29cf922ff097"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#open`
- **关联任务** [服务端](tasks.md#implementation-task-1340d4a09aae65bf104c9a6e0b6265f70ececea35cc56c781def9d23d8094d3a) · [前端对接](tasks.md#implementation-task-544a3115becfe4382144192c1e827ad7bc0f45b90dd5e17fdb1178be5d7363dd) · [HTTP 验收](tasks.md#implementation-task-7e78682db47a8d674099e2936e23bec4d55270e2232d985023d09af4be249d2a)
- **成功结果** `925f4273-ef12-5261-ae8c-54d5c612ce49` · `925f4273-ef12-5261-ae8c-54d5c612ce49.id` · `925f4273-ef12-5261-ae8c-54d5c612ce49.started_at` · `925f4273-ef12-5261-ae8c-54d5c612ce49.expired_at`

<a id="cap-read-route-read-925f4273-ef12-5261-ae8c--6c1bb7ccb3f68732795a7a1fec03ccea11e2ab90156d9be49c6deda2fc81256a--interaction-2ecf2af87a67c7735ae0e220bcc4b770b178390f456df52f099b29cf922ff097--8966647fa54dc8df2f8a192b2406ae717f134a446c71e8bcbc96d8c2bd22de3f"></a>

#### `read.context-content-subscription-7a9541634335#get-18`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `readRequestAccess` · `GET /access-requests/{accessRequestId}`
- **场景前置** `subscribe-core#open`
- **资源绑定** `accessRequestId` 来自 `journey-subscribe-prepaid_capture_20_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-9caeefc3-5421-5800-936a--b8ecf5eeb04184d20d6a244d5f1f8db691c35f7ee9c7eaf88de26a20b5538792"></a>

## [读取资源详情](slices/cap-read-route-read-9caeefc3-5421-5800-936a--b8ecf5eeb04184d20d6a244d5f1f8db691c35f7ee9c7eaf88de26a20b5538792.json)

<a id="cap-read-route-read-9caeefc3-5421-5800-936a--b8ecf5eeb04184d20d6a244d5f1f8db691c35f7ee9c7eaf88de26a20b5538792--interaction-0421d07a121f4b2b594e38b636b325da4af547e5bd5dbc4265d2f583466234ab"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `editorial-manuscript-delivery#sign-author`
- **关联任务** [服务端](tasks.md#implementation-task-22308a57af800a102e913334efd2011728a95b915a428f72c763fd1e21954cdb) · [前端对接](tasks.md#implementation-task-542dae8a7fa455f15d0cb1451c32678c7928bc787349b3b136f931dc8aff9ba4) · [HTTP 验收](tasks.md#implementation-task-a2b45a0d6d0100b694229376173499fa6a5af730b10ced1ed753823c090cd20a)
- **成功结果** `9caeefc3-5421-5800-936a-9f5a1b8db802` · `9caeefc3-5421-5800-936a-9f5a1b8db802.id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.signed_at` · `9caeefc3-5421-5800-936a-9f5a1b8db802.column_id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.planned_chapters` · `9caeefc3-5421-5800-936a-9f5a1b8db802.advance_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.royalty_rate_bps` · `9caeefc3-5421-5800-936a-9f5a1b8db802.breach_penalty_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.settlement_cycle_days`

<a id="cap-read-route-read-9caeefc3-5421-5800-936a--b8ecf5eeb04184d20d6a244d5f1f8db691c35f7ee9c7eaf88de26a20b5538792--interaction-0421d07a121f4b2b594e38b636b325da4af547e5bd5dbc4265d2f583466234ab--b3dc737b8ec21e007639d0cb13ef9684b8893ab6feac98ce9bf6e454593e004e"></a>

#### `read.context-author-creation-4b3b04265360#get-10`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `readContractAuthorCreation` · `GET /author-creations/{contractId}`
- **场景前置** `editorial-manuscript-delivery#sign-author`
- **资源绑定** `contractId` 来自 `editorial-manuscript-delivery_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-9caeefc3-5421-5800-936a--b8ecf5eeb04184d20d6a244d5f1f8db691c35f7ee9c7eaf88de26a20b5538792--interaction-5a5e627c03414b1f0518fb04f53ad63e576beb2a090058bf25afe956be4e3788"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `editorial-manuscript-delivery#sign-author`
- **关联任务** [服务端](tasks.md#implementation-task-22308a57af800a102e913334efd2011728a95b915a428f72c763fd1e21954cdb) · [前端对接](tasks.md#implementation-task-542dae8a7fa455f15d0cb1451c32678c7928bc787349b3b136f931dc8aff9ba4) · [HTTP 验收](tasks.md#implementation-task-a2b45a0d6d0100b694229376173499fa6a5af730b10ced1ed753823c090cd20a)
- **成功结果** `9caeefc3-5421-5800-936a-9f5a1b8db802` · `9caeefc3-5421-5800-936a-9f5a1b8db802.id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.signed_at` · `9caeefc3-5421-5800-936a-9f5a1b8db802.column_id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.planned_chapters` · `9caeefc3-5421-5800-936a-9f5a1b8db802.advance_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.royalty_rate_bps` · `9caeefc3-5421-5800-936a-9f5a1b8db802.breach_penalty_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.settlement_cycle_days`

<a id="cap-read-route-read-9caeefc3-5421-5800-936a--b8ecf5eeb04184d20d6a244d5f1f8db691c35f7ee9c7eaf88de26a20b5538792--interaction-5a5e627c03414b1f0518fb04f53ad63e576beb2a090058bf25afe956be4e3788--4a5a894974c37b3465065ce0f83f7af503d8d48f4a1f39564497afc6382dd407"></a>

#### `read.context-author-creation-4b3b04265360#get-9`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `readContractAuthorCreation` · `GET /author-creations/{contractId}`
- **场景前置** `editorial-manuscript-delivery#sign-author`
- **资源绑定** `contractId` 来自 `editorial-manuscript-delivery_capture_5_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-a610bd19-2d1f-5054-8911--229af5e42fb19b0ef4a6ce074752564f39c38c0b3072582d7f035b68137fd9a5"></a>

## [读取资源详情](slices/cap-read-route-read-a610bd19-2d1f-5054-8911--229af5e42fb19b0ef4a6ce074752564f39c38c0b3072582d7f035b68137fd9a5.json)

<a id="cap-read-route-read-a610bd19-2d1f-5054-8911--229af5e42fb19b0ef4a6ce074752564f39c38c0b3072582d7f035b68137fd9a5--interaction-47923569850f75cd818536f71638d11f74e9c5dba394501cb68592d43aeff330"></a>

### 读取资源详情

- **角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#transfer`
- **关联任务** [服务端](tasks.md#implementation-task-d4dd3a92d09f35323d95986e6c925f687d907d073afa70744a9cbca2f346e368) · [前端对接](tasks.md#implementation-task-f5a0fb06ab812696730685fba33d0f215ee3ab7eb183f9f22b9a75a831d8b438) · [HTTP 验收](tasks.md#implementation-task-d183cd8235977e828d83373e1c28f77f06d6725c851a269b6d845f953fcae37d)
- **成功结果** `a610bd19-2d1f-5054-8911-8edd4572337f` · `a610bd19-2d1f-5054-8911-8edd4572337f.id` · `a610bd19-2d1f-5054-8911-8edd4572337f.confirmed_at` · `a610bd19-2d1f-5054-8911-8edd4572337f.bill_id` · `a610bd19-2d1f-5054-8911-8edd4572337f.paid_minor`

<a id="cap-read-route-read-a610bd19-2d1f-5054-8911--229af5e42fb19b0ef4a6ce074752564f39c38c0b3072582d7f035b68137fd9a5--interaction-47923569850f75cd818536f71638d11f74e9c5dba394501cb68592d43aeff330--0099277ea09378db158523916d209ecfefaaebaa1f7cbb176089514b070123d8"></a>

#### `read.context-third-party-payment-193227ea7f82#get-13`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `readConfirmationTransfer` · `GET /transfer-confirmations/{transferConfirmationId}`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#transfer`
- **资源绑定** `transferConfirmationId` 来自 `read_31_transferConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-a610bd19-2d1f-5054-8911--229af5e42fb19b0ef4a6ce074752564f39c38c0b3072582d7f035b68137fd9a5--interaction-cf62e561ed897da4e9b1b5a5717d63d17028e678f02ff82b880032ba07853c5d"></a>

### 读取资源详情

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#transfer`
- **关联任务** [服务端](tasks.md#implementation-task-d4dd3a92d09f35323d95986e6c925f687d907d073afa70744a9cbca2f346e368) · [前端对接](tasks.md#implementation-task-f5a0fb06ab812696730685fba33d0f215ee3ab7eb183f9f22b9a75a831d8b438) · [HTTP 验收](tasks.md#implementation-task-d183cd8235977e828d83373e1c28f77f06d6725c851a269b6d845f953fcae37d)
- **成功结果** `a610bd19-2d1f-5054-8911-8edd4572337f` · `a610bd19-2d1f-5054-8911-8edd4572337f.id` · `a610bd19-2d1f-5054-8911-8edd4572337f.confirmed_at` · `a610bd19-2d1f-5054-8911-8edd4572337f.bill_id` · `a610bd19-2d1f-5054-8911-8edd4572337f.paid_minor`

<a id="cap-read-route-read-a610bd19-2d1f-5054-8911--229af5e42fb19b0ef4a6ce074752564f39c38c0b3072582d7f035b68137fd9a5--interaction-cf62e561ed897da4e9b1b5a5717d63d17028e678f02ff82b880032ba07853c5d--97bf1b38070972c58b6e24f2b3c20dd666020bc506e12170aa1c89e2a08996d6"></a>

#### `read.context-third-party-payment-193227ea7f82#get-14`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `readConfirmationTransfer` · `GET /transfer-confirmations/{transferConfirmationId}`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#transfer`
- **资源绑定** `transferConfirmationId` 来自 `read_31_transferConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-a83ba6bc-3131-57dd-af71--4836cb3792a04dc355e65d58bec5c426790e4b4240dab34f6f787222b8d0ffbb"></a>

## [读取资源详情](slices/cap-read-route-read-a83ba6bc-3131-57dd-af71--4836cb3792a04dc355e65d58bec5c426790e4b4240dab34f6f787222b8d0ffbb.json)

<a id="cap-read-route-read-a83ba6bc-3131-57dd-af71--4836cb3792a04dc355e65d58bec5c426790e4b4240dab34f6f787222b8d0ffbb--interaction-3d6442267842b55044c7a17a0a3a395d33c327bb2309ea0086d0dd67d82268ee"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `monthly-author-royalty#request-royalty`
- **关联任务** [服务端](tasks.md#implementation-task-20d32e035cc289015a79ea440a7ecbee5bed48a9495cd5d730507e781b89cb70) · [前端对接](tasks.md#implementation-task-27dcb6c98bd13879511591bb6b4d22f167acde8eac3af4833dad47478cfd61d2) · [HTTP 验收](tasks.md#implementation-task-9b6284eb1aeb679cf6778ea77849f304dd7bbdd8019d02737bb879135226be6c)
- **成功结果** `a83ba6bc-3131-57dd-af71-9413845ad3dd` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.id` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.started_at` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.expired_at` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.period_start` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.period_end` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.gross_subscription_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.gross_royalty_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.advance_offset_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.net_payout_minor`

<a id="cap-read-route-read-a83ba6bc-3131-57dd-af71--4836cb3792a04dc355e65d58bec5c426790e4b4240dab34f6f787222b8d0ffbb--interaction-3d6442267842b55044c7a17a0a3a395d33c327bb2309ea0086d0dd67d82268ee--dc7555f2f6d30babdacd9b98a02f7a34c65711665ba6c8dd53d908a08b65f3d9"></a>

#### `read.context-author-creation-0ad5b1432534#get-7`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `readRequestRoyaltySettlement` · `GET /royalty-settlement-requests/{royaltySettlementRequestId}`
- **场景前置** `monthly-author-royalty#request-royalty`
- **资源绑定** `royaltySettlementRequestId` 来自 `journey-monthly-royalty_capture_52_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.royalty-settlement-completed`

<a id="cap-read-route-read-a83ba6bc-3131-57dd-af71--4836cb3792a04dc355e65d58bec5c426790e4b4240dab34f6f787222b8d0ffbb--interaction-44df1142bd5e2a90292a8a2e6e885fbfc0b6125066e42c9f5f2c15b1d5ea0801"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `monthly-author-royalty#request-royalty`
- **关联任务** [服务端](tasks.md#implementation-task-20d32e035cc289015a79ea440a7ecbee5bed48a9495cd5d730507e781b89cb70) · [前端对接](tasks.md#implementation-task-27dcb6c98bd13879511591bb6b4d22f167acde8eac3af4833dad47478cfd61d2) · [HTTP 验收](tasks.md#implementation-task-9b6284eb1aeb679cf6778ea77849f304dd7bbdd8019d02737bb879135226be6c)
- **成功结果** `a83ba6bc-3131-57dd-af71-9413845ad3dd` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.id` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.started_at` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.expired_at` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.period_start` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.period_end` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.gross_subscription_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.gross_royalty_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.advance_offset_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.net_payout_minor`

<a id="cap-read-route-read-a83ba6bc-3131-57dd-af71--4836cb3792a04dc355e65d58bec5c426790e4b4240dab34f6f787222b8d0ffbb--interaction-44df1142bd5e2a90292a8a2e6e885fbfc0b6125066e42c9f5f2c15b1d5ea0801--65296282150643dd420c818120bee2b7b4effc6b9f97626dd0955492f5210711"></a>

#### `read.context-author-creation-0ad5b1432534#get-8`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `readRequestRoyaltySettlement` · `GET /royalty-settlement-requests/{royaltySettlementRequestId}`
- **场景前置** `monthly-author-royalty#request-royalty`
- **资源绑定** `royaltySettlementRequestId` 来自 `journey-monthly-royalty_capture_52_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.royalty-settlement-completed`

<a id="cap-read-route-read-afbb9745-6e02-5c5f-aeee--4f88ad74c32bad29fbad9315eb005d1c8d895521319e2e5cf1f7b7aa6baac90d"></a>

## [读取资源详情](slices/cap-read-route-read-afbb9745-6e02-5c5f-aeee--4f88ad74c32bad29fbad9315eb005d1c8d895521319e2e5cf1f7b7aa6baac90d.json)

<a id="cap-read-route-read-afbb9745-6e02-5c5f-aeee--4f88ad74c32bad29fbad9315eb005d1c8d895521319e2e5cf1f7b7aa6baac90d--interaction-59bc1e2d6a610ffddde0a31252e3147fe88a1dca929281be5dc37aa754ac21dd"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#grant`
- **关联任务** [服务端](tasks.md#implementation-task-87edcbf8da8f28e1ce3844b00b3cbe97068c91c1ed4f3d07f980a163da48dfb8) · [前端对接](tasks.md#implementation-task-709d72cbb8cee9aca0bfae0348c6d0fc011ef14176ac9bff8b1ce9ed87735f76) · [HTTP 验收](tasks.md#implementation-task-707a3c3b4911d2015924f59349a6afb236373c5b158c5c0b47f0585ed9a2b5fb)
- **成功结果** `afbb9745-6e02-5c5f-aeee-9dde7d8063e9` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.id` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.confirmed_at` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.column_id`

<a id="cap-read-route-read-afbb9745-6e02-5c5f-aeee--4f88ad74c32bad29fbad9315eb005d1c8d895521319e2e5cf1f7b7aa6baac90d--interaction-59bc1e2d6a610ffddde0a31252e3147fe88a1dca929281be5dc37aa754ac21dd--69bd6861bf82156bf5ce1c6824f3ed8384abef609b8bfa9c79b151c4e2734cca"></a>

#### `read.context-content-subscription-7a9541634335#get-12`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `readConfirmationAccess` · `GET /access-confirmations/{accessConfirmationId}`
- **场景前置** `subscribe-core#grant`
- **资源绑定** `accessConfirmationId` 来自 `read_21_accessConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-afbb9745-6e02-5c5f-aeee--4f88ad74c32bad29fbad9315eb005d1c8d895521319e2e5cf1f7b7aa6baac90d--interaction-c10016935d8df3452c52a55a79a536d922ce22d85f25a07f1099e2676681708f"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#grant`
- **关联任务** [服务端](tasks.md#implementation-task-87edcbf8da8f28e1ce3844b00b3cbe97068c91c1ed4f3d07f980a163da48dfb8) · [前端对接](tasks.md#implementation-task-709d72cbb8cee9aca0bfae0348c6d0fc011ef14176ac9bff8b1ce9ed87735f76) · [HTTP 验收](tasks.md#implementation-task-707a3c3b4911d2015924f59349a6afb236373c5b158c5c0b47f0585ed9a2b5fb)
- **成功结果** `afbb9745-6e02-5c5f-aeee-9dde7d8063e9` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.id` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.confirmed_at` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.column_id`

<a id="cap-read-route-read-afbb9745-6e02-5c5f-aeee--4f88ad74c32bad29fbad9315eb005d1c8d895521319e2e5cf1f7b7aa6baac90d--interaction-c10016935d8df3452c52a55a79a536d922ce22d85f25a07f1099e2676681708f--72440dba73e6da2f13fb447a45cfebe76554d6b9066017e1beff438d595a868a"></a>

#### `read.context-content-subscription-7a9541634335#get-11`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `readConfirmationAccess` · `GET /access-confirmations/{accessConfirmationId}`
- **场景前置** `subscribe-core#grant`
- **资源绑定** `accessConfirmationId` 来自 `read_21_accessConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-cad591d4-03e1-5807-bd4d--9d8bef515c027579b6e092ceb7c1cf7b9d9ed70f9fb4a4167fe2739793974bb5"></a>

## [读取资源详情](slices/cap-read-route-read-cad591d4-03e1-5807-bd4d--9d8bef515c027579b6e092ceb7c1cf7b9d9ed70f9fb4a4167fe2739793974bb5.json)

<a id="cap-read-route-read-cad591d4-03e1-5807-bd4d--9d8bef515c027579b6e092ceb7c1cf7b9d9ed70f9fb4a4167fe2739793974bb5--interaction-9eb4160dd9bebdb62f84979e4cb812e542e0064e87c78748f25897e844ae2025"></a>

### 读取资源详情

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#goal-1-rejected`
- **关联任务** [服务端](tasks.md#implementation-task-b2eef886fc61f3f24a193f098332714f845f433111688e8d90588847083d40aa) · [前端对接](tasks.md#implementation-task-845026a6d5ccc6f4f7392f33f5077da684dc0149f7041dbe9dadff4480e02107) · [HTTP 验收](tasks.md#implementation-task-eca5ffcc1bfdccbe04e7cf808fed1c890d1271099f1a7e8c8562e55ca3e947cd)
- **成功结果** `cad591d4-03e1-5807-bd4d-c2e654684b00` · `cad591d4-03e1-5807-bd4d-c2e654684b00.id` · `cad591d4-03e1-5807-bd4d-c2e654684b00.confirmed_at` · `cad591d4-03e1-5807-bd4d-c2e654684b00.approved` · `cad591d4-03e1-5807-bd4d-c2e654684b00.review_comment`

<a id="cap-read-route-read-cad591d4-03e1-5807-bd4d--9d8bef515c027579b6e092ceb7c1cf7b9d9ed70f9fb4a4167fe2739793974bb5--interaction-9eb4160dd9bebdb62f84979e4cb812e542e0064e87c78748f25897e844ae2025--72afd8cb30cd1988641b635e7d5de9e5c07cffa3db9686094e75ae3ed45dbfeb"></a>

#### `read.context-editor-performance-8f69828a9eba#get-11`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `readConfirmationEditorialGoal` · `GET /editorial-goal-confirmations/{editorialGoalConfirmationId}`
- **场景前置** `editor-goal-and-weekly-review#goal-1-rejected`
- **资源绑定** `editorialGoalConfirmationId` 来自 `read_18_editorialGoalConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-cad591d4-03e1-5807-bd4d--9d8bef515c027579b6e092ceb7c1cf7b9d9ed70f9fb4a4167fe2739793974bb5--interaction-aa6ce4bedd8f22d9234155197bd356ff19206ec5d9ededde84613e3a0bfce755"></a>

### 读取资源详情

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#goal-1-rejected`
- **关联任务** [服务端](tasks.md#implementation-task-b2eef886fc61f3f24a193f098332714f845f433111688e8d90588847083d40aa) · [前端对接](tasks.md#implementation-task-845026a6d5ccc6f4f7392f33f5077da684dc0149f7041dbe9dadff4480e02107) · [HTTP 验收](tasks.md#implementation-task-eca5ffcc1bfdccbe04e7cf808fed1c890d1271099f1a7e8c8562e55ca3e947cd)
- **成功结果** `cad591d4-03e1-5807-bd4d-c2e654684b00` · `cad591d4-03e1-5807-bd4d-c2e654684b00.id` · `cad591d4-03e1-5807-bd4d-c2e654684b00.confirmed_at` · `cad591d4-03e1-5807-bd4d-c2e654684b00.approved` · `cad591d4-03e1-5807-bd4d-c2e654684b00.review_comment`

<a id="cap-read-route-read-cad591d4-03e1-5807-bd4d--9d8bef515c027579b6e092ceb7c1cf7b9d9ed70f9fb4a4167fe2739793974bb5--interaction-aa6ce4bedd8f22d9234155197bd356ff19206ec5d9ededde84613e3a0bfce755--61c5db2088648c13de301c4f3de6f55d1923a34602efe5c76cf665288368528b"></a>

#### `read.context-editor-performance-8f69828a9eba#get-12`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `readConfirmationEditorialGoal` · `GET /editorial-goal-confirmations/{editorialGoalConfirmationId}`
- **场景前置** `editor-goal-and-weekly-review#goal-1-rejected`
- **资源绑定** `editorialGoalConfirmationId` 来自 `read_18_editorialGoalConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-d2fdd125-dc52-5365-ac87--4015672b2df7181ae5d22b0ac22e123c6f7f6da9437c261cd3968a674780f168"></a>

## [读取资源详情](slices/cap-read-route-read-d2fdd125-dc52-5365-ac87--4015672b2df7181ae5d22b0ac22e123c6f7f6da9437c261cd3968a674780f168.json)

<a id="cap-read-route-read-d2fdd125-dc52-5365-ac87--4015672b2df7181ae5d22b0ac22e123c6f7f6da9437c261cd3968a674780f168--interaction-b2d82d22881dc4efe28cc9ccf3d3c8566985f8b25d71c1f23f9ae0e3105b30f2"></a>

### 读取资源详情

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#instruct`
- **关联任务** [服务端](tasks.md#implementation-task-82a795968374e0b68b11ba33550c7f3513c9762177befc596870525bcd040de3) · [前端对接](tasks.md#implementation-task-42c197cdeba000048cfd214d816118584f9d25603c6c7e6234344ce4f92fc13a) · [HTTP 验收](tasks.md#implementation-task-172f56d2b648b90c677bcbf30dea820df8c3e2025161c4b07b2461d9d30177b1)
- **成功结果** `d2fdd125-dc52-5365-ac87-3d09eee11e88` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.id` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.started_at` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.expired_at`

<a id="cap-read-route-read-d2fdd125-dc52-5365-ac87--4015672b2df7181ae5d22b0ac22e123c6f7f6da9437c261cd3968a674780f168--interaction-b2d82d22881dc4efe28cc9ccf3d3c8566985f8b25d71c1f23f9ae0e3105b30f2--cc5085f73a5fa5a95708d1afe5161fb1e59c712c1bde43c7ed164da092331f02"></a>

#### `read.context-third-party-payment-193227ea7f82#get-20`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `readRequestTransfer` · `GET /transfer-requests/{transferRequestId}`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#instruct`
- **资源绑定** `transferRequestId` 来自 `journey-subscribe-third-party_capture_12_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-d2fdd125-dc52-5365-ac87--4015672b2df7181ae5d22b0ac22e123c6f7f6da9437c261cd3968a674780f168--interaction-e4c778f442692df8387b892a07bc5ea9b817d959381d69c39b5bfe2df0764ecf"></a>

### 读取资源详情

- **角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#instruct`
- **关联任务** [服务端](tasks.md#implementation-task-82a795968374e0b68b11ba33550c7f3513c9762177befc596870525bcd040de3) · [前端对接](tasks.md#implementation-task-42c197cdeba000048cfd214d816118584f9d25603c6c7e6234344ce4f92fc13a) · [HTTP 验收](tasks.md#implementation-task-172f56d2b648b90c677bcbf30dea820df8c3e2025161c4b07b2461d9d30177b1)
- **成功结果** `d2fdd125-dc52-5365-ac87-3d09eee11e88` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.id` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.started_at` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.expired_at`

<a id="cap-read-route-read-d2fdd125-dc52-5365-ac87--4015672b2df7181ae5d22b0ac22e123c6f7f6da9437c261cd3968a674780f168--interaction-e4c778f442692df8387b892a07bc5ea9b817d959381d69c39b5bfe2df0764ecf--f88cb5ae295a137939c997b84ecaa52b82a39db9fbec40b3a544237cb256549e"></a>

#### `read.context-third-party-payment-193227ea7f82#get-19`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `readRequestTransfer` · `GET /transfer-requests/{transferRequestId}`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#instruct`
- **资源绑定** `transferRequestId` 来自 `journey-subscribe-third-party_capture_12_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-dd9aada8-e838-53cb-9a7a--ac35987943ee90f2111211abc87238aadac046282c4870be18c9413e77ef5710"></a>

## [读取资源详情](slices/cap-read-route-read-dd9aada8-e838-53cb-9a7a--ac35987943ee90f2111211abc87238aadac046282c4870be18c9413e77ef5710.json)

<a id="cap-read-route-read-dd9aada8-e838-53cb-9a7a--ac35987943ee90f2111211abc87238aadac046282c4870be18c9413e77ef5710--interaction-2ddfe60884ba059bea3993302aaeff56824edd7fdf98a56c7d249e3760a95587"></a>

### 读取资源详情

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#agree-performance`
- **关联任务** [服务端](tasks.md#implementation-task-66474b22ee5f2058d1f44deaad62a06615f545614f8fc371772bdcfa03fd9467) · [前端对接](tasks.md#implementation-task-58d08ecdf06f041a44aa448fcabc2eeec901c18a808d39d8b67f511b86a482f9) · [HTTP 验收](tasks.md#implementation-task-31a544390c31fe297d48e584ef91b7eb52474a877854fd979986b4d182563080)
- **成功结果** `dd9aada8-e838-53cb-9a7a-186a53d34c8f` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.id` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.signed_at` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.cycle_label`

<a id="cap-read-route-read-dd9aada8-e838-53cb-9a7a--ac35987943ee90f2111211abc87238aadac046282c4870be18c9413e77ef5710--interaction-2ddfe60884ba059bea3993302aaeff56824edd7fdf98a56c7d249e3760a95587--d4a4e4d19e33920d2cf7c0159199bd649bbbc1999d2539bf7db28798ecd8e75c"></a>

#### `read.context-editor-performance-8f69828a9eba#get-16`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `readContractEditorPerformance` · `GET /editor-performances/{contractId}`
- **场景前置** `editor-goal-and-weekly-review#agree-performance`
- **资源绑定** `contractId` 来自 `editor-goal-and-weekly-review_capture_16_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-dd9aada8-e838-53cb-9a7a--ac35987943ee90f2111211abc87238aadac046282c4870be18c9413e77ef5710--interaction-d8aea5afd50b86caa1fd17e8034c090f68e9dfc004fc38e306470de23e058990"></a>

### 读取资源详情

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#agree-performance`
- **关联任务** [服务端](tasks.md#implementation-task-66474b22ee5f2058d1f44deaad62a06615f545614f8fc371772bdcfa03fd9467) · [前端对接](tasks.md#implementation-task-58d08ecdf06f041a44aa448fcabc2eeec901c18a808d39d8b67f511b86a482f9) · [HTTP 验收](tasks.md#implementation-task-31a544390c31fe297d48e584ef91b7eb52474a877854fd979986b4d182563080)
- **成功结果** `dd9aada8-e838-53cb-9a7a-186a53d34c8f` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.id` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.signed_at` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.cycle_label`

<a id="cap-read-route-read-dd9aada8-e838-53cb-9a7a--ac35987943ee90f2111211abc87238aadac046282c4870be18c9413e77ef5710--interaction-d8aea5afd50b86caa1fd17e8034c090f68e9dfc004fc38e306470de23e058990--4e20e9b64c13ee58918012c684a3078112bfc47e60cca8d3f1a9b2e1c3f5629f"></a>

#### `read.context-editor-performance-8f69828a9eba#get-15`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `readContractEditorPerformance` · `GET /editor-performances/{contractId}`
- **场景前置** `editor-goal-and-weekly-review#agree-performance`
- **资源绑定** `contractId` 来自 `editor-goal-and-weekly-review_capture_16_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-e7363222-73e0-58e5-9a8b--e93c943349d754fbb03d6d58e44b9180189c3e9919b3d3d50df88e67a3cb6cf1"></a>

## [读取资源详情](slices/cap-read-route-read-e7363222-73e0-58e5-9a8b--e93c943349d754fbb03d6d58e44b9180189c3e9919b3d3d50df88e67a3cb6cf1.json)

<a id="cap-read-route-read-e7363222-73e0-58e5-9a8b--e93c943349d754fbb03d6d58e44b9180189c3e9919b3d3d50df88e67a3cb6cf1--interaction-2415c00b7675b61420478058d26bf67af04cc72eab4d6947ad2dee90a3b35134"></a>

### 读取资源详情

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit`
- **关联任务** [服务端](tasks.md#implementation-task-38ceb2f2ffc94f52a1ec9fe86c46fb2e58c4833056c1c56654da61148216c37c) · [前端对接](tasks.md#implementation-task-70ba3482324aa46257e2103145c82e3955fac3e97f92750fd0e6178390bc64b1) · [HTTP 验收](tasks.md#implementation-task-4620b0d48e5df9bfc257d70e31213042764561fbc81957ad14ff71175a8b9091)
- **成功结果** `e7363222-73e0-58e5-9a8b-cb67942e1925` · `e7363222-73e0-58e5-9a8b-cb67942e1925.id` · `e7363222-73e0-58e5-9a8b-cb67942e1925.started_at` · `e7363222-73e0-58e5-9a8b-cb67942e1925.expired_at`

<a id="cap-read-route-read-e7363222-73e0-58e5-9a8b--e93c943349d754fbb03d6d58e44b9180189c3e9919b3d3d50df88e67a3cb6cf1--interaction-2415c00b7675b61420478058d26bf67af04cc72eab4d6947ad2dee90a3b35134--4c02f0486c0dc4d7689e80a45b465b30e2b2f62f5ca104fce509f4f89cd25b43"></a>

#### `read.context-third-party-payment-193227ea7f82#get-18`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `readRequestAuthorization` · `GET /authorization-requests/{authorizationRequestId}`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit`
- **资源绑定** `authorizationRequestId` 来自 `journey-subscribe-third-party_capture_9_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-e7363222-73e0-58e5-9a8b--e93c943349d754fbb03d6d58e44b9180189c3e9919b3d3d50df88e67a3cb6cf1--interaction-c3b5687a86bc8a99e4eab0b463f664e0cabeaf9afc2f2aa52b1aedfa22585212"></a>

### 读取资源详情

- **角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit`
- **关联任务** [服务端](tasks.md#implementation-task-38ceb2f2ffc94f52a1ec9fe86c46fb2e58c4833056c1c56654da61148216c37c) · [前端对接](tasks.md#implementation-task-70ba3482324aa46257e2103145c82e3955fac3e97f92750fd0e6178390bc64b1) · [HTTP 验收](tasks.md#implementation-task-4620b0d48e5df9bfc257d70e31213042764561fbc81957ad14ff71175a8b9091)
- **成功结果** `e7363222-73e0-58e5-9a8b-cb67942e1925` · `e7363222-73e0-58e5-9a8b-cb67942e1925.id` · `e7363222-73e0-58e5-9a8b-cb67942e1925.started_at` · `e7363222-73e0-58e5-9a8b-cb67942e1925.expired_at`

<a id="cap-read-route-read-e7363222-73e0-58e5-9a8b--e93c943349d754fbb03d6d58e44b9180189c3e9919b3d3d50df88e67a3cb6cf1--interaction-c3b5687a86bc8a99e4eab0b463f664e0cabeaf9afc2f2aa52b1aedfa22585212--8f20a0ac6974620e3a03091f4c2aead16fa251ae7a40218ea1b077d1e1894f5f"></a>

#### `read.context-third-party-payment-193227ea7f82#get-17`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `readRequestAuthorization` · `GET /authorization-requests/{authorizationRequestId}`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit`
- **资源绑定** `authorizationRequestId` 来自 `journey-subscribe-third-party_capture_9_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-f02c5b12-b7f2-5803-b37d--f3c213ff9339a5feb895ade7bea91bc68629963d884b81e85fe9eece47a127e7"></a>

## [读取资源详情](slices/cap-read-route-read-f02c5b12-b7f2-5803-b37d--f3c213ff9339a5feb895ade7bea91bc68629963d884b81e85fe9eece47a127e7.json)

<a id="cap-read-route-read-f02c5b12-b7f2-5803-b37d--f3c213ff9339a5feb895ade7bea91bc68629963d884b81e85fe9eece47a127e7--interaction-2f94ac55c51cfb15067f19bfcfc719adba1d7cfd0483ef70a3123848fcd03fdf"></a>

### 读取资源详情

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `fund-prepaid-account#request-funding`
- **关联任务** [服务端](tasks.md#implementation-task-6b14891f6bd2b43ef3ff52d322561ba653851baccd00746d3a55feb2ac312487) · [前端对接](tasks.md#implementation-task-357ab866f98aa1df06ada1151c0bf1e5aad52f76be5838003e5f7f983d517c2a) · [HTTP 验收](tasks.md#implementation-task-dcc3a382b0d25a7e3023eeff332acf1bc2f697423586a573a58e7d0fbe4d15fd)
- **成功结果** `f02c5b12-b7f2-5803-b37d-199765e738eb` · `f02c5b12-b7f2-5803-b37d-199765e738eb.id` · `f02c5b12-b7f2-5803-b37d-199765e738eb.started_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.expired_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.amount_due_minor`

<a id="cap-read-route-read-f02c5b12-b7f2-5803-b37d--f3c213ff9339a5feb895ade7bea91bc68629963d884b81e85fe9eece47a127e7--interaction-2f94ac55c51cfb15067f19bfcfc719adba1d7cfd0483ef70a3123848fcd03fdf--2e0937cc9b5489f7e509442feae271fc6c942a943f31f2c546167d83ea675107"></a>

#### `read.context-prepaid-account-8c94e6206e4b#get-12`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `readRequestPrepaidFunding` · `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **场景前置** `fund-prepaid-account#request-funding`
- **资源绑定** `prepaidFundingRequestId` 来自 `fund-prepaid-account_capture_3_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`

<a id="cap-read-route-read-f02c5b12-b7f2-5803-b37d--f3c213ff9339a5feb895ade7bea91bc68629963d884b81e85fe9eece47a127e7--interaction-e50dd7dbe21242cddba01b6c9fec5a8195d53d0b72d7e1282a93c7ecc77e6264"></a>

### 读取资源详情

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `fund-prepaid-account#request-funding`
- **关联任务** [服务端](tasks.md#implementation-task-6b14891f6bd2b43ef3ff52d322561ba653851baccd00746d3a55feb2ac312487) · [前端对接](tasks.md#implementation-task-357ab866f98aa1df06ada1151c0bf1e5aad52f76be5838003e5f7f983d517c2a) · [HTTP 验收](tasks.md#implementation-task-dcc3a382b0d25a7e3023eeff332acf1bc2f697423586a573a58e7d0fbe4d15fd)
- **成功结果** `f02c5b12-b7f2-5803-b37d-199765e738eb` · `f02c5b12-b7f2-5803-b37d-199765e738eb.id` · `f02c5b12-b7f2-5803-b37d-199765e738eb.started_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.expired_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.amount_due_minor`

<a id="cap-read-route-read-f02c5b12-b7f2-5803-b37d--f3c213ff9339a5feb895ade7bea91bc68629963d884b81e85fe9eece47a127e7--interaction-e50dd7dbe21242cddba01b6c9fec5a8195d53d0b72d7e1282a93c7ecc77e6264--f6a2aecaeff57251a9736a5458184c17535a40cfdabf8ecd6e50649ad2c27a1a"></a>

#### `read.context-prepaid-account-8c94e6206e4b#get-11`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `readRequestPrepaidFunding` · `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **场景前置** `fund-prepaid-account#request-funding`
- **资源绑定** `prepaidFundingRequestId` 来自 `fund-prepaid-account_capture_3_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`

<a id="cap-read-route-read-f0f7c376-88f8-5a70-9fd4--402f59e1595e630c39407481e43c3d65e7ef4d11211ce1c1266c6c97ad2406d5"></a>

## [读取资源详情](slices/cap-read-route-read-f0f7c376-88f8-5a70-9fd4--402f59e1595e630c39407481e43c3d65e7ef4d11211ce1c1266c6c97ad2406d5.json)

<a id="cap-read-route-read-f0f7c376-88f8-5a70-9fd4--402f59e1595e630c39407481e43c3d65e7ef4d11211ce1c1266c6c97ad2406d5--interaction-7cc29f76f82db6e12e41d2620c1d7b586c46e19c2e8afd88132755cf6c4211ac"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `monthly-author-royalty#settle-royalty`
- **关联任务** [服务端](tasks.md#implementation-task-c21e7efcc8b4865dbbe83eb9a39f22d33498ba5567b3fa159e8420d484462956) · [前端对接](tasks.md#implementation-task-c22eec678ff0881e05cbcf991d8f174d9097ac0ad39aaa673b226349fd935dce) · [HTTP 验收](tasks.md#implementation-task-826ccc90827788bde15c5ff3411544509ef345b57d6cb63375ca9e473bb40a63)
- **成功结果** `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.id` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.confirmed_at` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.paid_minor`

<a id="cap-read-route-read-f0f7c376-88f8-5a70-9fd4--402f59e1595e630c39407481e43c3d65e7ef4d11211ce1c1266c6c97ad2406d5--interaction-7cc29f76f82db6e12e41d2620c1d7b586c46e19c2e8afd88132755cf6c4211ac--fb6d27c9d745f97267a98ae0452cf32e87be06d3af223fe57de167409ef1791c"></a>

#### `read.context-author-creation-0ad5b1432534#get-5`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `readConfirmationRoyaltySettlement` · `GET /royalty-settlement-confirmations/{royaltySettlementConfirmationId}`
- **场景前置** `monthly-author-royalty#settle-royalty`
- **资源绑定** `royaltySettlementConfirmationId` 来自 `read_53_royaltySettlementConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-f0f7c376-88f8-5a70-9fd4--402f59e1595e630c39407481e43c3d65e7ef4d11211ce1c1266c6c97ad2406d5--interaction-896267babadb1819033f3b0785ce74d60ecabe83c4fdff260b8cdbae3e1b24b2"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `monthly-author-royalty#settle-royalty`
- **关联任务** [服务端](tasks.md#implementation-task-c21e7efcc8b4865dbbe83eb9a39f22d33498ba5567b3fa159e8420d484462956) · [前端对接](tasks.md#implementation-task-c22eec678ff0881e05cbcf991d8f174d9097ac0ad39aaa673b226349fd935dce) · [HTTP 验收](tasks.md#implementation-task-826ccc90827788bde15c5ff3411544509ef345b57d6cb63375ca9e473bb40a63)
- **成功结果** `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.id` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.confirmed_at` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.paid_minor`

<a id="cap-read-route-read-f0f7c376-88f8-5a70-9fd4--402f59e1595e630c39407481e43c3d65e7ef4d11211ce1c1266c6c97ad2406d5--interaction-896267babadb1819033f3b0785ce74d60ecabe83c4fdff260b8cdbae3e1b24b2--ee8b61339ef37bdb18ac5a3406137c4e8fa32755dd9e32eefb03686d063646eb"></a>

#### `read.context-author-creation-0ad5b1432534#get-6`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `readConfirmationRoyaltySettlement` · `GET /royalty-settlement-confirmations/{royaltySettlementConfirmationId}`
- **场景前置** `monthly-author-royalty#settle-royalty`
- **资源绑定** `royaltySettlementConfirmationId` 来自 `read_53_royaltySettlementConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-f7a25ae1-f192-5c1d-8968--2e3e8f339e5376c2c0bc20eb444146c743bf6156f632f3be4d9e29b90c97061f"></a>

## [读取资源详情](slices/cap-read-route-read-f7a25ae1-f192-5c1d-8968--2e3e8f339e5376c2c0bc20eb444146c743bf6156f632f3be4d9e29b90c97061f.json)

<a id="cap-read-route-read-f7a25ae1-f192-5c1d-8968--2e3e8f339e5376c2c0bc20eb444146c743bf6156f632f3be4d9e29b90c97061f--interaction-0cbb3339c7bdf73c4695ff93cd3bf9116df230075a9626499307f514de81955f"></a>

### 读取资源详情

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#goal-1`
- **关联任务** [服务端](tasks.md#implementation-task-bee00d9693dfa69edea278bb5ac671e4feb0e087670cae898038ba20ce2cd331) · [前端对接](tasks.md#implementation-task-49d83223780b7b6a6d6a0c1a3e3cc28cb72469885d249d0e48aa0321b3dc9205) · [HTTP 验收](tasks.md#implementation-task-7dc0b7cde5917b9e34212b3988cc353b92d94454784c1f517a3ceb6569565e76)
- **成功结果** `f7a25ae1-f192-5c1d-8968-8a2cde8b8131` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.id` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.started_at` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.expired_at` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.column_id` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.target_launched_chapters`

<a id="cap-read-route-read-f7a25ae1-f192-5c1d-8968--2e3e8f339e5376c2c0bc20eb444146c743bf6156f632f3be4d9e29b90c97061f--interaction-0cbb3339c7bdf73c4695ff93cd3bf9116df230075a9626499307f514de81955f--6191e474600148f8f1f1d311c79f628f52ee93fbaa50bd839406a8aa328f08a7"></a>

#### `read.context-editor-performance-8f69828a9eba#get-18`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `readRequestEditorialGoal` · `GET /editorial-goal-requests/{editorialGoalRequestId}`
- **场景前置** `editor-goal-and-weekly-review#goal-1`
- **资源绑定** `editorialGoalRequestId` 来自 `editor-goal-and-weekly-review_capture_17_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.editorial-goal-approved`

<a id="cap-read-route-read-f7a25ae1-f192-5c1d-8968--2e3e8f339e5376c2c0bc20eb444146c743bf6156f632f3be4d9e29b90c97061f--interaction-20e374da6d8c789840a5532ed21be30b1d93298efb2db1372ae21cfa0e4655fb"></a>

### 读取资源详情

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#goal-1`
- **关联任务** [服务端](tasks.md#implementation-task-bee00d9693dfa69edea278bb5ac671e4feb0e087670cae898038ba20ce2cd331) · [前端对接](tasks.md#implementation-task-49d83223780b7b6a6d6a0c1a3e3cc28cb72469885d249d0e48aa0321b3dc9205) · [HTTP 验收](tasks.md#implementation-task-7dc0b7cde5917b9e34212b3988cc353b92d94454784c1f517a3ceb6569565e76)
- **成功结果** `f7a25ae1-f192-5c1d-8968-8a2cde8b8131` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.id` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.started_at` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.expired_at` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.column_id` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.target_launched_chapters`

<a id="cap-read-route-read-f7a25ae1-f192-5c1d-8968--2e3e8f339e5376c2c0bc20eb444146c743bf6156f632f3be4d9e29b90c97061f--interaction-20e374da6d8c789840a5532ed21be30b1d93298efb2db1372ae21cfa0e4655fb--02f91bc370f7a22aa02e298feb5e78e02262b592546ef8afc61b1a69e92d50f4"></a>

#### `read.context-editor-performance-8f69828a9eba#get-17`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `readRequestEditorialGoal` · `GET /editorial-goal-requests/{editorialGoalRequestId}`
- **场景前置** `editor-goal-and-weekly-review#goal-1`
- **资源绑定** `editorialGoalRequestId` 来自 `editor-goal-and-weekly-review_capture_17_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.editorial-goal-approved`

<a id="cap-read-route-read-fb07aa2d-a591-5520-b192--76c0fa4d5b282fb583a5216fd42e77f0401cbeda097be102004e3ca7d2bc909b"></a>

## [读取资源详情](slices/cap-read-route-read-fb07aa2d-a591-5520-b192--76c0fa4d5b282fb583a5216fd42e77f0401cbeda097be102004e3ca7d2bc909b.json)

<a id="cap-read-route-read-fb07aa2d-a591-5520-b192--76c0fa4d5b282fb583a5216fd42e77f0401cbeda097be102004e3ca7d2bc909b--interaction-b7f59c29fbb0a306957fe107b0ed975afd094a2c2ab6eea8c1db4d5542165685"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `reader-discontinued-refund#request-refund`
- **关联任务** [服务端](tasks.md#implementation-task-54539d086fc0de512bdacea9354d65e41553de8d8a69ebe9eac25b1fa2c902af) · [前端对接](tasks.md#implementation-task-80e11676de6c5ded33e6dfb5e8ca583ff1b84dcab787a753931bc6b48c867d04) · [HTTP 验收](tasks.md#implementation-task-df4669eb517cf4969f2405607293e6620fdd38d262fb98378bc02f15d7a6e278)
- **成功结果** `fb07aa2d-a591-5520-b192-6e3d8ecc04ef` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.started_at` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.expired_at` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.column_id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.payment_confirmation_id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.refund_due_minor` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.reason`

<a id="cap-read-route-read-fb07aa2d-a591-5520-b192--76c0fa4d5b282fb583a5216fd42e77f0401cbeda097be102004e3ca7d2bc909b--interaction-b7f59c29fbb0a306957fe107b0ed975afd094a2c2ab6eea8c1db4d5542165685--414391ebdfd3f3f10012fffc409504fab3252f36268a416f77769d31cae06691"></a>

#### `read.context-content-subscription-1a9d32ba3c97#get-7`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `readRequestDiscontinuationRefund` · `GET /discontinuation-refund-requests/{discontinuationRefundRequestId}`
- **场景前置** `reader-discontinued-refund#request-refund`
- **资源绑定** `discontinuationRefundRequestId` 来自 `journey-discontinued-refund_capture_38_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.discontinuation-refund-breach` · `open` → `completed` · `on_emit` · `rule.discontinuation-refund-completed`

<a id="cap-read-route-read-fb07aa2d-a591-5520-b192--76c0fa4d5b282fb583a5216fd42e77f0401cbeda097be102004e3ca7d2bc909b--interaction-c57652dab506632b2b252b27988dabf38ac861fe667ba8c3e7cc494a7ee326a1"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `reader-discontinued-refund#request-refund`
- **关联任务** [服务端](tasks.md#implementation-task-54539d086fc0de512bdacea9354d65e41553de8d8a69ebe9eac25b1fa2c902af) · [前端对接](tasks.md#implementation-task-80e11676de6c5ded33e6dfb5e8ca583ff1b84dcab787a753931bc6b48c867d04) · [HTTP 验收](tasks.md#implementation-task-df4669eb517cf4969f2405607293e6620fdd38d262fb98378bc02f15d7a6e278)
- **成功结果** `fb07aa2d-a591-5520-b192-6e3d8ecc04ef` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.started_at` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.expired_at` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.column_id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.payment_confirmation_id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.refund_due_minor` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.reason`

<a id="cap-read-route-read-fb07aa2d-a591-5520-b192--76c0fa4d5b282fb583a5216fd42e77f0401cbeda097be102004e3ca7d2bc909b--interaction-c57652dab506632b2b252b27988dabf38ac861fe667ba8c3e7cc494a7ee326a1--696d1547ea23cce7742fd7803c1cf05db61b2c745cafe7d3781e044094b5c3fd"></a>

#### `read.context-content-subscription-1a9d32ba3c97#get-8`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `readRequestDiscontinuationRefund` · `GET /discontinuation-refund-requests/{discontinuationRefundRequestId}`
- **场景前置** `reader-discontinued-refund#request-refund`
- **资源绑定** `discontinuationRefundRequestId` 来自 `journey-discontinued-refund_capture_38_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.discontinuation-refund-breach` · `open` → `completed` · `on_emit` · `rule.discontinuation-refund-completed`

<a id="cap-read-route-read-fb3a4778-e8bc-5d25-b693--05035ccef687ba1ee114dc3c2341207a080458dfef089e8e1e4cef9608469736"></a>

## [读取资源详情](slices/cap-read-route-read-fb3a4778-e8bc-5d25-b693--05035ccef687ba1ee114dc3c2341207a080458dfef089e8e1e4cef9608469736.json)

<a id="cap-read-route-read-fb3a4778-e8bc-5d25-b693--05035ccef687ba1ee114dc3c2341207a080458dfef089e8e1e4cef9608469736--interaction-347c298c8cd21ebbd10581428b700cfcd15a0ed87452867f7802f1b1d1c62ce4"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `editorial-manuscript-delivery#deliver-ch1`
- **关联任务** [服务端](tasks.md#implementation-task-dfeb6ed2e82bb606accc4a88a3ef797801b3088e9644358a7ec93b460c8ae721) · [前端对接](tasks.md#implementation-task-355a2f99bf83c754bc8ce859b20989cfba95590a9114ec3a42f9437053bf625d) · [HTTP 验收](tasks.md#implementation-task-31a129767ee55a2a497939a4c0fbcdba46d9cb0bee1f385a06de34a071907208)
- **成功结果** `fb3a4778-e8bc-5d25-b693-347e8cf0fbee` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.confirmed_at` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_index`

<a id="cap-read-route-read-fb3a4778-e8bc-5d25-b693--05035ccef687ba1ee114dc3c2341207a080458dfef089e8e1e4cef9608469736--interaction-347c298c8cd21ebbd10581428b700cfcd15a0ed87452867f7802f1b1d1c62ce4--de27656c8b50f285f3119969bcbbc77b0b14a1c56791d40cf5aa8f4b95b727f5"></a>

#### `read.context-author-creation-4b3b04265360#get-8`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `readConfirmationManuscriptDelivery` · `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **场景前置** `editorial-manuscript-delivery#deliver-ch1`
- **资源绑定** `manuscriptDeliveryConfirmationId` 来自 `read_8_manuscriptDeliveryConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-fb3a4778-e8bc-5d25-b693--05035ccef687ba1ee114dc3c2341207a080458dfef089e8e1e4cef9608469736--interaction-46d034c888fdaf225924774603003b5dc30d7630fe700427d28209064b4cebf4"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `editorial-manuscript-delivery#deliver-ch1`
- **关联任务** [服务端](tasks.md#implementation-task-dfeb6ed2e82bb606accc4a88a3ef797801b3088e9644358a7ec93b460c8ae721) · [前端对接](tasks.md#implementation-task-355a2f99bf83c754bc8ce859b20989cfba95590a9114ec3a42f9437053bf625d) · [HTTP 验收](tasks.md#implementation-task-31a129767ee55a2a497939a4c0fbcdba46d9cb0bee1f385a06de34a071907208)
- **成功结果** `fb3a4778-e8bc-5d25-b693-347e8cf0fbee` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.confirmed_at` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_index`

<a id="cap-read-route-read-fb3a4778-e8bc-5d25-b693--05035ccef687ba1ee114dc3c2341207a080458dfef089e8e1e4cef9608469736--interaction-46d034c888fdaf225924774603003b5dc30d7630fe700427d28209064b4cebf4--2c7cf73ee6780174862c3297d10cf0c92fc87fe8f12582eec23da67151aa0a6d"></a>

#### `read.context-author-creation-4b3b04265360#get-7`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `readConfirmationManuscriptDelivery` · `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **场景前置** `editorial-manuscript-delivery#deliver-ch1`
- **资源绑定** `manuscriptDeliveryConfirmationId` 来自 `read_8_manuscriptDeliveryConfirmationId`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-1066129f-0bbb-5624--160928b12bbee6782216b0f459debfd78d97ea3de878630647b6f5cb452b1f92"></a>

## [读取资源详情](slices/cap-read-route-read-from-1066129f-0bbb-5624--160928b12bbee6782216b0f459debfd78d97ea3de878630647b6f5cb452b1f92.json)

<a id="cap-read-route-read-from-1066129f-0bbb-5624--160928b12bbee6782216b0f459debfd78d97ea3de878630647b6f5cb452b1f92--interaction-83e0d416d54b0910fab60acb415c6f88fb4836bdbff124e30257f1b985f8cf09"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-2c912a14a6769cb8ed42665499b2e3c514a19f39e7231ba1ad22f9a5da63d734) · [前端对接](tasks.md#implementation-task-af795dc9d4457f75415155df9f4dd773a3a92781878bde050b624ba531d0e746) · [HTTP 验收](tasks.md#implementation-task-713aace00e4424f920244a61c26d5864ef5f9069c9f05ca8211a91876c0d1d40)
- **成功结果** `7b1dff83-be05-5a2d-a2a7-732b34b52992` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.confirmed_at` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.receipt_id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.paid_minor`

<a id="cap-read-route-read-from-1066129f-0bbb-5624--160928b12bbee6782216b0f459debfd78d97ea3de878630647b6f5cb452b1f92--interaction-83e0d416d54b0910fab60acb415c6f88fb4836bdbff124e30257f1b985f8cf09--3474a5bf07fcc3fec6e9dcd461df401bd6727b67db6ace239d95d602901ccb63"></a>

#### `read.context-content-subscription-7a9541634335#get-10`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `read-from-request.subscription-paymentConfirmationSubscriptionPayment` · `GET /subscriptions/{contractId}/subscription-payment/confirmation`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-1066129f-0bbb-5624--160928b12bbee6782216b0f459debfd78d97ea3de878630647b6f5cb452b1f92--interaction-961839351c6fa3577826cea718b9ca154c62eaf35e472356fb4374d1561b69b1"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-2c912a14a6769cb8ed42665499b2e3c514a19f39e7231ba1ad22f9a5da63d734) · [前端对接](tasks.md#implementation-task-af795dc9d4457f75415155df9f4dd773a3a92781878bde050b624ba531d0e746) · [HTTP 验收](tasks.md#implementation-task-713aace00e4424f920244a61c26d5864ef5f9069c9f05ca8211a91876c0d1d40)
- **成功结果** `7b1dff83-be05-5a2d-a2a7-732b34b52992` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.confirmed_at` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.receipt_id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.paid_minor`

<a id="cap-read-route-read-from-1066129f-0bbb-5624--160928b12bbee6782216b0f459debfd78d97ea3de878630647b6f5cb452b1f92--interaction-961839351c6fa3577826cea718b9ca154c62eaf35e472356fb4374d1561b69b1--31d06c91b41bbc7b55b291c21c230955d22fc570ee7ba3c95c25dcf5773000f2"></a>

#### `read.context-content-subscription-7a9541634335#get-9`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `read-from-request.subscription-paymentConfirmationSubscriptionPayment` · `GET /subscriptions/{contractId}/subscription-payment/confirmation`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-28c0dc90-fa64-5e31--99f560777ee95daca39347a6fd06131817750896dcf16d8181ab6bb666f09255"></a>

## [读取资源详情](slices/cap-read-route-read-from-28c0dc90-fa64-5e31--99f560777ee95daca39347a6fd06131817750896dcf16d8181ab6bb666f09255.json)

<a id="cap-read-route-read-from-28c0dc90-fa64-5e31--99f560777ee95daca39347a6fd06131817750896dcf16d8181ab6bb666f09255--interaction-93f07eccff6b8c06447e1e6b3e059463cbc5b9ec713d281a6563ac5b9cc5b51f"></a>

### 读取资源详情

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`
- **关联任务** [服务端](tasks.md#implementation-task-9e21d2c2405d23325c95e38ae978986026f2b5a657163e5e8dc3616f2d4ca42e) · [前端对接](tasks.md#implementation-task-091644acf7598575602a99cd98f22c27de77dc48d183167c7ea79cd7da9ab01c) · [HTTP 验收](tasks.md#implementation-task-c1f05e5db2831eeb4ce5d6c8f13a0fb2a5369c995e0f6b1dafc8783639d642d5)
- **成功结果** `61987c58-6813-585f-ab09-e5cff42129f3` · `61987c58-6813-585f-ab09-e5cff42129f3.id` · `61987c58-6813-585f-ab09-e5cff42129f3.confirmed_at` · `61987c58-6813-585f-ab09-e5cff42129f3.bill_id` · `61987c58-6813-585f-ab09-e5cff42129f3.paid_minor`

<a id="cap-read-route-read-from-28c0dc90-fa64-5e31--99f560777ee95daca39347a6fd06131817750896dcf16d8181ab6bb666f09255--interaction-93f07eccff6b8c06447e1e6b3e059463cbc5b9ec713d281a6563ac5b9cc5b51f--161769b15fa864a8961ce2b187a76d84c4da3ff91a2236ac5cf18ae6e1353e55"></a>

#### `read.context-prepaid-account-7a9541634335#get-3`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `read-from-request.prepaid-deductionConfirmationPrepaidDeduction` · `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}/confirmation`
- **场景前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`
- **资源绑定** `prepaidDeductionRequestId` 来自 `journey-subscribe-prepaid_capture_13_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-28c0dc90-fa64-5e31--99f560777ee95daca39347a6fd06131817750896dcf16d8181ab6bb666f09255--interaction-9af7ce4456b7aeafbdaa22c405a00fa539911ed32542629b4eef9ae12e4cdf31"></a>

### 读取资源详情

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`
- **关联任务** [服务端](tasks.md#implementation-task-9e21d2c2405d23325c95e38ae978986026f2b5a657163e5e8dc3616f2d4ca42e) · [前端对接](tasks.md#implementation-task-091644acf7598575602a99cd98f22c27de77dc48d183167c7ea79cd7da9ab01c) · [HTTP 验收](tasks.md#implementation-task-c1f05e5db2831eeb4ce5d6c8f13a0fb2a5369c995e0f6b1dafc8783639d642d5)
- **成功结果** `61987c58-6813-585f-ab09-e5cff42129f3` · `61987c58-6813-585f-ab09-e5cff42129f3.id` · `61987c58-6813-585f-ab09-e5cff42129f3.confirmed_at` · `61987c58-6813-585f-ab09-e5cff42129f3.bill_id` · `61987c58-6813-585f-ab09-e5cff42129f3.paid_minor`

<a id="cap-read-route-read-from-28c0dc90-fa64-5e31--99f560777ee95daca39347a6fd06131817750896dcf16d8181ab6bb666f09255--interaction-9af7ce4456b7aeafbdaa22c405a00fa539911ed32542629b4eef9ae12e4cdf31--1283e5d7dbe95edd4c6d9a95f01a29d7983d21aaa906b9bd8032c7e75e73504e"></a>

#### `read.context-prepaid-account-7a9541634335#get-4`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `read-from-request.prepaid-deductionConfirmationPrepaidDeduction` · `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}/confirmation`
- **场景前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`
- **资源绑定** `prepaidDeductionRequestId` 来自 `journey-subscribe-prepaid_capture_13_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-2fcaefe7-857a-5c2c--28db861e31f4ae57ae3f955a51db78d97f9c6b9343b5765690261bff9a05c2ab"></a>

## [读取资源详情](slices/cap-read-route-read-from-2fcaefe7-857a-5c2c--28db861e31f4ae57ae3f955a51db78d97f9c6b9343b5765690261bff9a05c2ab.json)

<a id="cap-read-route-read-from-2fcaefe7-857a-5c2c--28db861e31f4ae57ae3f955a51db78d97f9c6b9343b5765690261bff9a05c2ab--interaction-9e640f9fb488272b5c70a7b7fbbe55dbdd4e97179ae54cd6e3532b98883cb5a7"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#pay-advance` · `author-contract-onboarding#sign-author`
- **关联任务** [服务端](tasks.md#implementation-task-ff4ca067087e3c7e90703775eb371eb84e8cb30739a24112c1467a23f5a70eb8) · [前端对接](tasks.md#implementation-task-abeb2cbb1bf85e6fc374070f9448f1ddd6ce2e2c6ac6617b6100605cdf115d04) · [HTTP 验收](tasks.md#implementation-task-79b49fbc1a6d13743778f909b468e451056fb03f14a9210a097571e2a5f73224)
- **成功结果** `052d19e6-cf20-5983-b576-c86b86b5be5d` · `052d19e6-cf20-5983-b576-c86b86b5be5d.id` · `052d19e6-cf20-5983-b576-c86b86b5be5d.confirmed_at` · `052d19e6-cf20-5983-b576-c86b86b5be5d.paid_minor`

<a id="cap-read-route-read-from-2fcaefe7-857a-5c2c--28db861e31f4ae57ae3f955a51db78d97f9c6b9343b5765690261bff9a05c2ab--interaction-9e640f9fb488272b5c70a7b7fbbe55dbdd4e97179ae54cd6e3532b98883cb5a7--ae8be318444a5491049e7494d46da5fc0cb40ac06f3331e2ef62857b73ae0c0d"></a>

#### `read.context-author-creation-24691ca224a3#get-4`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `read-from-request.advance-paymentConfirmationAdvancePayment` · `GET /author-creations/{contractId}/advance-payment/confirmation`
- **场景前置** `author-contract-onboarding#pay-advance` · `author-contract-onboarding#sign-author`
- **资源绑定** `contractId` 来自 `author-contract-onboarding_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-2fcaefe7-857a-5c2c--28db861e31f4ae57ae3f955a51db78d97f9c6b9343b5765690261bff9a05c2ab--interaction-e2f47577a31699a06eb0efacce8ee31ad65f26548ffcfb7807d0a8a0b8beecde"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#pay-advance` · `author-contract-onboarding#sign-author`
- **关联任务** [服务端](tasks.md#implementation-task-ff4ca067087e3c7e90703775eb371eb84e8cb30739a24112c1467a23f5a70eb8) · [前端对接](tasks.md#implementation-task-abeb2cbb1bf85e6fc374070f9448f1ddd6ce2e2c6ac6617b6100605cdf115d04) · [HTTP 验收](tasks.md#implementation-task-79b49fbc1a6d13743778f909b468e451056fb03f14a9210a097571e2a5f73224)
- **成功结果** `052d19e6-cf20-5983-b576-c86b86b5be5d` · `052d19e6-cf20-5983-b576-c86b86b5be5d.id` · `052d19e6-cf20-5983-b576-c86b86b5be5d.confirmed_at` · `052d19e6-cf20-5983-b576-c86b86b5be5d.paid_minor`

<a id="cap-read-route-read-from-2fcaefe7-857a-5c2c--28db861e31f4ae57ae3f955a51db78d97f9c6b9343b5765690261bff9a05c2ab--interaction-e2f47577a31699a06eb0efacce8ee31ad65f26548ffcfb7807d0a8a0b8beecde--0f804095bddb36c41bcbf53c3778215495fc7a1c386df5f4e1527da6082aac95"></a>

#### `read.context-author-creation-24691ca224a3#get-3`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `read-from-request.advance-paymentConfirmationAdvancePayment` · `GET /author-creations/{contractId}/advance-payment/confirmation`
- **场景前置** `author-contract-onboarding#pay-advance` · `author-contract-onboarding#sign-author`
- **资源绑定** `contractId` 来自 `author-contract-onboarding_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-33aba223-16cb-5551--43a968682a682b8cf641e8f1dda433a7bb6f11c07cbfc90a0e71987e761831d5"></a>

## [读取资源详情](slices/cap-read-route-read-from-33aba223-16cb-5551--43a968682a682b8cf641e8f1dda433a7bb6f11c07cbfc90a0e71987e761831d5.json)

<a id="cap-read-route-read-from-33aba223-16cb-5551--43a968682a682b8cf641e8f1dda433a7bb6f11c07cbfc90a0e71987e761831d5--interaction-307f386da9f66e44c2c878d1b9468a42e867e04e01ca6a761950006464775a8a"></a>

### 读取资源详情

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **关联任务** [服务端](tasks.md#implementation-task-ea98f48e3944e741a54e9f3d7cb501d79c8cc04427766b5745897a4824212905) · [前端对接](tasks.md#implementation-task-dcf920237e5203eb698ee76609e04b4dcdab12c69e3a9c9a371f496339f9c4b2) · [HTTP 验收](tasks.md#implementation-task-4116438eaf8191581bfb6bbaa81d22e11c62666009ef32b4f9b7480f9fe1c023)
- **成功结果** `e7363222-73e0-58e5-9a8b-cb67942e1925` · `e7363222-73e0-58e5-9a8b-cb67942e1925.id` · `e7363222-73e0-58e5-9a8b-cb67942e1925.started_at` · `e7363222-73e0-58e5-9a8b-cb67942e1925.expired_at`

<a id="cap-read-route-read-from-33aba223-16cb-5551--43a968682a682b8cf641e8f1dda433a7bb6f11c07cbfc90a0e71987e761831d5--interaction-307f386da9f66e44c2c878d1b9468a42e867e04e01ca6a761950006464775a8a--339835bf183b54c06efda73935163b382e1842fafb4841617f4ed830c51a9841"></a>

#### `read.context-third-party-payment-193227ea7f82#get-4`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `read-from-contract.payment-mandateRequestAuthorization` · `GET /payment-mandates/{contractId}/authorization`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-33aba223-16cb-5551--43a968682a682b8cf641e8f1dda433a7bb6f11c07cbfc90a0e71987e761831d5--interaction-5dd7901c22c73e4a556f965880282abec53db7ebd08fa08ac5bd7f8ae02987ec"></a>

### 读取资源详情

- **角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **关联任务** [服务端](tasks.md#implementation-task-ea98f48e3944e741a54e9f3d7cb501d79c8cc04427766b5745897a4824212905) · [前端对接](tasks.md#implementation-task-dcf920237e5203eb698ee76609e04b4dcdab12c69e3a9c9a371f496339f9c4b2) · [HTTP 验收](tasks.md#implementation-task-4116438eaf8191581bfb6bbaa81d22e11c62666009ef32b4f9b7480f9fe1c023)
- **成功结果** `e7363222-73e0-58e5-9a8b-cb67942e1925` · `e7363222-73e0-58e5-9a8b-cb67942e1925.id` · `e7363222-73e0-58e5-9a8b-cb67942e1925.started_at` · `e7363222-73e0-58e5-9a8b-cb67942e1925.expired_at`

<a id="cap-read-route-read-from-33aba223-16cb-5551--43a968682a682b8cf641e8f1dda433a7bb6f11c07cbfc90a0e71987e761831d5--interaction-5dd7901c22c73e4a556f965880282abec53db7ebd08fa08ac5bd7f8ae02987ec--aadfd750bf463adfe6d71a73baf24c958b24050a8dee1cf67344f73693aba48f"></a>

#### `read.context-third-party-payment-193227ea7f82#get-3`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `read-from-contract.payment-mandateRequestAuthorization` · `GET /payment-mandates/{contractId}/authorization`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-33aba223-16cb-5551--8e2e48a1a7e240e6d661dd9c65ccbfe984a42a8dc9d96de2fa38ba344304976c"></a>

## [读取资源详情](slices/cap-read-route-read-from-33aba223-16cb-5551--8e2e48a1a7e240e6d661dd9c65ccbfe984a42a8dc9d96de2fa38ba344304976c.json)

<a id="cap-read-route-read-from-33aba223-16cb-5551--8e2e48a1a7e240e6d661dd9c65ccbfe984a42a8dc9d96de2fa38ba344304976c--interaction-13b44c0273b6524ff129b3e3e649347577d871ff36d4af8becf191f1d5066c5f"></a>

### 读取资源详情

- **角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **关联任务** [服务端](tasks.md#implementation-task-93c37fe5b2d482ff4563d4dea11f6c0b159ae66a3365beacfaef960ec3d22c14) · [前端对接](tasks.md#implementation-task-50250601df5c9061fab2db7acf56dfcf95851cb2ca115ac0bfad650851fdf441) · [HTTP 验收](tasks.md#implementation-task-bc5eaa72565d1db75cf211fa3d8eb52322908d8871d94545090ad0e8615b9439)
- **成功结果** `d2fdd125-dc52-5365-ac87-3d09eee11e88` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.id` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.started_at` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.expired_at`

<a id="cap-read-route-read-from-33aba223-16cb-5551--8e2e48a1a7e240e6d661dd9c65ccbfe984a42a8dc9d96de2fa38ba344304976c--interaction-13b44c0273b6524ff129b3e3e649347577d871ff36d4af8becf191f1d5066c5f--685a0957415c7fd303570961cf0548221e9e85e1bb5744b54772049d84e232bf"></a>

#### `read.context-third-party-payment-193227ea7f82#get-5`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `read-from-contract.payment-mandateRequestTransfer` · `GET /payment-mandates/{contractId}/transfer`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-33aba223-16cb-5551--8e2e48a1a7e240e6d661dd9c65ccbfe984a42a8dc9d96de2fa38ba344304976c--interaction-a214088f0a9d7bed5cbdc43e1a42961af8e0e50e86c3b015bbfdea12e1f245e2"></a>

### 读取资源详情

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **关联任务** [服务端](tasks.md#implementation-task-93c37fe5b2d482ff4563d4dea11f6c0b159ae66a3365beacfaef960ec3d22c14) · [前端对接](tasks.md#implementation-task-50250601df5c9061fab2db7acf56dfcf95851cb2ca115ac0bfad650851fdf441) · [HTTP 验收](tasks.md#implementation-task-bc5eaa72565d1db75cf211fa3d8eb52322908d8871d94545090ad0e8615b9439)
- **成功结果** `d2fdd125-dc52-5365-ac87-3d09eee11e88` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.id` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.started_at` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.expired_at`

<a id="cap-read-route-read-from-33aba223-16cb-5551--8e2e48a1a7e240e6d661dd9c65ccbfe984a42a8dc9d96de2fa38ba344304976c--interaction-a214088f0a9d7bed5cbdc43e1a42961af8e0e50e86c3b015bbfdea12e1f245e2--c3373cb7f5806da6c50eb7ce86c87b0611caa0c819ec351e424e6ee39d77fcca"></a>

#### `read.context-third-party-payment-193227ea7f82#get-6`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `read-from-contract.payment-mandateRequestTransfer` · `GET /payment-mandates/{contractId}/transfer`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-43924237-1329-5945--4da115c26c17ff7fb82e0eb351fc319d92edec3c1003c639994476d34c090e0f"></a>

## [读取资源详情](slices/cap-read-route-read-from-43924237-1329-5945--4da115c26c17ff7fb82e0eb351fc319d92edec3c1003c639994476d34c090e0f.json)

<a id="cap-read-route-read-from-43924237-1329-5945--4da115c26c17ff7fb82e0eb351fc319d92edec3c1003c639994476d34c090e0f--interaction-5e8e942ffeb9857a0f7b5370ccee252b849e0499295265d421cb2f1577fcbea0"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-breach-penalty#breach-penalty-paid` · `author-breach-penalty#breach-penalty`
- **关联任务** [服务端](tasks.md#implementation-task-5bf3e0c9d45bc7afe3eeba7df30a9af31c16b3748c2bf1fa942e0e163defcfab) · [前端对接](tasks.md#implementation-task-4fe8e1d64bfa5f151f6f29c25e4495003c1ede7eba149d8da3738ec6375f9a5a) · [HTTP 验收](tasks.md#implementation-task-49b750d16475fb693fd45807e0ed4c5bc1e13959722969cb5e2dcf5828324a79)
- **成功结果** `86de5e6b-ae2b-5598-b526-6dd50f93f300` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.id` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.confirmed_at` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.paid_minor`

<a id="cap-read-route-read-from-43924237-1329-5945--4da115c26c17ff7fb82e0eb351fc319d92edec3c1003c639994476d34c090e0f--interaction-5e8e942ffeb9857a0f7b5370ccee252b849e0499295265d421cb2f1577fcbea0--27166396935b28ee1030af8b6917594cbc71e0a7c8340c51b0958402517a68c0"></a>

#### `read.context-author-creation-e9e119e0688f#get-2`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `read-from-request.author-breach-penaltyConfirmationAuthorBreachPenalty` · `GET /author-breach-penalty-requests/{authorBreachPenaltyRequestId}/confirmation`
- **场景前置** `author-breach-penalty#breach-penalty-paid` · `author-breach-penalty#breach-penalty`
- **资源绑定** `authorBreachPenaltyRequestId` 来自 `author-breach-penalty_capture_17_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-43924237-1329-5945--4da115c26c17ff7fb82e0eb351fc319d92edec3c1003c639994476d34c090e0f--interaction-74cc7c75b703c8272014b66d458a3f79ab4c61a53728e4e798ad57e12f060482"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-breach-penalty#breach-penalty-paid` · `author-breach-penalty#breach-penalty`
- **关联任务** [服务端](tasks.md#implementation-task-5bf3e0c9d45bc7afe3eeba7df30a9af31c16b3748c2bf1fa942e0e163defcfab) · [前端对接](tasks.md#implementation-task-4fe8e1d64bfa5f151f6f29c25e4495003c1ede7eba149d8da3738ec6375f9a5a) · [HTTP 验收](tasks.md#implementation-task-49b750d16475fb693fd45807e0ed4c5bc1e13959722969cb5e2dcf5828324a79)
- **成功结果** `86de5e6b-ae2b-5598-b526-6dd50f93f300` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.id` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.confirmed_at` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.paid_minor`

<a id="cap-read-route-read-from-43924237-1329-5945--4da115c26c17ff7fb82e0eb351fc319d92edec3c1003c639994476d34c090e0f--interaction-74cc7c75b703c8272014b66d458a3f79ab4c61a53728e4e798ad57e12f060482--ba8522298fb7e3422d872d7e34278bdb0f26446c8d1b541e6fcb31031cb0b096"></a>

#### `read.context-author-creation-e9e119e0688f#get-1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `read-from-request.author-breach-penaltyConfirmationAuthorBreachPenalty` · `GET /author-breach-penalty-requests/{authorBreachPenaltyRequestId}/confirmation`
- **场景前置** `author-breach-penalty#breach-penalty-paid` · `author-breach-penalty#breach-penalty`
- **资源绑定** `authorBreachPenaltyRequestId` 来自 `author-breach-penalty_capture_17_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-55c6a003-2eeb-5e1d--1a117c985c153fca9d6154e31646d04b13281d88f6282da37ed30be0e2b2502d"></a>

## [读取资源详情](slices/cap-read-route-read-from-55c6a003-2eeb-5e1d--1a117c985c153fca9d6154e31646d04b13281d88f6282da37ed30be0e2b2502d.json)

<a id="cap-read-route-read-from-55c6a003-2eeb-5e1d--1a117c985c153fca9d6154e31646d04b13281d88f6282da37ed30be0e2b2502d--interaction-2bb77da9b3cb4f65d87990da529ce28646a53d9a29cd8b360aad94f329e09924"></a>

### 读取资源详情

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#weekly-review-confirm` · `editor-goal-and-weekly-review#weekly-review-req`
- **关联任务** [服务端](tasks.md#implementation-task-f8fe771a92280a7e2d8c82a5c16a0846405c345b3fb1d38595cb506a60967cb5) · [前端对接](tasks.md#implementation-task-b1339fb0fc3542f51759fa37e8a211698512e68252b49212047f0f26244dbe09) · [HTTP 验收](tasks.md#implementation-task-168b24240ebc69b5317a13e72df6196a50f1db043d7df73c7c7f4eb8cdc66d43)
- **成功结果** `0c59e394-a1a0-5266-b903-f0798371dfb1` · `0c59e394-a1a0-5266-b903-f0798371dfb1.id` · `0c59e394-a1a0-5266-b903-f0798371dfb1.confirmed_at` · `0c59e394-a1a0-5266-b903-f0798371dfb1.verified_chapters_count` · `0c59e394-a1a0-5266-b903-f0798371dfb1.on_track`

<a id="cap-read-route-read-from-55c6a003-2eeb-5e1d--1a117c985c153fca9d6154e31646d04b13281d88f6282da37ed30be0e2b2502d--interaction-2bb77da9b3cb4f65d87990da529ce28646a53d9a29cd8b360aad94f329e09924--dbb0717ee1d84c149f39e94c273edd0a178299693e09941289a097776557bfdc"></a>

#### `read.context-editor-performance-8f69828a9eba#get-10`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `read-from-request.weekly-reviewConfirmationWeeklyReview` · `GET /weekly-review-requests/{weeklyReviewRequestId}/confirmation`
- **场景前置** `editor-goal-and-weekly-review#weekly-review-confirm` · `editor-goal-and-weekly-review#weekly-review-req`
- **资源绑定** `weeklyReviewRequestId` 来自 `editor-goal-and-weekly-review_capture_25_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-55c6a003-2eeb-5e1d--1a117c985c153fca9d6154e31646d04b13281d88f6282da37ed30be0e2b2502d--interaction-423fb981f2f1cbbcea42b2a79b2b8564ca9d703ac5be2c697c5367e2816a90dd"></a>

### 读取资源详情

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#weekly-review-confirm` · `editor-goal-and-weekly-review#weekly-review-req`
- **关联任务** [服务端](tasks.md#implementation-task-f8fe771a92280a7e2d8c82a5c16a0846405c345b3fb1d38595cb506a60967cb5) · [前端对接](tasks.md#implementation-task-b1339fb0fc3542f51759fa37e8a211698512e68252b49212047f0f26244dbe09) · [HTTP 验收](tasks.md#implementation-task-168b24240ebc69b5317a13e72df6196a50f1db043d7df73c7c7f4eb8cdc66d43)
- **成功结果** `0c59e394-a1a0-5266-b903-f0798371dfb1` · `0c59e394-a1a0-5266-b903-f0798371dfb1.id` · `0c59e394-a1a0-5266-b903-f0798371dfb1.confirmed_at` · `0c59e394-a1a0-5266-b903-f0798371dfb1.verified_chapters_count` · `0c59e394-a1a0-5266-b903-f0798371dfb1.on_track`

<a id="cap-read-route-read-from-55c6a003-2eeb-5e1d--1a117c985c153fca9d6154e31646d04b13281d88f6282da37ed30be0e2b2502d--interaction-423fb981f2f1cbbcea42b2a79b2b8564ca9d703ac5be2c697c5367e2816a90dd--33406ac86d84d16a744f473a9095c5ddf982ba5fb286b4754d2a3f0647dd6202"></a>

#### `read.context-editor-performance-8f69828a9eba#get-9`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `read-from-request.weekly-reviewConfirmationWeeklyReview` · `GET /weekly-review-requests/{weeklyReviewRequestId}/confirmation`
- **场景前置** `editor-goal-and-weekly-review#weekly-review-confirm` · `editor-goal-and-weekly-review#weekly-review-req`
- **资源绑定** `weeklyReviewRequestId` 来自 `editor-goal-and-weekly-review_capture_25_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-6984198f-a156-5ee1--685b1d9fd5f8b5ebd3b5e45824a5a151620df28c76bcd1ee7ac35dffac08fd85"></a>

## [读取资源详情](slices/cap-read-route-read-from-6984198f-a156-5ee1--685b1d9fd5f8b5ebd3b5e45824a5a151620df28c76bcd1ee7ac35dffac08fd85.json)

<a id="cap-read-route-read-from-6984198f-a156-5ee1--685b1d9fd5f8b5ebd3b5e45824a5a151620df28c76bcd1ee7ac35dffac08fd85--interaction-79aea9c91c7ad91779dcd8f50e664105a1b26be89c58ab6f5e29c49f80170d44"></a>

### 读取资源详情

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `fund-prepaid-account#request-funding` · `fund-prepaid-account#open-account`
- **关联任务** [服务端](tasks.md#implementation-task-50c6e27df0b85e8a97bc0a7fa9361ead6a3805268e461daf264a7472e4f5e1ba) · [前端对接](tasks.md#implementation-task-c26b45096267eb92e95bd055eb144019366008d3eccf0c876cd7087aedd80dcb) · [HTTP 验收](tasks.md#implementation-task-9673511b4c9a0f1d1582e1f78f35a636bab5fde63df4b6a56481f69436090794)
- **成功结果** `f02c5b12-b7f2-5803-b37d-199765e738eb` · `f02c5b12-b7f2-5803-b37d-199765e738eb.id` · `f02c5b12-b7f2-5803-b37d-199765e738eb.started_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.expired_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.amount_due_minor`

<a id="cap-read-route-read-from-6984198f-a156-5ee1--685b1d9fd5f8b5ebd3b5e45824a5a151620df28c76bcd1ee7ac35dffac08fd85--interaction-79aea9c91c7ad91779dcd8f50e664105a1b26be89c58ab6f5e29c49f80170d44--cd6d914e4e66c6cf34acc2e0fe0403a0b3e653751f0bd0b672b8bea0ba83c157"></a>

#### `read.context-prepaid-account-8c94e6206e4b#get-4`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `read-from-contract.prepaid-accountRequestPrepaidFunding` · `GET /prepaid-accounts/{contractId}/prepaid-funding`
- **场景前置** `fund-prepaid-account#request-funding` · `fund-prepaid-account#open-account`
- **资源绑定** `contractId` 来自 `fund-prepaid-account_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`

<a id="cap-read-route-read-from-6984198f-a156-5ee1--685b1d9fd5f8b5ebd3b5e45824a5a151620df28c76bcd1ee7ac35dffac08fd85--interaction-f72926f5a70e61ff384c8797b36e73b91846b933aae774c9a730ffe7a693c84f"></a>

### 读取资源详情

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `fund-prepaid-account#request-funding` · `fund-prepaid-account#open-account`
- **关联任务** [服务端](tasks.md#implementation-task-50c6e27df0b85e8a97bc0a7fa9361ead6a3805268e461daf264a7472e4f5e1ba) · [前端对接](tasks.md#implementation-task-c26b45096267eb92e95bd055eb144019366008d3eccf0c876cd7087aedd80dcb) · [HTTP 验收](tasks.md#implementation-task-9673511b4c9a0f1d1582e1f78f35a636bab5fde63df4b6a56481f69436090794)
- **成功结果** `f02c5b12-b7f2-5803-b37d-199765e738eb` · `f02c5b12-b7f2-5803-b37d-199765e738eb.id` · `f02c5b12-b7f2-5803-b37d-199765e738eb.started_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.expired_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.amount_due_minor`

<a id="cap-read-route-read-from-6984198f-a156-5ee1--685b1d9fd5f8b5ebd3b5e45824a5a151620df28c76bcd1ee7ac35dffac08fd85--interaction-f72926f5a70e61ff384c8797b36e73b91846b933aae774c9a730ffe7a693c84f--fb50ee0ffcb9bc9392f01e8cab05ce7f35709febba95c8bfbff22ffc6926f1a4"></a>

#### `read.context-prepaid-account-8c94e6206e4b#get-3`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `read-from-contract.prepaid-accountRequestPrepaidFunding` · `GET /prepaid-accounts/{contractId}/prepaid-funding`
- **场景前置** `fund-prepaid-account#request-funding` · `fund-prepaid-account#open-account`
- **资源绑定** `contractId` 来自 `fund-prepaid-account_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--2f12a04b09d4dbd7812b463ecb7cbb253e00eff84eda291620227852b2223fe4"></a>

## [读取资源详情](slices/cap-read-route-read-from-84ada3a1-7c62-58ac--2f12a04b09d4dbd7812b463ecb7cbb253e00eff84eda291620227852b2223fe4.json)

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--2f12a04b09d4dbd7812b463ecb7cbb253e00eff84eda291620227852b2223fe4--interaction-28c8dae63a77d35aca9e8bba67cfb8d677acf1ede11a79b201486ea760bda781"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-34d410784c792b978ed4df6e17d26f91008a2601858d3fcc0e8c223d4b57b94d) · [前端对接](tasks.md#implementation-task-553f0ff7645a9c11e74143e5f41e93409fc2bd4f2fb19914a512fcff3e4b56ca) · [HTTP 验收](tasks.md#implementation-task-cd82d6a8a10cc238a82ba0540d2d55a5a74d1624b60140d0a8f13f5aa19c3ba2)
- **成功结果** `fb07aa2d-a591-5520-b192-6e3d8ecc04ef` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.started_at` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.expired_at` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.column_id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.payment_confirmation_id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.refund_due_minor` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.reason`

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--2f12a04b09d4dbd7812b463ecb7cbb253e00eff84eda291620227852b2223fe4--interaction-28c8dae63a77d35aca9e8bba67cfb8d677acf1ede11a79b201486ea760bda781--110df3535a0dfb539c7b94aac6163fb171463dc03c0929d9d1f3513a08dbe871"></a>

#### `read.context-content-subscription-1a9d32ba3c97#get-2`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `read-from-contract.subscriptionRequestDiscontinuationRefund` · `GET /subscriptions/{contractId}/discontinuation-refund`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.discontinuation-refund-breach` · `open` → `completed` · `on_emit` · `rule.discontinuation-refund-completed`

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--2f12a04b09d4dbd7812b463ecb7cbb253e00eff84eda291620227852b2223fe4--interaction-a1f3d0e520ae8e175e243b649b70f1d365ecded2e729597b524d574b130936e2"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-34d410784c792b978ed4df6e17d26f91008a2601858d3fcc0e8c223d4b57b94d) · [前端对接](tasks.md#implementation-task-553f0ff7645a9c11e74143e5f41e93409fc2bd4f2fb19914a512fcff3e4b56ca) · [HTTP 验收](tasks.md#implementation-task-cd82d6a8a10cc238a82ba0540d2d55a5a74d1624b60140d0a8f13f5aa19c3ba2)
- **成功结果** `fb07aa2d-a591-5520-b192-6e3d8ecc04ef` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.started_at` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.expired_at` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.column_id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.payment_confirmation_id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.refund_due_minor` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.reason`

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--2f12a04b09d4dbd7812b463ecb7cbb253e00eff84eda291620227852b2223fe4--interaction-a1f3d0e520ae8e175e243b649b70f1d365ecded2e729597b524d574b130936e2--5d8c705adb524e6e5fa819c4a69690b779eefb44ae1148f6107332246b3bfec5"></a>

#### `read.context-content-subscription-1a9d32ba3c97#get-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `read-from-contract.subscriptionRequestDiscontinuationRefund` · `GET /subscriptions/{contractId}/discontinuation-refund`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.discontinuation-refund-breach` · `open` → `completed` · `on_emit` · `rule.discontinuation-refund-completed`

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--f3a20becad2885292e063ba2e3d916d7265ed87156d255a0d62e0a8ee6e8084f"></a>

## [读取资源详情](slices/cap-read-route-read-from-84ada3a1-7c62-58ac--f3a20becad2885292e063ba2e3d916d7265ed87156d255a0d62e0a8ee6e8084f.json)

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--f3a20becad2885292e063ba2e3d916d7265ed87156d255a0d62e0a8ee6e8084f--interaction-0e7bb82d515c83d54bf73da00a1e7731466ef5e8101faa2f595f85019190343a"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-cf89dd1700f1acf2d5642c6809da62a34dfe9a9209bebfaa0eac4f6c829afa63) · [前端对接](tasks.md#implementation-task-9db3e22d938b7327ad27969e12b2b55169dd4fc52c7c2736d575b9d2701f6130) · [HTTP 验收](tasks.md#implementation-task-a46511364e2356e8655d18e6e572ac0ddaafad883de4b2047bb988aa686f0ef8)
- **成功结果** `1066129f-0bbb-5624-90ce-244ad5841aa3` · `1066129f-0bbb-5624-90ce-244ad5841aa3.id` · `1066129f-0bbb-5624-90ce-244ad5841aa3.started_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.expired_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.amount_due_minor`

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--f3a20becad2885292e063ba2e3d916d7265ed87156d255a0d62e0a8ee6e8084f--interaction-0e7bb82d515c83d54bf73da00a1e7731466ef5e8101faa2f595f85019190343a--c6a42d5dec0de3fb0bd5524cb5e5ef79b9b32b09b6c627e16150236e4dfc4841"></a>

#### `read.context-content-subscription-7a9541634335#get-6`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `read-from-contract.subscriptionRequestSubscriptionPayment` · `GET /subscriptions/{contractId}/subscription-payment`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--f3a20becad2885292e063ba2e3d916d7265ed87156d255a0d62e0a8ee6e8084f--interaction-7e1c546cfd67f9802223e20d610d1907ca020a44c0e24ef8f6d9b1665324041a"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-cf89dd1700f1acf2d5642c6809da62a34dfe9a9209bebfaa0eac4f6c829afa63) · [前端对接](tasks.md#implementation-task-9db3e22d938b7327ad27969e12b2b55169dd4fc52c7c2736d575b9d2701f6130) · [HTTP 验收](tasks.md#implementation-task-a46511364e2356e8655d18e6e572ac0ddaafad883de4b2047bb988aa686f0ef8)
- **成功结果** `1066129f-0bbb-5624-90ce-244ad5841aa3` · `1066129f-0bbb-5624-90ce-244ad5841aa3.id` · `1066129f-0bbb-5624-90ce-244ad5841aa3.started_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.expired_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.amount_due_minor`

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--f3a20becad2885292e063ba2e3d916d7265ed87156d255a0d62e0a8ee6e8084f--interaction-7e1c546cfd67f9802223e20d610d1907ca020a44c0e24ef8f6d9b1665324041a--c347d836aa0f037bfeacc190942ae97a9978448cb4ba42665c6d907676eba22a"></a>

#### `read.context-content-subscription-7a9541634335#get-5`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `read-from-contract.subscriptionRequestSubscriptionPayment` · `GET /subscriptions/{contractId}/subscription-payment`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--feb77fe6f4dfbcd8bc0995e1b91c23c5ff95ab5197df959c25389b858b385b7f"></a>

## [读取资源详情](slices/cap-read-route-read-from-84ada3a1-7c62-58ac--feb77fe6f4dfbcd8bc0995e1b91c23c5ff95ab5197df959c25389b858b385b7f.json)

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--feb77fe6f4dfbcd8bc0995e1b91c23c5ff95ab5197df959c25389b858b385b7f--interaction-ab4521a6932966cb5adc8cc1f340da30ccc68e7875f0ed3e3c5231cc0d283f19"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-c4bfae11372d869aaf5719aeadc132aabda8b674c16cc4e76071ef6d5320d758) · [前端对接](tasks.md#implementation-task-85dad6c38134b9242e0a34a5a6a37498d0c1829c2d779b01acd98b682e00a2fa) · [HTTP 验收](tasks.md#implementation-task-0e8bd72eef17ed6ebac85d28b713fe497e2937196c5792bf7888e6355a0b41ea)
- **成功结果** `925f4273-ef12-5261-ae8c-54d5c612ce49` · `925f4273-ef12-5261-ae8c-54d5c612ce49.id` · `925f4273-ef12-5261-ae8c-54d5c612ce49.started_at` · `925f4273-ef12-5261-ae8c-54d5c612ce49.expired_at`

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--feb77fe6f4dfbcd8bc0995e1b91c23c5ff95ab5197df959c25389b858b385b7f--interaction-ab4521a6932966cb5adc8cc1f340da30ccc68e7875f0ed3e3c5231cc0d283f19--2165389122591ced7c66b8ab3c08e5fa71eaf9d64082f47fa7b75f6bf43fd614"></a>

#### `read.context-content-subscription-7a9541634335#get-4`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `read-from-contract.subscriptionRequestAccess` · `GET /subscriptions/{contractId}/access`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--feb77fe6f4dfbcd8bc0995e1b91c23c5ff95ab5197df959c25389b858b385b7f--interaction-f1d6d79bf90d52a22c6bd809b172beb23ded3312febb8da430551e6a6e793375"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-c4bfae11372d869aaf5719aeadc132aabda8b674c16cc4e76071ef6d5320d758) · [前端对接](tasks.md#implementation-task-85dad6c38134b9242e0a34a5a6a37498d0c1829c2d779b01acd98b682e00a2fa) · [HTTP 验收](tasks.md#implementation-task-0e8bd72eef17ed6ebac85d28b713fe497e2937196c5792bf7888e6355a0b41ea)
- **成功结果** `925f4273-ef12-5261-ae8c-54d5c612ce49` · `925f4273-ef12-5261-ae8c-54d5c612ce49.id` · `925f4273-ef12-5261-ae8c-54d5c612ce49.started_at` · `925f4273-ef12-5261-ae8c-54d5c612ce49.expired_at`

<a id="cap-read-route-read-from-84ada3a1-7c62-58ac--feb77fe6f4dfbcd8bc0995e1b91c23c5ff95ab5197df959c25389b858b385b7f--interaction-f1d6d79bf90d52a22c6bd809b172beb23ded3312febb8da430551e6a6e793375--d2d9c02ca1c2ac1959b59f4a2dc37795d371abc51ca921f957f8b8e4bcc453e5"></a>

#### `read.context-content-subscription-7a9541634335#get-3`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `read-from-contract.subscriptionRequestAccess` · `GET /subscriptions/{contractId}/access`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`

<a id="cap-read-route-read-from-8bbf686c-30b4-5af4--2399c9454cc8894c68ebab8c2763ecfb664b89b0c9ad5fec499335e87c0f37b8"></a>

## [读取资源详情](slices/cap-read-route-read-from-8bbf686c-30b4-5af4--2399c9454cc8894c68ebab8c2763ecfb664b89b0c9ad5fec499335e87c0f37b8.json)

<a id="cap-read-route-read-from-8bbf686c-30b4-5af4--2399c9454cc8894c68ebab8c2763ecfb664b89b0c9ad5fec499335e87c0f37b8--interaction-0e5d4ea1252528048ca956a6ded862bb4443b97696957c7b5cdb8fcfb429b7e8"></a>

### 读取资源详情

- **角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **业务前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#sample-approved`
- **关联任务** [服务端](tasks.md#implementation-task-83310f8257a02f830d41e97203adc525eb0b92577b77a45cf1a2a762d32037e6) · [前端对接](tasks.md#implementation-task-65d340f4dfc39e3dfdcacc060737550b708f3886765547fe5ff7b9288c01efc1) · [HTTP 验收](tasks.md#implementation-task-45b48f4bf3a86b1de726a67c3d471f514d38e377c1db06c7d3e6b91901487975)
- **成功结果** `9caeefc3-5421-5800-936a-9f5a1b8db802` · `9caeefc3-5421-5800-936a-9f5a1b8db802.id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.signed_at` · `9caeefc3-5421-5800-936a-9f5a1b8db802.column_id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.planned_chapters` · `9caeefc3-5421-5800-936a-9f5a1b8db802.advance_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.royalty_rate_bps` · `9caeefc3-5421-5800-936a-9f5a1b8db802.breach_penalty_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.settlement_cycle_days`

<a id="cap-read-route-read-from-8bbf686c-30b4-5af4--2399c9454cc8894c68ebab8c2763ecfb664b89b0c9ad5fec499335e87c0f37b8--interaction-0e5d4ea1252528048ca956a6ded862bb4443b97696957c7b5cdb8fcfb429b7e8--98ca9bf6eea39c0b860f165f41dea89d2449ed79f30ec52c50ee9f13bcdcabed"></a>

#### `read.context-column-proposal-24691ca224a3#get-1`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `read-from-proposal.sample-manuscriptContractAuthorCreation` · `GET /sample-manuscripts/{sampleManuscriptId}/author-creations`
- **场景前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#sample-approved`
- **资源绑定** `sampleManuscriptId` 来自 `author-contract-onboarding_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-8bbf686c-30b4-5af4--2399c9454cc8894c68ebab8c2763ecfb664b89b0c9ad5fec499335e87c0f37b8--interaction-def8d0739be8a82593d0530cc81354b034b3b64e07d701d39e87de335542a154"></a>

### 读取资源详情

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#sample-approved`
- **关联任务** [服务端](tasks.md#implementation-task-83310f8257a02f830d41e97203adc525eb0b92577b77a45cf1a2a762d32037e6) · [前端对接](tasks.md#implementation-task-65d340f4dfc39e3dfdcacc060737550b708f3886765547fe5ff7b9288c01efc1) · [HTTP 验收](tasks.md#implementation-task-45b48f4bf3a86b1de726a67c3d471f514d38e377c1db06c7d3e6b91901487975)
- **成功结果** `9caeefc3-5421-5800-936a-9f5a1b8db802` · `9caeefc3-5421-5800-936a-9f5a1b8db802.id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.signed_at` · `9caeefc3-5421-5800-936a-9f5a1b8db802.column_id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.planned_chapters` · `9caeefc3-5421-5800-936a-9f5a1b8db802.advance_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.royalty_rate_bps` · `9caeefc3-5421-5800-936a-9f5a1b8db802.breach_penalty_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.settlement_cycle_days`

<a id="cap-read-route-read-from-8bbf686c-30b4-5af4--2399c9454cc8894c68ebab8c2763ecfb664b89b0c9ad5fec499335e87c0f37b8--interaction-def8d0739be8a82593d0530cc81354b034b3b64e07d701d39e87de335542a154--8b81d8570e7d8cd7bd2611fb680c3185569ed548950e27a2a51ea546a31864e6"></a>

#### `read.context-column-proposal-24691ca224a3#get-2`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `read-from-proposal.sample-manuscriptContractAuthorCreation` · `GET /sample-manuscripts/{sampleManuscriptId}/author-creations`
- **场景前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#sample-approved`
- **资源绑定** `sampleManuscriptId` 来自 `author-contract-onboarding_capture_6_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-8e037162-f67a-523a--00df9eef0596806cc7cc464fba746f654949ef9e967537788c5491ab7049d2e1"></a>

## [读取资源详情](slices/cap-read-route-read-from-8e037162-f67a-523a--00df9eef0596806cc7cc464fba746f654949ef9e967537788c5491ab7049d2e1.json)

<a id="cap-read-route-read-from-8e037162-f67a-523a--00df9eef0596806cc7cc464fba746f654949ef9e967537788c5491ab7049d2e1--interaction-104977f5b50d0c63242e7ee5d497bee532a6b951673527aa8187c55d1400a58f"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#request-ch1`
- **关联任务** [服务端](tasks.md#implementation-task-daa300bb7d6dcce2ed4710184851ecbbfb0efc45ad70e1317578e7ff6f956e61) · [前端对接](tasks.md#implementation-task-e527731b1ef2f30abbe64b093b088fcfc1006b258999d83be494455bf999b77f) · [HTTP 验收](tasks.md#implementation-task-92e85ff6c5ec5fceffa37cd0798d7dd3276df5ee13ec0976eb2a563a693e7c4c)
- **成功结果** `43924237-1329-5945-b9ae-d69b9a04be81` · `43924237-1329-5945-b9ae-d69b9a04be81.id` · `43924237-1329-5945-b9ae-d69b9a04be81.started_at` · `43924237-1329-5945-b9ae-d69b9a04be81.expired_at` · `43924237-1329-5945-b9ae-d69b9a04be81.missed_request_id` · `43924237-1329-5945-b9ae-d69b9a04be81.penalty_due_minor`

<a id="cap-read-route-read-from-8e037162-f67a-523a--00df9eef0596806cc7cc464fba746f654949ef9e967537788c5491ab7049d2e1--interaction-104977f5b50d0c63242e7ee5d497bee532a6b951673527aa8187c55d1400a58f--a069611b366fd3636e371848b6264cf18951edb85bc185d20ea842799d90a1fb"></a>

#### `read.context-author-creation-e9e119e0688f#get-3`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `read-from-request.manuscript-delivery-relation.request.author-breach-penalty-request.manuscript-deliveryRequestAuthorBreachPenalty` · `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/compensations/author-breach-penalty`
- **场景前置** `author-contract-onboarding#request-ch1`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `author-breach-penalty_capture_15_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.author-breach-penalty-completed`

<a id="cap-read-route-read-from-8e037162-f67a-523a--00df9eef0596806cc7cc464fba746f654949ef9e967537788c5491ab7049d2e1--interaction-e69778528868a5658e97860cca65102f4695d02d3bdd8872a0d19ff96440b16a"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#request-ch1`
- **关联任务** [服务端](tasks.md#implementation-task-daa300bb7d6dcce2ed4710184851ecbbfb0efc45ad70e1317578e7ff6f956e61) · [前端对接](tasks.md#implementation-task-e527731b1ef2f30abbe64b093b088fcfc1006b258999d83be494455bf999b77f) · [HTTP 验收](tasks.md#implementation-task-92e85ff6c5ec5fceffa37cd0798d7dd3276df5ee13ec0976eb2a563a693e7c4c)
- **成功结果** `43924237-1329-5945-b9ae-d69b9a04be81` · `43924237-1329-5945-b9ae-d69b9a04be81.id` · `43924237-1329-5945-b9ae-d69b9a04be81.started_at` · `43924237-1329-5945-b9ae-d69b9a04be81.expired_at` · `43924237-1329-5945-b9ae-d69b9a04be81.missed_request_id` · `43924237-1329-5945-b9ae-d69b9a04be81.penalty_due_minor`

<a id="cap-read-route-read-from-8e037162-f67a-523a--00df9eef0596806cc7cc464fba746f654949ef9e967537788c5491ab7049d2e1--interaction-e69778528868a5658e97860cca65102f4695d02d3bdd8872a0d19ff96440b16a--992484abaf1ddca538ac8fac93925b906c15efd2e6c72da6af93d21156fc6ddc"></a>

#### `read.context-author-creation-e9e119e0688f#get-4`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `read-from-request.manuscript-delivery-relation.request.author-breach-penalty-request.manuscript-deliveryRequestAuthorBreachPenalty` · `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/compensations/author-breach-penalty`
- **场景前置** `author-contract-onboarding#request-ch1`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `author-breach-penalty_capture_15_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.author-breach-penalty-completed`

<a id="cap-read-route-read-from-8e037162-f67a-523a--4c1ec8ff3978e0d543e33299cc459e140ee3320d18b09750f710786b4365baf3"></a>

## [读取资源详情](slices/cap-read-route-read-from-8e037162-f67a-523a--4c1ec8ff3978e0d543e33299cc459e140ee3320d18b09750f710786b4365baf3.json)

<a id="cap-read-route-read-from-8e037162-f67a-523a--4c1ec8ff3978e0d543e33299cc459e140ee3320d18b09750f710786b4365baf3--interaction-805ec561be75e8a42a37945dbd3eb3e2fc9050a8a367c188130ca582a8f03d82"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `editorial-manuscript-delivery#deliver-ch1` · `editorial-manuscript-delivery#deliver-ch2-req`
- **关联任务** [服务端](tasks.md#implementation-task-507b90644d0f6497bc95f1be40218261ae5e8abe4420d4c7a6a1a45a1a4bf4d1) · [前端对接](tasks.md#implementation-task-4b09e17f15312eea596d86c6ccc67161321a4daea35a207fc0124857c3180c95) · [HTTP 验收](tasks.md#implementation-task-0cc1a47ef072ec84a448eba7f90da151e9546281a9776c72789abd8bc05211bd)
- **成功结果** `fb3a4778-e8bc-5d25-b693-347e8cf0fbee` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.confirmed_at` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_index`

<a id="cap-read-route-read-from-8e037162-f67a-523a--4c1ec8ff3978e0d543e33299cc459e140ee3320d18b09750f710786b4365baf3--interaction-805ec561be75e8a42a37945dbd3eb3e2fc9050a8a367c188130ca582a8f03d82--24c93731bf87f828c9a277fc38533369f4b23f043266535a29aafc0a3d85beeb"></a>

#### `read.context-author-creation-4b3b04265360#get-6`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `read-from-request.manuscript-deliveryConfirmationManuscriptDelivery` · `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **场景前置** `editorial-manuscript-delivery#deliver-ch1` · `editorial-manuscript-delivery#deliver-ch2-req`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `editorial-manuscript-delivery_capture_12_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-8e037162-f67a-523a--4c1ec8ff3978e0d543e33299cc459e140ee3320d18b09750f710786b4365baf3--interaction-bb2bda834476c0a57a7563e88da745153d443a25635b9cf211071ee7d27b4afc"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `editorial-manuscript-delivery#deliver-ch1` · `editorial-manuscript-delivery#deliver-ch2-req`
- **关联任务** [服务端](tasks.md#implementation-task-507b90644d0f6497bc95f1be40218261ae5e8abe4420d4c7a6a1a45a1a4bf4d1) · [前端对接](tasks.md#implementation-task-4b09e17f15312eea596d86c6ccc67161321a4daea35a207fc0124857c3180c95) · [HTTP 验收](tasks.md#implementation-task-0cc1a47ef072ec84a448eba7f90da151e9546281a9776c72789abd8bc05211bd)
- **成功结果** `fb3a4778-e8bc-5d25-b693-347e8cf0fbee` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.confirmed_at` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_index`

<a id="cap-read-route-read-from-8e037162-f67a-523a--4c1ec8ff3978e0d543e33299cc459e140ee3320d18b09750f710786b4365baf3--interaction-bb2bda834476c0a57a7563e88da745153d443a25635b9cf211071ee7d27b4afc--5bb58240983e11b14b8c2c63866ca3d93cf8089b487cd140eb2edd83d28a9c47"></a>

#### `read.context-author-creation-4b3b04265360#get-5`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `read-from-request.manuscript-deliveryConfirmationManuscriptDelivery` · `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **场景前置** `editorial-manuscript-delivery#deliver-ch1` · `editorial-manuscript-delivery#deliver-ch2-req`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `editorial-manuscript-delivery_capture_12_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-925f4273-ef12-5261--9dae7842c551c07dcd44fa201b2ecf37afc827c5e63783fa5d6ce74b4a97ddf7"></a>

## [读取资源详情](slices/cap-read-route-read-from-925f4273-ef12-5261--9dae7842c551c07dcd44fa201b2ecf37afc827c5e63783fa5d6ce74b4a97ddf7.json)

<a id="cap-read-route-read-from-925f4273-ef12-5261--9dae7842c551c07dcd44fa201b2ecf37afc827c5e63783fa5d6ce74b4a97ddf7--interaction-1c9bafea97711e7bfaf3947632779e751b30beb28e29ad79bbc2fd5e420112c1"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-38456b03e1499d330b80c3d80082c0ed50fbe401f126e91ce348b1dc0411d8ee) · [前端对接](tasks.md#implementation-task-0ff7fee7e818e35a5e8c66fd6f88a223b3fccc2262d2e91a41185c92cac9f349) · [HTTP 验收](tasks.md#implementation-task-ad504d3d8cb91766b2b23eba19c447c4911461d38eb0d2d42af7ba2a3f6f6172)
- **成功结果** `afbb9745-6e02-5c5f-aeee-9dde7d8063e9` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.id` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.confirmed_at` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.column_id`

<a id="cap-read-route-read-from-925f4273-ef12-5261--9dae7842c551c07dcd44fa201b2ecf37afc827c5e63783fa5d6ce74b4a97ddf7--interaction-1c9bafea97711e7bfaf3947632779e751b30beb28e29ad79bbc2fd5e420112c1--51c2d65be49fc86d221c70224fc291c96501d25d09a4621ad61c0e3a83ea45b0"></a>

#### `read.context-content-subscription-7a9541634335#get-7`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `read-from-request.accessConfirmationAccess` · `GET /subscriptions/{contractId}/access/confirmation`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-925f4273-ef12-5261--9dae7842c551c07dcd44fa201b2ecf37afc827c5e63783fa5d6ce74b4a97ddf7--interaction-6a30c2da6dc379812de1056ce68a42f17e1256609f043eb82a5ea44bae71c702"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-38456b03e1499d330b80c3d80082c0ed50fbe401f126e91ce348b1dc0411d8ee) · [前端对接](tasks.md#implementation-task-0ff7fee7e818e35a5e8c66fd6f88a223b3fccc2262d2e91a41185c92cac9f349) · [HTTP 验收](tasks.md#implementation-task-ad504d3d8cb91766b2b23eba19c447c4911461d38eb0d2d42af7ba2a3f6f6172)
- **成功结果** `afbb9745-6e02-5c5f-aeee-9dde7d8063e9` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.id` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.confirmed_at` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.column_id`

<a id="cap-read-route-read-from-925f4273-ef12-5261--9dae7842c551c07dcd44fa201b2ecf37afc827c5e63783fa5d6ce74b4a97ddf7--interaction-6a30c2da6dc379812de1056ce68a42f17e1256609f043eb82a5ea44bae71c702--bbb08137fe0c24bca8a1e173a62f975d55862a45af7b1a1f434c8d92f1ee97e3"></a>

#### `read.context-content-subscription-7a9541634335#get-8`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `read-from-request.accessConfirmationAccess` · `GET /subscriptions/{contractId}/access/confirmation`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-9caeefc3-5421-5800--9c98ce3c6cc64b92448020d07957c9bc93e9d07330bb6ccf756d7db77c17c668"></a>

## [读取资源详情](slices/cap-read-route-read-from-9caeefc3-5421-5800--9c98ce3c6cc64b92448020d07957c9bc93e9d07330bb6ccf756d7db77c17c668.json)

<a id="cap-read-route-read-from-9caeefc3-5421-5800--9c98ce3c6cc64b92448020d07957c9bc93e9d07330bb6ccf756d7db77c17c668--interaction-57e0fd816740a7010d3a1236de685fc75b5d585d07ffbc3ec4d6bbf307176a7a"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#sign-author`
- **关联任务** [服务端](tasks.md#implementation-task-ab1af2525e49c969db314d811ee511117654493612631fb5e074dd25468c3ce0) · [前端对接](tasks.md#implementation-task-c2c2a3928090ed670b917b0a51797f2aa91d116d0001cdb7230e7aacd32096ec) · [HTTP 验收](tasks.md#implementation-task-f8fa1c7a89d895ba31e20f8286037d87deb920f456e8c7119277d4e265ca19a7)
- **成功结果** `2fcaefe7-857a-5c2c-8cc4-a01a83b65119` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.id` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.started_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.expired_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.amount_due_minor`

<a id="cap-read-route-read-from-9caeefc3-5421-5800--9c98ce3c6cc64b92448020d07957c9bc93e9d07330bb6ccf756d7db77c17c668--interaction-57e0fd816740a7010d3a1236de685fc75b5d585d07ffbc3ec4d6bbf307176a7a--b5014c0fa50ed100d8a0dba02ed5cd82e79cb6979621171b43e7c28f6ac671ed"></a>

#### `read.context-author-creation-24691ca224a3#get-2`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `read-from-contract.author-creationRequestAdvancePayment` · `GET /author-creations/{contractId}/advance-payment`
- **场景前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#sign-author`
- **资源绑定** `contractId` 来自 `author-contract-onboarding_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`

<a id="cap-read-route-read-from-9caeefc3-5421-5800--9c98ce3c6cc64b92448020d07957c9bc93e9d07330bb6ccf756d7db77c17c668--interaction-b78206be8dfc296918ddc67f929fe7d485bde3215a9f4f07875c55f1e981c26b"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#sign-author`
- **关联任务** [服务端](tasks.md#implementation-task-ab1af2525e49c969db314d811ee511117654493612631fb5e074dd25468c3ce0) · [前端对接](tasks.md#implementation-task-c2c2a3928090ed670b917b0a51797f2aa91d116d0001cdb7230e7aacd32096ec) · [HTTP 验收](tasks.md#implementation-task-f8fa1c7a89d895ba31e20f8286037d87deb920f456e8c7119277d4e265ca19a7)
- **成功结果** `2fcaefe7-857a-5c2c-8cc4-a01a83b65119` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.id` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.started_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.expired_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.amount_due_minor`

<a id="cap-read-route-read-from-9caeefc3-5421-5800--9c98ce3c6cc64b92448020d07957c9bc93e9d07330bb6ccf756d7db77c17c668--interaction-b78206be8dfc296918ddc67f929fe7d485bde3215a9f4f07875c55f1e981c26b--0854a98ab52dec5e35ca24bfb0fb108ee610c9d9ef8040a8e325361f3d3b978d"></a>

#### `read.context-author-creation-24691ca224a3#get-1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `read-from-contract.author-creationRequestAdvancePayment` · `GET /author-creations/{contractId}/advance-payment`
- **场景前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#sign-author`
- **资源绑定** `contractId` 来自 `author-contract-onboarding_capture_8_0`
- **响应状态** `200`
- **响应提供的关系** `self`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`

<a id="cap-read-route-read-from-a83ba6bc-3131-57dd--0a1b1d7eef581c23c2cf6b40d6ed70ecedeba83b8ec68562541a1c9641d0af21"></a>

## [读取资源详情](slices/cap-read-route-read-from-a83ba6bc-3131-57dd--0a1b1d7eef581c23c2cf6b40d6ed70ecedeba83b8ec68562541a1c9641d0af21.json)

<a id="cap-read-route-read-from-a83ba6bc-3131-57dd--0a1b1d7eef581c23c2cf6b40d6ed70ecedeba83b8ec68562541a1c9641d0af21--interaction-90543d00cba215b0b6b1cf86a74b61ef559563bf3ed1765ee0c3fb1bc5acd233"></a>

### 读取资源详情

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `monthly-author-royalty#request-royalty`
- **关联任务** [服务端](tasks.md#implementation-task-521fcdc2b3a7ed572f6707cdc4b122fd3bdc6123f77d6c29bd12645553e02a1f) · [前端对接](tasks.md#implementation-task-cd4650b0dbf4fe2120c1decdaea96785c91a454cd6dde16bbb675d56099c601f) · [HTTP 验收](tasks.md#implementation-task-5926a82689bf920bddbc8fedc852164ddf9ade67e5b0887fc3d334cb51fe5a85)
- **成功结果** `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.id` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.confirmed_at` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.paid_minor`

<a id="cap-read-route-read-from-a83ba6bc-3131-57dd--0a1b1d7eef581c23c2cf6b40d6ed70ecedeba83b8ec68562541a1c9641d0af21--interaction-90543d00cba215b0b6b1cf86a74b61ef559563bf3ed1765ee0c3fb1bc5acd233--d39e9db28d3d407a1c096a02564ce0e6957dac1af72a09d3e051a8599f6c1e29"></a>

#### `read.context-author-creation-0ad5b1432534#get-4`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `read-from-request.royalty-settlementConfirmationRoyaltySettlement` · `GET /royalty-settlement-requests/{royaltySettlementRequestId}/confirmation`
- **场景前置** `monthly-author-royalty#request-royalty`
- **资源绑定** `royaltySettlementRequestId` 来自 `journey-monthly-royalty_capture_52_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-a83ba6bc-3131-57dd--0a1b1d7eef581c23c2cf6b40d6ed70ecedeba83b8ec68562541a1c9641d0af21--interaction-eeabb6f540fc43726b2f6babe9a3ade09dd27c0b812e2df28ff4b51b1d486b81"></a>

### 读取资源详情

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `monthly-author-royalty#request-royalty`
- **关联任务** [服务端](tasks.md#implementation-task-521fcdc2b3a7ed572f6707cdc4b122fd3bdc6123f77d6c29bd12645553e02a1f) · [前端对接](tasks.md#implementation-task-cd4650b0dbf4fe2120c1decdaea96785c91a454cd6dde16bbb675d56099c601f) · [HTTP 验收](tasks.md#implementation-task-5926a82689bf920bddbc8fedc852164ddf9ade67e5b0887fc3d334cb51fe5a85)
- **成功结果** `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.id` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.confirmed_at` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.paid_minor`

<a id="cap-read-route-read-from-a83ba6bc-3131-57dd--0a1b1d7eef581c23c2cf6b40d6ed70ecedeba83b8ec68562541a1c9641d0af21--interaction-eeabb6f540fc43726b2f6babe9a3ade09dd27c0b812e2df28ff4b51b1d486b81--63a4ea8d812d2f13230e33261faa081ce1684e8a5643bec42dab5b17ac251c72"></a>

#### `read.context-author-creation-0ad5b1432534#get-3`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `read-from-request.royalty-settlementConfirmationRoyaltySettlement` · `GET /royalty-settlement-requests/{royaltySettlementRequestId}/confirmation`
- **场景前置** `monthly-author-royalty#request-royalty`
- **资源绑定** `royaltySettlementRequestId` 来自 `journey-monthly-royalty_capture_52_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-d2fdd125-dc52-5365--effb7d294353edfb8e0c798fa9909e39df4133985c2319db2bc8a4f060861687"></a>

## [读取资源详情](slices/cap-read-route-read-from-d2fdd125-dc52-5365--effb7d294353edfb8e0c798fa9909e39df4133985c2319db2bc8a4f060861687.json)

<a id="cap-read-route-read-from-d2fdd125-dc52-5365--effb7d294353edfb8e0c798fa9909e39df4133985c2319db2bc8a4f060861687--interaction-37ca1aa3c4f18cec335c3c6dc12720b8563e476906df437cfda6c0d76013f795"></a>

### 读取资源详情

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **关联任务** [服务端](tasks.md#implementation-task-4ae3370cf464d3b1efe610de7a6c6850115521a87adc46ef384ea13cd985ad20) · [前端对接](tasks.md#implementation-task-eeb8d5b726cbd4e873a3be6a48d0ac5a5a05f9f734277a00980ddb5306350ed5) · [HTTP 验收](tasks.md#implementation-task-45afd3ee358d5ae49d1af09100752f4d6e6636c8ccc5a82e135dc570cefb7407)
- **成功结果** `a610bd19-2d1f-5054-8911-8edd4572337f` · `a610bd19-2d1f-5054-8911-8edd4572337f.id` · `a610bd19-2d1f-5054-8911-8edd4572337f.confirmed_at` · `a610bd19-2d1f-5054-8911-8edd4572337f.bill_id` · `a610bd19-2d1f-5054-8911-8edd4572337f.paid_minor`

<a id="cap-read-route-read-from-d2fdd125-dc52-5365--effb7d294353edfb8e0c798fa9909e39df4133985c2319db2bc8a4f060861687--interaction-37ca1aa3c4f18cec335c3c6dc12720b8563e476906df437cfda6c0d76013f795--9e28dae6f765fe4479779c62827bcbb40fb7463d273105f4bb57adf4d0e435bc"></a>

#### `read.context-third-party-payment-193227ea7f82#get-10`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `read-from-request.transferConfirmationTransfer` · `GET /payment-mandates/{contractId}/transfer/confirmation`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-d2fdd125-dc52-5365--effb7d294353edfb8e0c798fa9909e39df4133985c2319db2bc8a4f060861687--interaction-7d23c292d19013b7c05ea68f6879ece198514890ef6d253c2c810495adccd308"></a>

### 读取资源详情

- **角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **关联任务** [服务端](tasks.md#implementation-task-4ae3370cf464d3b1efe610de7a6c6850115521a87adc46ef384ea13cd985ad20) · [前端对接](tasks.md#implementation-task-eeb8d5b726cbd4e873a3be6a48d0ac5a5a05f9f734277a00980ddb5306350ed5) · [HTTP 验收](tasks.md#implementation-task-45afd3ee358d5ae49d1af09100752f4d6e6636c8ccc5a82e135dc570cefb7407)
- **成功结果** `a610bd19-2d1f-5054-8911-8edd4572337f` · `a610bd19-2d1f-5054-8911-8edd4572337f.id` · `a610bd19-2d1f-5054-8911-8edd4572337f.confirmed_at` · `a610bd19-2d1f-5054-8911-8edd4572337f.bill_id` · `a610bd19-2d1f-5054-8911-8edd4572337f.paid_minor`

<a id="cap-read-route-read-from-d2fdd125-dc52-5365--effb7d294353edfb8e0c798fa9909e39df4133985c2319db2bc8a4f060861687--interaction-7d23c292d19013b7c05ea68f6879ece198514890ef6d253c2c810495adccd308--f80d80e8be9039a3e1e133e0cbc5c195f5587e19d9a0b0584a6546e72757d891"></a>

#### `read.context-third-party-payment-193227ea7f82#get-9`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `read-from-request.transferConfirmationTransfer` · `GET /payment-mandates/{contractId}/transfer/confirmation`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-e7363222-73e0-58e5--20948c9fb47c41946477734bc9b6b409403784b6922e6bb4a520fbfaefb498c6"></a>

## [读取资源详情](slices/cap-read-route-read-from-e7363222-73e0-58e5--20948c9fb47c41946477734bc9b6b409403784b6922e6bb4a520fbfaefb498c6.json)

<a id="cap-read-route-read-from-e7363222-73e0-58e5--20948c9fb47c41946477734bc9b6b409403784b6922e6bb4a520fbfaefb498c6--interaction-675c9a41cbc6061fa90a2986967b236c43fee717e3022c2d81710eb349db7573"></a>

### 读取资源详情

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **关联任务** [服务端](tasks.md#implementation-task-e37d1b6075c222acc055ff50be7c25b716476ecc7983ff80df5272215b062ef1) · [前端对接](tasks.md#implementation-task-7bd07054d3a067ea0de97f4f041d4bf3fc724292ee2bbe55b3d7c3e5a70a0538) · [HTTP 验收](tasks.md#implementation-task-c59d5185acbea09506072d134812376223eccbb67619bfa42ba75be62657dda2)
- **成功结果** `3cb14aa1-30f3-58e5-b20e-6fccf7481e36` · `3cb14aa1-30f3-58e5-b20e-6fccf7481e36.id` · `3cb14aa1-30f3-58e5-b20e-6fccf7481e36.confirmed_at`

<a id="cap-read-route-read-from-e7363222-73e0-58e5--20948c9fb47c41946477734bc9b6b409403784b6922e6bb4a520fbfaefb498c6--interaction-675c9a41cbc6061fa90a2986967b236c43fee717e3022c2d81710eb349db7573--eb64931df0219e86c424a57c356830025f5836070df88f62fe571d9cfa00bdf3"></a>

#### `read.context-third-party-payment-193227ea7f82#get-8`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `read-from-request.authorizationConfirmationAuthorization` · `GET /payment-mandates/{contractId}/authorization/confirmation`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-e7363222-73e0-58e5--20948c9fb47c41946477734bc9b6b409403784b6922e6bb4a520fbfaefb498c6--interaction-96c0b1442e99c35ecf100be008c69ce7a8dbd9176cf50c29d4c7796d48841fbd"></a>

### 读取资源详情

- **角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **关联任务** [服务端](tasks.md#implementation-task-e37d1b6075c222acc055ff50be7c25b716476ecc7983ff80df5272215b062ef1) · [前端对接](tasks.md#implementation-task-7bd07054d3a067ea0de97f4f041d4bf3fc724292ee2bbe55b3d7c3e5a70a0538) · [HTTP 验收](tasks.md#implementation-task-c59d5185acbea09506072d134812376223eccbb67619bfa42ba75be62657dda2)
- **成功结果** `3cb14aa1-30f3-58e5-b20e-6fccf7481e36` · `3cb14aa1-30f3-58e5-b20e-6fccf7481e36.id` · `3cb14aa1-30f3-58e5-b20e-6fccf7481e36.confirmed_at`

<a id="cap-read-route-read-from-e7363222-73e0-58e5--20948c9fb47c41946477734bc9b6b409403784b6922e6bb4a520fbfaefb498c6--interaction-96c0b1442e99c35ecf100be008c69ce7a8dbd9176cf50c29d4c7796d48841fbd--a20d7f2b9766ebb2cafe0a5e73e89f4a74628761e3ae8bcdf81dc15aa36670f5"></a>

#### `read.context-third-party-payment-193227ea7f82#get-7`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `read-from-request.authorizationConfirmationAuthorization` · `GET /payment-mandates/{contractId}/authorization/confirmation`
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-f02c5b12-b7f2-5803--a3c2e0949a2be723bf3bf28fb9b95b26115ffb62444682c0d55630ad6157a6ab"></a>

## [读取资源详情](slices/cap-read-route-read-from-f02c5b12-b7f2-5803--a3c2e0949a2be723bf3bf28fb9b95b26115ffb62444682c0d55630ad6157a6ab.json)

<a id="cap-read-route-read-from-f02c5b12-b7f2-5803--a3c2e0949a2be723bf3bf28fb9b95b26115ffb62444682c0d55630ad6157a6ab--interaction-165c55eeb703561e6e418214b9863ca1a078d970e93f3251e5734c01afd649b4"></a>

### 读取资源详情

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `fund-prepaid-account#confirm-funding` · `fund-prepaid-account#open-account`
- **关联任务** [服务端](tasks.md#implementation-task-74480efc2f3b806a360c2d9837f5182b19481fc5978fa364f771e48f7df992a6) · [前端对接](tasks.md#implementation-task-35e5ffd3b57842eb0c4e71d6633ee5a497ba6d7a5e91408ee2c51a8a96b4fd3c) · [HTTP 验收](tasks.md#implementation-task-e581582bfeb1df5b2fe01f5855ecac44f2379cbabd3e0f82a51fce428944fc16)
- **成功结果** `35686bd3-15ff-5312-8cb3-83f3bfb9918e` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.id` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.confirmed_at` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.paid_minor`

<a id="cap-read-route-read-from-f02c5b12-b7f2-5803--a3c2e0949a2be723bf3bf28fb9b95b26115ffb62444682c0d55630ad6157a6ab--interaction-165c55eeb703561e6e418214b9863ca1a078d970e93f3251e5734c01afd649b4--4a7a3c66e9e83d6fb0d2186b94e718970be8f742a1d9f6563e817f6e77286053"></a>

#### `read.context-prepaid-account-8c94e6206e4b#get-5`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `read-from-request.prepaid-fundingConfirmationPrepaidFunding` · `GET /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **场景前置** `fund-prepaid-account#confirm-funding` · `fund-prepaid-account#open-account`
- **资源绑定** `contractId` 来自 `fund-prepaid-account_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-f02c5b12-b7f2-5803--a3c2e0949a2be723bf3bf28fb9b95b26115ffb62444682c0d55630ad6157a6ab--interaction-c9c4f519cdc9e504724c7e9a5086defdf8610507dbd3a53b5b2d890f722179c6"></a>

### 读取资源详情

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `fund-prepaid-account#confirm-funding` · `fund-prepaid-account#open-account`
- **关联任务** [服务端](tasks.md#implementation-task-74480efc2f3b806a360c2d9837f5182b19481fc5978fa364f771e48f7df992a6) · [前端对接](tasks.md#implementation-task-35e5ffd3b57842eb0c4e71d6633ee5a497ba6d7a5e91408ee2c51a8a96b4fd3c) · [HTTP 验收](tasks.md#implementation-task-e581582bfeb1df5b2fe01f5855ecac44f2379cbabd3e0f82a51fce428944fc16)
- **成功结果** `35686bd3-15ff-5312-8cb3-83f3bfb9918e` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.id` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.confirmed_at` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.paid_minor`

<a id="cap-read-route-read-from-f02c5b12-b7f2-5803--a3c2e0949a2be723bf3bf28fb9b95b26115ffb62444682c0d55630ad6157a6ab--interaction-c9c4f519cdc9e504724c7e9a5086defdf8610507dbd3a53b5b2d890f722179c6--e6e70bbfb609ba09069441f9b23b50e1da56d576cc7453dee3de3ae89228cc61"></a>

#### `read.context-prepaid-account-8c94e6206e4b#get-6`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `read-from-request.prepaid-fundingConfirmationPrepaidFunding` · `GET /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **场景前置** `fund-prepaid-account#confirm-funding` · `fund-prepaid-account#open-account`
- **资源绑定** `contractId` 来自 `fund-prepaid-account_capture_1_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-f7a25ae1-f192-5c1d--6fc072ca8ebe5d42ac4eb906949539abdf29297cdce7dcaab7609f2811e9772c"></a>

## [读取资源详情](slices/cap-read-route-read-from-f7a25ae1-f192-5c1d--6fc072ca8ebe5d42ac4eb906949539abdf29297cdce7dcaab7609f2811e9772c.json)

<a id="cap-read-route-read-from-f7a25ae1-f192-5c1d--6fc072ca8ebe5d42ac4eb906949539abdf29297cdce7dcaab7609f2811e9772c--interaction-6e4b95900a95ee3f5fa49af8fcca4547283b44c1af423bea61650f52d857a7ec"></a>

### 读取资源详情

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#goal-1-rejected` · `editor-goal-and-weekly-review#goal-2`
- **关联任务** [服务端](tasks.md#implementation-task-6870b2f53e46fe42cd139ff26a74f05a8ead25929cddee4e8c37206425285773) · [前端对接](tasks.md#implementation-task-a94698f039c7282f6df596b4ac0888b62b6ddac5f8a793c22b9afd8792fcbdcc) · [HTTP 验收](tasks.md#implementation-task-aee972ddd379b7dcece178cb12840ede901d8f3385756a932bfc9e47283c4b7d)
- **成功结果** `cad591d4-03e1-5807-bd4d-c2e654684b00` · `cad591d4-03e1-5807-bd4d-c2e654684b00.id` · `cad591d4-03e1-5807-bd4d-c2e654684b00.confirmed_at` · `cad591d4-03e1-5807-bd4d-c2e654684b00.approved` · `cad591d4-03e1-5807-bd4d-c2e654684b00.review_comment`

<a id="cap-read-route-read-from-f7a25ae1-f192-5c1d--6fc072ca8ebe5d42ac4eb906949539abdf29297cdce7dcaab7609f2811e9772c--interaction-6e4b95900a95ee3f5fa49af8fcca4547283b44c1af423bea61650f52d857a7ec--31a313855d5544e62ad06bfc3bc2eba89adf0cee0263c3a83a1bfef02af6c164"></a>

#### `read.context-editor-performance-8f69828a9eba#get-8`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `read-from-request.editorial-goalConfirmationEditorialGoal` · `GET /editorial-goal-requests/{editorialGoalRequestId}/confirmation`
- **场景前置** `editor-goal-and-weekly-review#goal-1-rejected` · `editor-goal-and-weekly-review#goal-2`
- **资源绑定** `editorialGoalRequestId` 来自 `editor-goal-and-weekly-review_capture_20_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-f7a25ae1-f192-5c1d--6fc072ca8ebe5d42ac4eb906949539abdf29297cdce7dcaab7609f2811e9772c--interaction-c89939ece058d77965ead94de61874a23c1e5e0999f4354eaaa0a0208a9f00b4"></a>

### 读取资源详情

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#goal-1-rejected` · `editor-goal-and-weekly-review#goal-2`
- **关联任务** [服务端](tasks.md#implementation-task-6870b2f53e46fe42cd139ff26a74f05a8ead25929cddee4e8c37206425285773) · [前端对接](tasks.md#implementation-task-a94698f039c7282f6df596b4ac0888b62b6ddac5f8a793c22b9afd8792fcbdcc) · [HTTP 验收](tasks.md#implementation-task-aee972ddd379b7dcece178cb12840ede901d8f3385756a932bfc9e47283c4b7d)
- **成功结果** `cad591d4-03e1-5807-bd4d-c2e654684b00` · `cad591d4-03e1-5807-bd4d-c2e654684b00.id` · `cad591d4-03e1-5807-bd4d-c2e654684b00.confirmed_at` · `cad591d4-03e1-5807-bd4d-c2e654684b00.approved` · `cad591d4-03e1-5807-bd4d-c2e654684b00.review_comment`

<a id="cap-read-route-read-from-f7a25ae1-f192-5c1d--6fc072ca8ebe5d42ac4eb906949539abdf29297cdce7dcaab7609f2811e9772c--interaction-c89939ece058d77965ead94de61874a23c1e5e0999f4354eaaa0a0208a9f00b4--dac4fad89cdb8e4f37e28d226563c056e90e23984620617c09a61f2e5627f38b"></a>

#### `read.context-editor-performance-8f69828a9eba#get-7`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `read-from-request.editorial-goalConfirmationEditorialGoal` · `GET /editorial-goal-requests/{editorialGoalRequestId}/confirmation`
- **场景前置** `editor-goal-and-weekly-review#goal-1-rejected` · `editor-goal-and-weekly-review#goal-2`
- **资源绑定** `editorialGoalRequestId` 来自 `editor-goal-and-weekly-review_capture_20_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-fb07aa2d-a591-5520--d1d62296ffb5a81433348e353239715cd3c3af4af71c640444e31d07639d9e9e"></a>

## [读取资源详情](slices/cap-read-route-read-from-fb07aa2d-a591-5520--d1d62296ffb5a81433348e353239715cd3c3af4af71c640444e31d07639d9e9e.json)

<a id="cap-read-route-read-from-fb07aa2d-a591-5520--d1d62296ffb5a81433348e353239715cd3c3af4af71c640444e31d07639d9e9e--interaction-376873238cb24132127432371ec1e9999f2c36af7801b32f741ff94da34a8779"></a>

### 读取资源详情

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-fc895a48ee0b6868c4c5ceb17df6a0cabe65fa634c230dbe526a42b15f2a6959) · [前端对接](tasks.md#implementation-task-c92b8b2c608e37772bd775133754efbd1da6c04e5af9a0bb76e608b4657f9b1e) · [HTTP 验收](tasks.md#implementation-task-dc78f069e1f66493c782e026e6a047c4e90c582e7127c3d3457dc520fa9a2937)
- **成功结果** `089cd2f9-809f-595b-854c-105042cec326` · `089cd2f9-809f-595b-854c-105042cec326.id` · `089cd2f9-809f-595b-854c-105042cec326.confirmed_at` · `089cd2f9-809f-595b-854c-105042cec326.refunded_minor` · `089cd2f9-809f-595b-854c-105042cec326.free_reaccess_eligible` · `089cd2f9-809f-595b-854c-105042cec326.original_payment_id`

<a id="cap-read-route-read-from-fb07aa2d-a591-5520--d1d62296ffb5a81433348e353239715cd3c3af4af71c640444e31d07639d9e9e--interaction-376873238cb24132127432371ec1e9999f2c36af7801b32f741ff94da34a8779--5bb3b6586c06d3cebe903ba383810d8d4578ecbe20c07945884d2e51a0014448"></a>

#### `read.context-content-subscription-1a9d32ba3c97#get-4`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `read-from-request.discontinuation-refundConfirmationDiscontinuationRefund` · `GET /subscriptions/{contractId}/discontinuation-refund/confirmation`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-read-route-read-from-fb07aa2d-a591-5520--d1d62296ffb5a81433348e353239715cd3c3af4af71c640444e31d07639d9e9e--interaction-84342320761004c9f9c8361d3e5063137d77c265c865ec0da6fda7506b8ebb69"></a>

### 读取资源详情

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#subscribe-1`
- **关联任务** [服务端](tasks.md#implementation-task-fc895a48ee0b6868c4c5ceb17df6a0cabe65fa634c230dbe526a42b15f2a6959) · [前端对接](tasks.md#implementation-task-c92b8b2c608e37772bd775133754efbd1da6c04e5af9a0bb76e608b4657f9b1e) · [HTTP 验收](tasks.md#implementation-task-dc78f069e1f66493c782e026e6a047c4e90c582e7127c3d3457dc520fa9a2937)
- **成功结果** `089cd2f9-809f-595b-854c-105042cec326` · `089cd2f9-809f-595b-854c-105042cec326.id` · `089cd2f9-809f-595b-854c-105042cec326.confirmed_at` · `089cd2f9-809f-595b-854c-105042cec326.refunded_minor` · `089cd2f9-809f-595b-854c-105042cec326.free_reaccess_eligible` · `089cd2f9-809f-595b-854c-105042cec326.original_payment_id`

<a id="cap-read-route-read-from-fb07aa2d-a591-5520--d1d62296ffb5a81433348e353239715cd3c3af4af71c640444e31d07639d9e9e--interaction-84342320761004c9f9c8361d3e5063137d77c265c865ec0da6fda7506b8ebb69--c8b20b79899df09823200f56c0c26c0325cc17ff156622571e0cf997974e70d9"></a>

#### `read.context-content-subscription-1a9d32ba3c97#get-3`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `read-from-request.discontinuation-refundConfirmationDiscontinuationRefund` · `GET /subscriptions/{contractId}/discontinuation-refund/confirmation`
- **场景前置** `subscribe-core#subscribe-1`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_4_0`
- **响应状态** `200`
- **响应提供的关系** `self`

<a id="cap-write-route-branch-relation-request-auth-aa3a21ed2cca4d853ac77d533ee4e785603b6c164d41c8586314bde21fdd562a"></a>

## [发起作者断更违约金申请](slices/cap-write-route-branch-relation-request-auth-aa3a21ed2cca4d853ac77d533ee4e785603b6c164d41c8586314bde21fdd562a.json)

<a id="cap-write-route-branch-relation-request-auth-aa3a21ed2cca4d853ac77d533ee4e785603b6c164d41c8586314bde21fdd562a--interaction-4276a2e1fcd63168ff3982e34544c6fe630eeb370ac2e7eb696860820e646dfa"></a>

### 第1章交稿申请于8月14日09:00 UTC截止。超过截止时间仍未交稿，触发断更违约。平台签约方在作者协议违约补偿分支上向签约作者发起100元的《作者断更违约金申请》。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-ch1` · `author-breach-penalty#breach-penalty#discover`
- **关联任务** [服务端](tasks.md#implementation-task-e271030bd2a482aff2d07167558ab7204721934a8a5cf0e7910fb0ac559cfe45) · [前端对接](tasks.md#implementation-task-d5e49c0c395ec389f1038564371c35c089458bc1b2f70e3d9b1a5cdd0863793b) · [HTTP 验收](tasks.md#implementation-task-7ef6e6955a12d911dab3bb7c1839ed39053da5698cc85b1b8dca98b676687a46)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `missed_request_id` · `service` · `id` · 禁填 · derived
- **输入责任** `penalty_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `43924237-1329-5945-b9ae-d69b9a04be81` · `43924237-1329-5945-b9ae-d69b9a04be81.id` · `43924237-1329-5945-b9ae-d69b9a04be81.started_at` · `43924237-1329-5945-b9ae-d69b9a04be81.expired_at` · `43924237-1329-5945-b9ae-d69b9a04be81.missed_request_id` · `43924237-1329-5945-b9ae-d69b9a04be81.penalty_due_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-branch-relation-request-auth-aa3a21ed2cca4d853ac77d533ee4e785603b6c164d41c8586314bde21fdd562a--interaction-4276a2e1fcd63168ff3982e34544c6fe630eeb370ac2e7eb696860820e646dfa--998b228145596799fa7f165f5e2d334cebf8584cd3adfa3dc5b049e97d46b049"></a>

#### `journey-discontinued-refund` / `author-breach-penalty#breach-penalty`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `branch-relation.request.author-breach-penalty-request.manuscript-deliveryRequestAuthorBreachPenalty` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/compensations/author-breach-penalty`
- **入口资格** 从 `author-breach-penalty#breach-penalty#discover` 提供的当前关系 `ev:compensate-author-breach-penalty` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-ch1` · `author-breach-penalty#breach-penalty#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `capture_31_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:breached-request` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-author-breach-penalty`
- **详情读取** `GET /author-breach-penalty-requests/{authorBreachPenaltyRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.author-breach-penalty-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-23T09:00:00Z"` · `$["id"]` = `"column-discontinued-refund-breach-penalty"` · `$["missed_request_id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["penalty_due_minor"]` = `10000` · `$["started_at"]` = `"2026-08-20T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-branch-relation-request-auth-aa3a21ed2cca4d853ac77d533ee4e785603b6c164d41c8586314bde21fdd562a--interaction-4276a2e1fcd63168ff3982e34544c6fe630eeb370ac2e7eb696860820e646dfa--308fc09cffa2acbc5787045807a56f1b9269e83aeac4d59ec80e8fa3947bf6c6"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `author-breach-penalty#breach-penalty`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `branch-relation.request.author-breach-penalty-request.manuscript-deliveryRequestAuthorBreachPenalty` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/compensations/author-breach-penalty`
- **入口资格** 从 `author-breach-penalty#breach-penalty#discover` 提供的当前关系 `ev:compensate-author-breach-penalty` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-ch1` · `author-breach-penalty#breach-penalty#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `journey-discontinued-refund_capture_31_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:breached-request` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-author-breach-penalty`
- **详情读取** `GET /author-breach-penalty-requests/{authorBreachPenaltyRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.author-breach-penalty-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-23T09:00:00Z"` · `$["id"]` = `"column-discontinued-refund-breach-penalty"` · `$["missed_request_id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["penalty_due_minor"]` = `10000` · `$["started_at"]` = `"2026-08-20T09:00:00Z"`

<a id="cap-write-route-branch-relation-request-auth-aa3a21ed2cca4d853ac77d533ee4e785603b6c164d41c8586314bde21fdd562a--interaction-a4c12a8e79c462688b6b50292a0f757ebb99a2b759b1175c8aceab7da080c112"></a>

### 第1章交稿申请于8月14日09:00 UTC截止。超过截止时间仍未交稿，触发断更违约。平台签约方在作者协议违约补偿分支上向签约作者发起100元的《作者断更违约金申请》。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-ch1` · `author-breach-penalty#breach-penalty#discover`
- **关联任务** [服务端](tasks.md#implementation-task-e271030bd2a482aff2d07167558ab7204721934a8a5cf0e7910fb0ac559cfe45) · [前端对接](tasks.md#implementation-task-d5e49c0c395ec389f1038564371c35c089458bc1b2f70e3d9b1a5cdd0863793b) · [HTTP 验收](tasks.md#implementation-task-7ef6e6955a12d911dab3bb7c1839ed39053da5698cc85b1b8dca98b676687a46)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `missed_request_id` · `service` · `id` · 禁填 · derived
- **输入责任** `penalty_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `43924237-1329-5945-b9ae-d69b9a04be81` · `43924237-1329-5945-b9ae-d69b9a04be81.id` · `43924237-1329-5945-b9ae-d69b9a04be81.started_at` · `43924237-1329-5945-b9ae-d69b9a04be81.expired_at` · `43924237-1329-5945-b9ae-d69b9a04be81.missed_request_id` · `43924237-1329-5945-b9ae-d69b9a04be81.penalty_due_minor`

<a id="cap-write-route-branch-relation-request-auth-aa3a21ed2cca4d853ac77d533ee4e785603b6c164d41c8586314bde21fdd562a--interaction-a4c12a8e79c462688b6b50292a0f757ebb99a2b759b1175c8aceab7da080c112--8afb36e2320b3347e35f46b21f5e4e81230fd3c6e9d3aaef84a2ba1da1b62281"></a>

#### `author-breach-penalty#breach-penalty`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `branch-relation.request.author-breach-penalty-request.manuscript-deliveryRequestAuthorBreachPenalty` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/compensations/author-breach-penalty`
- **入口资格** 从 `author-breach-penalty#breach-penalty#discover` 提供的当前关系 `ev:compensate-author-breach-penalty` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-ch1` · `author-breach-penalty#breach-penalty#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `capture_15_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:breached-request` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-author-breach-penalty`
- **详情读取** `GET /author-breach-penalty-requests/{authorBreachPenaltyRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.author-breach-penalty-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-23T09:00:00Z"` · `$["id"]` = `"column-discontinued-refund-breach-penalty"` · `$["missed_request_id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["penalty_due_minor"]` = `10000` · `$["started_at"]` = `"2026-08-20T09:00:00Z"`

<a id="cap-write-route-branch-relation-request-auth-aa3a21ed2cca4d853ac77d533ee4e785603b6c164d41c8586314bde21fdd562a--interaction-a4c12a8e79c462688b6b50292a0f757ebb99a2b759b1175c8aceab7da080c112--1297c3670697f5d4e7b813dbd895ef9d63028673b52988f8117b5ec836f9a5d8"></a>

#### `read.context-author-creation-e9e119e0688f` / `author-breach-penalty#breach-penalty`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `branch-relation.request.author-breach-penalty-request.manuscript-deliveryRequestAuthorBreachPenalty` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/compensations/author-breach-penalty`
- **入口资格** 从 `author-breach-penalty#breach-penalty#discover` 提供的当前关系 `ev:compensate-author-breach-penalty` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-ch1` · `author-breach-penalty#breach-penalty#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `author-breach-penalty_capture_15_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:breached-request` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-author-breach-penalty`
- **详情读取** `GET /author-breach-penalty-requests/{authorBreachPenaltyRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.author-breach-penalty-completed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-23T09:00:00Z"` · `$["id"]` = `"column-discontinued-refund-breach-penalty"` · `$["missed_request_id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["penalty_due_minor"]` = `10000` · `$["started_at"]` = `"2026-08-20T09:00:00Z"`

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0"></a>

## [登记预付稿费支付凭证](slices/cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0.json)

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-a66d5fef0bdfbe1a63077f071c62d5c823f02e66fba6305d4b95b1c8f3a41ab6"></a>

### 平台签约方向签约作者支付15元预付稿费并出具《预付稿费支付凭证》，后续结算分成时须先抵扣该笔预付款。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ec77d2818259b6d75f525d4da9177d21759675c8bcd05448b927e5c74b6c29fa) · [前端对接](tasks.md#implementation-task-d407d0de0661717d837d4ccc5afa2f6f8908af608bdf64a4666f9abb43fa7b5b) · [HTTP 验收](tasks.md#implementation-task-0a15d1b557f15aea54d85d37fbd6448a62e28af65d92e21b287bae46368f5406)
- **输入责任** `paid_minor` · `user` · `int` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `052d19e6-cf20-5983-b576-c86b86b5be5d` · `052d19e6-cf20-5983-b576-c86b86b5be5d.id` · `052d19e6-cf20-5983-b576-c86b86b5be5d.confirmed_at` · `052d19e6-cf20-5983-b576-c86b86b5be5d.paid_minor`

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-a66d5fef0bdfbe1a63077f071c62d5c823f02e66fba6305d4b95b1c8f3a41ab6--d90771be858971578d0450eb487d80957dc1fa08a6e77349fbae34061b76901f"></a>

#### `author-contract-onboarding#pay-advance`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `confirmConfirmationAdvancePayment` · `POST /author-creations/{contractId}/advance-payment/confirmation`
- **入口资格** 从 `author-contract-onboarding#pay-advance#discover` 提供的当前关系 `ev:confirm-advance-payment` 进入
- **场景前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **资源绑定** `contractId` 来自 `capture_8_0`
- **请求示例** `paid_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /advance-payment-confirmations/{advancePaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-06T12:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-pay-advance"` · `$["paid_minor"]` = `1500`

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-a66d5fef0bdfbe1a63077f071c62d5c823f02e66fba6305d4b95b1c8f3a41ab6--00897e03d095fc17b79021eacf3fa12378ecdc6b36d1fd867d6984ae92a7dc4e"></a>

#### `read.context-author-creation-24691ca224a3` / `author-contract-onboarding#pay-advance`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `confirmConfirmationAdvancePayment` · `POST /author-creations/{contractId}/advance-payment/confirmation`
- **入口资格** 从 `author-contract-onboarding#pay-advance#discover` 提供的当前关系 `ev:confirm-advance-payment` 进入
- **场景前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **资源绑定** `contractId` 来自 `author-contract-onboarding_capture_8_0`
- **请求示例** `paid_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /advance-payment-confirmations/{advancePaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-06T12:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-pay-advance"` · `$["paid_minor"]` = `1500`

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-a66d5fef0bdfbe1a63077f071c62d5c823f02e66fba6305d4b95b1c8f3a41ab6--664cfabfb30cce5c3c71cf97b47d45c1b4fb05e739e8fa79785e0e7512b7e598"></a>

#### `read.context-column-proposal-24691ca224a3` / `author-contract-onboarding#pay-advance`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `confirmConfirmationAdvancePayment` · `POST /author-creations/{contractId}/advance-payment/confirmation`
- **入口资格** 从 `author-contract-onboarding#pay-advance#discover` 提供的当前关系 `ev:confirm-advance-payment` 进入
- **场景前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **资源绑定** `contractId` 来自 `author-contract-onboarding_capture_8_0`
- **请求示例** `paid_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /advance-payment-confirmations/{advancePaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-06T12:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-pay-advance"` · `$["paid_minor"]` = `1500`

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-e1422ce339f12e31d9a713329d300a9b556296c1ce231853bd3627ba35ec2d40"></a>

### 平台签约方向签约作者支付15元预付稿费并出具《预付稿费支付凭证》，后续结算分成时须先抵扣该笔预付款。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ec77d2818259b6d75f525d4da9177d21759675c8bcd05448b927e5c74b6c29fa) · [前端对接](tasks.md#implementation-task-d407d0de0661717d837d4ccc5afa2f6f8908af608bdf64a4666f9abb43fa7b5b) · [HTTP 验收](tasks.md#implementation-task-0a15d1b557f15aea54d85d37fbd6448a62e28af65d92e21b287bae46368f5406)
- **输入责任** `paid_minor` · `user` · `int` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `052d19e6-cf20-5983-b576-c86b86b5be5d` · `052d19e6-cf20-5983-b576-c86b86b5be5d.id` · `052d19e6-cf20-5983-b576-c86b86b5be5d.confirmed_at` · `052d19e6-cf20-5983-b576-c86b86b5be5d.paid_minor`

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-e1422ce339f12e31d9a713329d300a9b556296c1ce231853bd3627ba35ec2d40--2119254f3f7886ef0a82cbb40587e1bf973e22e238d6deeaa46b629a399c4a2d"></a>

#### `author-breach-penalty` / `author-contract-onboarding#pay-advance`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `confirmConfirmationAdvancePayment` · `POST /author-creations/{contractId}/advance-payment/confirmation`
- **入口资格** 从 `author-contract-onboarding#pay-advance#discover` 提供的当前关系 `ev:confirm-advance-payment` 进入
- **场景前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **资源绑定** `contractId` 来自 `capture_8_0`
- **请求示例** `paid_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /advance-payment-confirmations/{advancePaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-06T12:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-pay-advance"` · `$["paid_minor"]` = `1500`

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-e1422ce339f12e31d9a713329d300a9b556296c1ce231853bd3627ba35ec2d40--490f09c708c55dfe64c056622e7865e25e6ab0fa1e8339fd246ad04fb089d196"></a>

#### `read.context-author-creation-e9e119e0688f` / `author-contract-onboarding#pay-advance`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `confirmConfirmationAdvancePayment` · `POST /author-creations/{contractId}/advance-payment/confirmation`
- **入口资格** 从 `author-contract-onboarding#pay-advance#discover` 提供的当前关系 `ev:confirm-advance-payment` 进入
- **场景前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **资源绑定** `contractId` 来自 `author-breach-penalty_capture_8_0`
- **请求示例** `paid_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /advance-payment-confirmations/{advancePaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-06T12:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-pay-advance"` · `$["paid_minor"]` = `1500`

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-f0c407d886dcd122c67e4802a97f144065fc2642eb6a079be23ff3c9467c4e89"></a>

### 平台签约方向签约作者支付15元预付稿费并出具《预付稿费支付凭证》，后续结算分成时须先抵扣该笔预付款。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ec77d2818259b6d75f525d4da9177d21759675c8bcd05448b927e5c74b6c29fa) · [前端对接](tasks.md#implementation-task-d407d0de0661717d837d4ccc5afa2f6f8908af608bdf64a4666f9abb43fa7b5b) · [HTTP 验收](tasks.md#implementation-task-0a15d1b557f15aea54d85d37fbd6448a62e28af65d92e21b287bae46368f5406)
- **输入责任** `paid_minor` · `user` · `int` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `052d19e6-cf20-5983-b576-c86b86b5be5d` · `052d19e6-cf20-5983-b576-c86b86b5be5d.id` · `052d19e6-cf20-5983-b576-c86b86b5be5d.confirmed_at` · `052d19e6-cf20-5983-b576-c86b86b5be5d.paid_minor`

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-f0c407d886dcd122c67e4802a97f144065fc2642eb6a079be23ff3c9467c4e89--be4f6a7821ad9995024787695aa079e339b9853f3f009e71c35bcae1163194e1"></a>

#### `journey-monthly-royalty` / `author-contract-onboarding#pay-advance`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `confirmConfirmationAdvancePayment` · `POST /author-creations/{contractId}/advance-payment/confirmation`
- **入口资格** 从 `author-contract-onboarding#pay-advance#discover` 提供的当前关系 `ev:confirm-advance-payment` 进入
- **场景前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **资源绑定** `contractId` 来自 `capture_40_0`
- **请求示例** `paid_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /advance-payment-confirmations/{advancePaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-06T12:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-pay-advance"` · `$["paid_minor"]` = `1500`

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-f0c407d886dcd122c67e4802a97f144065fc2642eb6a079be23ff3c9467c4e89--25b5cf9d77fb4c4319d3134179c82e797c166cb5dce2396a3dcd1deddcf74c2a"></a>

#### `read.context-author-creation-0ad5b1432534` / `author-contract-onboarding#pay-advance`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `confirmConfirmationAdvancePayment` · `POST /author-creations/{contractId}/advance-payment/confirmation`
- **入口资格** 从 `author-contract-onboarding#pay-advance#discover` 提供的当前关系 `ev:confirm-advance-payment` 进入
- **场景前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_40_0`
- **请求示例** `paid_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /advance-payment-confirmations/{advancePaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-06T12:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-pay-advance"` · `$["paid_minor"]` = `1500`

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-f7e6a927817ba6ae0e1d2345310ce9aface9fe3445ac9cdd6cff8f79d65411e1"></a>

### 平台签约方向签约作者支付15元预付稿费并出具《预付稿费支付凭证》，后续结算分成时须先抵扣该笔预付款。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ec77d2818259b6d75f525d4da9177d21759675c8bcd05448b927e5c74b6c29fa) · [前端对接](tasks.md#implementation-task-d407d0de0661717d837d4ccc5afa2f6f8908af608bdf64a4666f9abb43fa7b5b) · [HTTP 验收](tasks.md#implementation-task-0a15d1b557f15aea54d85d37fbd6448a62e28af65d92e21b287bae46368f5406)
- **输入责任** `paid_minor` · `user` · `int` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `052d19e6-cf20-5983-b576-c86b86b5be5d` · `052d19e6-cf20-5983-b576-c86b86b5be5d.id` · `052d19e6-cf20-5983-b576-c86b86b5be5d.confirmed_at` · `052d19e6-cf20-5983-b576-c86b86b5be5d.paid_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/paid_minor` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-f7e6a927817ba6ae0e1d2345310ce9aface9fe3445ac9cdd6cff8f79d65411e1--25a3c8f299d22d664f0e422519bdae96078755a8a2190c532775ab513d6e942b"></a>

#### `journey-discontinued-refund` / `author-contract-onboarding#pay-advance`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `confirmConfirmationAdvancePayment` · `POST /author-creations/{contractId}/advance-payment/confirmation`
- **入口资格** 从 `author-contract-onboarding#pay-advance#discover` 提供的当前关系 `ev:confirm-advance-payment` 进入
- **场景前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **资源绑定** `contractId` 来自 `capture_24_0`
- **请求示例** `paid_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /advance-payment-confirmations/{advancePaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-06T12:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-pay-advance"` · `$["paid_minor"]` = `1500`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 422` `input.invalid` `/paid_minor` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-052d19e6-cf20-5983-b-0ac85188b2c1fc1f87815012cc55ec53c7f9e1222d9b5566814471dc41a6b1e0--interaction-f7e6a927817ba6ae0e1d2345310ce9aface9fe3445ac9cdd6cff8f79d65411e1--113ad1602bdac5b0046929cebbf64cfff926aa206af3986e6ddeee6518109758"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `author-contract-onboarding#pay-advance`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `confirmConfirmationAdvancePayment` · `POST /author-creations/{contractId}/advance-payment/confirmation`
- **入口资格** 从 `author-contract-onboarding#pay-advance#discover` 提供的当前关系 `ev:confirm-advance-payment` 进入
- **场景前置** `author-contract-onboarding#request-advance` · `author-contract-onboarding#pay-advance#discover`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_24_0`
- **请求示例** `paid_minor` = `1500`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /advance-payment-confirmations/{advancePaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-06T12:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-pay-advance"` · `$["paid_minor"]` = `1500`

<a id="cap-write-route-confirm-089cd2f9-809f-595b-8-f736e93b19619de079588b7f70871480067858bfa66d304fcd0c6bbeb7126577"></a>

## [登记断更退款及免付回执](slices/cap-write-route-confirm-089cd2f9-809f-595b-8-f736e93b19619de079588b7f70871480067858bfa66d304fcd0c6bbeb7126577.json)

<a id="cap-write-route-confirm-089cd2f9-809f-595b-8-f736e93b19619de079588b7f70871480067858bfa66d304fcd0c6bbeb7126577--interaction-966416853280fe7af413d8f9900c691a5b812df5104c35df2eaeb0485a364afb"></a>

### 内容提供方在退款窗口内完成39元全额退款，向订阅方出具《断更退款及免付回执》，并确认若该专栏再次上架时订阅方享有免付免费阅读资格。

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `reader-discontinued-refund#request-refund` · `reader-discontinued-refund#refunded#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ada7966491611654e4ea3299632430a6e925cb101cb94a268f814dfe349833e8) · [前端对接](tasks.md#implementation-task-142d452656a39c642c0f7508fa5ea7b0768b7ef06e5f01d5d0d58ae7a6dd30ec) · [HTTP 验收](tasks.md#implementation-task-470b1ac7d6021bff418d4959080329f7a29608f5ef389a8a04a084a42ee9fb3c)
- **输入责任** `refunded_minor` · `user` · `int` · 必填
- **输入责任** `free_reaccess_eligible` · `user` · `bool` · 必填
- **输入责任** `original_payment_id` · `user` · `id` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `089cd2f9-809f-595b-854c-105042cec326` · `089cd2f9-809f-595b-854c-105042cec326.id` · `089cd2f9-809f-595b-854c-105042cec326.confirmed_at` · `089cd2f9-809f-595b-854c-105042cec326.refunded_minor` · `089cd2f9-809f-595b-854c-105042cec326.free_reaccess_eligible` · `089cd2f9-809f-595b-854c-105042cec326.original_payment_id`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/free_reaccess_eligible` · 停止当前操作
- **失败与恢复** state.deadline\_expired · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-089cd2f9-809f-595b-8-f736e93b19619de079588b7f70871480067858bfa66d304fcd0c6bbeb7126577--interaction-966416853280fe7af413d8f9900c691a5b812df5104c35df2eaeb0485a364afb--857982f0a295a50397a000e6f5b50e870d8a3655d898794411a6b34ced40706f"></a>

#### `journey-discontinued-refund` / `reader-discontinued-refund#refunded`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `confirmConfirmationDiscontinuationRefund` · `POST /subscriptions/{contractId}/discontinuation-refund/confirmation`
- **入口资格** 从 `reader-discontinued-refund#refunded#discover` 提供的当前关系 `ev:confirm-discontinuation-refund` 进入
- **场景前置** `reader-discontinued-refund#request-refund` · `reader-discontinued-refund#refunded#discover`
- **资源绑定** `contractId` 来自 `capture_4_0`
- **请求示例** `free_reaccess_eligible` = `true` · `original_payment_id` = `"author-onboarding-and-royalty-paid-1"` · `refunded_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /discontinuation-refund-confirmations/{discontinuationRefundConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-29T12:00:00Z"` · `$["free_reaccess_eligible"]` = `true` · `$["id"]` = `"column-discontinued-refund-refunded"` · `$["original_payment_id"]` = `"author-onboarding-and-royalty-paid-1"` · `$["refunded_minor"]` = `3900`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 422` `input.invalid` `/free_reaccess_eligible` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-089cd2f9-809f-595b-8-f736e93b19619de079588b7f70871480067858bfa66d304fcd0c6bbeb7126577--interaction-966416853280fe7af413d8f9900c691a5b812df5104c35df2eaeb0485a364afb--e74fbea752e3d3d8597abf5cfae196aed72d6982c440431f57b9bd80861e4675"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `reader-discontinued-refund#refunded`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `confirmConfirmationDiscontinuationRefund` · `POST /subscriptions/{contractId}/discontinuation-refund/confirmation`
- **入口资格** 从 `reader-discontinued-refund#refunded#discover` 提供的当前关系 `ev:confirm-discontinuation-refund` 进入
- **场景前置** `reader-discontinued-refund#request-refund` · `reader-discontinued-refund#refunded#discover`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_4_0`
- **请求示例** `free_reaccess_eligible` = `true` · `original_payment_id` = `"author-onboarding-and-royalty-paid-1"` · `refunded_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /discontinuation-refund-confirmations/{discontinuationRefundConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-29T12:00:00Z"` · `$["free_reaccess_eligible"]` = `true` · `$["id"]` = `"column-discontinued-refund-refunded"` · `$["original_payment_id"]` = `"author-onboarding-and-royalty-paid-1"` · `$["refunded_minor"]` = `3900`

<a id="cap-write-route-confirm-0c59e394-a1a0-5266-b-cf3b37ff8066830a16d3bc7c35043f0b70019017b7bb71a3ea662331de732f42"></a>

## [登记周度进度核验确认](slices/cap-write-route-confirm-0c59e394-a1a0-5266-b-cf3b37ff8066830a16d3bc7c35043f0b70019017b7bb71a3ea662331de732f42.json)

<a id="cap-write-route-confirm-0c59e394-a1a0-5266-b-cf3b37ff8066830a16d3bc7c35043f0b70019017b7bb71a3ea662331de732f42--interaction-c651f7647745019fdeb2e58966894c14d959fe4c37351336d9ff0bdadbc5edcd"></a>

### 负责专栏编辑跨合同引用作者的两份《章节交稿确认》，向内容主编出具《周度进度核验确认》，实证已交稿2章且进度达标。

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#weekly-review-req` · `editorial-manuscript-delivery#deliver-ch1` · `editorial-manuscript-delivery#deliver-ch2` · `editor-goal-and-weekly-review#weekly-review-confirm#discover`
- **关联任务** [服务端](tasks.md#implementation-task-8c4183e8f32375816023e94c7b6b8c4855b7f5b3a7f1892f461fe7135c0c5758) · [前端对接](tasks.md#implementation-task-aa00aeaa9be96e071bce76fef5519fcdc0b1d6fb978343a669a8f0d3d6a97dc1) · [HTTP 验收](tasks.md#implementation-task-627849e2b8f29e5bd29b900c4be9ac59984858c41e9d0e538af266f3672ef8dc)
- **输入责任** `verified_chapters_count` · `user` · `int` · 必填
- **输入责任** `on_track` · `user` · `bool` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `0c59e394-a1a0-5266-b903-f0798371dfb1` · `0c59e394-a1a0-5266-b903-f0798371dfb1.id` · `0c59e394-a1a0-5266-b903-f0798371dfb1.confirmed_at` · `0c59e394-a1a0-5266-b903-f0798371dfb1.verified_chapters_count` · `0c59e394-a1a0-5266-b903-f0798371dfb1.on_track`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/on_track` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-0c59e394-a1a0-5266-b-cf3b37ff8066830a16d3bc7c35043f0b70019017b7bb71a3ea662331de732f42--interaction-c651f7647745019fdeb2e58966894c14d959fe4c37351336d9ff0bdadbc5edcd--975689d4f0e9ce7138eead8e71faefbd0b3b9c4a7e3b7de1d669364507b420b7"></a>

#### `editor-goal-and-weekly-review#weekly-review-confirm`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `confirmConfirmationWeeklyReview` · `POST /weekly-review-requests/{weeklyReviewRequestId}/confirmation`
- **入口资格** 从 `editor-goal-and-weekly-review#weekly-review-confirm#discover` 提供的当前关系 `ev:confirm-weekly-review` 进入
- **场景前置** `editor-goal-and-weekly-review#weekly-review-req` · `editorial-manuscript-delivery#deliver-ch1` · `editorial-manuscript-delivery#deliver-ch2` · `editor-goal-and-weekly-review#weekly-review-confirm#discover`
- **资源绑定** `weeklyReviewRequestId` 来自 `capture_25_0`
- **请求示例** `on_track` = `true` · `verified_chapters_count` = `2`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:upstream`
- **详情读取** `GET /weekly-review-confirmations/{weeklyReviewConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-14T15:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-weekly-review-confirm"` · `$["on_track"]` = `true` · `$["verified_chapters_count"]` = `2`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 422` `input.invalid` `/on_track` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-0c59e394-a1a0-5266-b-cf3b37ff8066830a16d3bc7c35043f0b70019017b7bb71a3ea662331de732f42--interaction-c651f7647745019fdeb2e58966894c14d959fe4c37351336d9ff0bdadbc5edcd--170a2802bbfb583c9ab0eba67f7bf829f52b35bf128b5db466aef0ce33b98d18"></a>

#### `read.context-editor-performance-8f69828a9eba` / `editor-goal-and-weekly-review#weekly-review-confirm`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `confirmConfirmationWeeklyReview` · `POST /weekly-review-requests/{weeklyReviewRequestId}/confirmation`
- **入口资格** 从 `editor-goal-and-weekly-review#weekly-review-confirm#discover` 提供的当前关系 `ev:confirm-weekly-review` 进入
- **场景前置** `editor-goal-and-weekly-review#weekly-review-req` · `editorial-manuscript-delivery#deliver-ch1` · `editorial-manuscript-delivery#deliver-ch2` · `editor-goal-and-weekly-review#weekly-review-confirm#discover`
- **资源绑定** `weeklyReviewRequestId` 来自 `editor-goal-and-weekly-review_capture_25_0`
- **请求示例** `on_track` = `true` · `verified_chapters_count` = `2`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:upstream`
- **详情读取** `GET /weekly-review-confirmations/{weeklyReviewConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-14T15:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-weekly-review-confirm"` · `$["on_track"]` = `true` · `$["verified_chapters_count"]` = `2`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db"></a>

## [登记预付账户缴存确认](slices/cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db.json)

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-3e0555499437b68435818af2809d7e7c9e7dd8e2a5bf93d466c13858d981d7b8"></a>

### 预付账户持有人缴存100元并签发《预付账户缴存确认》。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `sub1/@payment-proof-slot/fund-prepaid-account#request-funding` · `sub1/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **关联任务** [服务端](tasks.md#implementation-task-2fe5fb2333fc2cac9e5fd2307529ce3cb320661a8ade522a1eb3c132ce2c4a40) · [前端对接](tasks.md#implementation-task-4e5ecfc4d3fc84d81a25b32edce1dbb64bde7fb5235cb50d76fa07a9179453e2) · [HTTP 验收](tasks.md#implementation-task-2aec037c354ee3f52a940f90aa3ad49bb701e8b0894d75fce2f2e252ec97de95)
- **输入责任** `paid_minor` · `user` · `int` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `35686bd3-15ff-5312-8cb3-83f3bfb9918e` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.id` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.confirmed_at` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.paid_minor`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-3e0555499437b68435818af2809d7e7c9e7dd8e2a5bf93d466c13858d981d7b8--35a6f8b04ff62636d89c203be1a4b852cb79d1f1ca0265ac520f6a971323faa1"></a>

#### `journey-monthly-royalty` / `sub1/@payment-proof-slot/fund-prepaid-account#confirm-funding`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `confirmConfirmationPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **入口资格** 从 `sub1/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover` 提供的当前关系 `ev:confirm-prepaid-funding` 进入
- **场景前置** `sub1/@payment-proof-slot/fund-prepaid-account#request-funding` · `sub1/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-prepaid-deduction`
- **详情读取** `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T08:45:00Z"` · `$["id"]` = `"story-73-75-62-31-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-63-6f-6e-66-69-72-6d-2d-66-75-6e-64-69-6e-67"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-3e0555499437b68435818af2809d7e7c9e7dd8e2a5bf93d466c13858d981d7b8--02a9f552b014d503cfaa3832d0b59117f9d7af5ccb71a084affbcdff3e1db2f6"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub1/@payment-proof-slot/fund-prepaid-account#confirm-funding`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `confirmConfirmationPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **入口资格** 从 `sub1/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover` 提供的当前关系 `ev:confirm-prepaid-funding` 进入
- **场景前置** `sub1/@payment-proof-slot/fund-prepaid-account#request-funding` · `sub1/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_10_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-prepaid-deduction`
- **详情读取** `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T08:45:00Z"` · `$["id"]` = `"story-73-75-62-31-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-63-6f-6e-66-69-72-6d-2d-66-75-6e-64-69-6e-67"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-5496cbd4be9aa0eaf53fb0702a7b2c0c15cbe69eafe30a0f18c3b8ab31bdd7d5"></a>

### 预付账户持有人缴存100元并签发《预付账户缴存确认》。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `fund-prepaid-account#request-funding` · `fund-prepaid-account#confirm-funding#discover`
- **关联任务** [服务端](tasks.md#implementation-task-2fe5fb2333fc2cac9e5fd2307529ce3cb320661a8ade522a1eb3c132ce2c4a40) · [前端对接](tasks.md#implementation-task-4e5ecfc4d3fc84d81a25b32edce1dbb64bde7fb5235cb50d76fa07a9179453e2) · [HTTP 验收](tasks.md#implementation-task-2aec037c354ee3f52a940f90aa3ad49bb701e8b0894d75fce2f2e252ec97de95)
- **输入责任** `paid_minor` · `user` · `int` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `35686bd3-15ff-5312-8cb3-83f3bfb9918e` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.id` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.confirmed_at` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.paid_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/paid_minor` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-5496cbd4be9aa0eaf53fb0702a7b2c0c15cbe69eafe30a0f18c3b8ab31bdd7d5--38ec937d4645091dd480d9957d5530e10a7e100f962233fc77c7c77f856611e5"></a>

#### `fund-prepaid-account#confirm-funding`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `confirmConfirmationPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **入口资格** 从 `fund-prepaid-account#confirm-funding#discover` 提供的当前关系 `ev:confirm-prepaid-funding` 进入
- **场景前置** `fund-prepaid-account#request-funding` · `fund-prepaid-account#confirm-funding#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-prepaid-deduction`
- **详情读取** `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T08:45:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-confirm-funding"` · `$["paid_minor"]` = `10000`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 422` `input.invalid` `/paid_minor` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-5496cbd4be9aa0eaf53fb0702a7b2c0c15cbe69eafe30a0f18c3b8ab31bdd7d5--01aee85512ecaad0296883b912aa79816d51f68f3b8ca2480702371dffa01be4"></a>

#### `read.context-prepaid-account-8c94e6206e4b` / `fund-prepaid-account#confirm-funding`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `confirmConfirmationPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **入口资格** 从 `fund-prepaid-account#confirm-funding#discover` 提供的当前关系 `ev:confirm-prepaid-funding` 进入
- **场景前置** `fund-prepaid-account#request-funding` · `fund-prepaid-account#confirm-funding#discover`
- **资源绑定** `contractId` 来自 `fund-prepaid-account_capture_1_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-prepaid-deduction`
- **详情读取** `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T08:45:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-confirm-funding"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-7efcfec38eac4f93d43b018f172c86adf3c66e7aae7b3605ab28e9b9d2ed05bc"></a>

### 预付账户持有人缴存100元并签发《预付账户缴存确认》。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **关联任务** [服务端](tasks.md#implementation-task-2fe5fb2333fc2cac9e5fd2307529ce3cb320661a8ade522a1eb3c132ce2c4a40) · [前端对接](tasks.md#implementation-task-4e5ecfc4d3fc84d81a25b32edce1dbb64bde7fb5235cb50d76fa07a9179453e2) · [HTTP 验收](tasks.md#implementation-task-2aec037c354ee3f52a940f90aa3ad49bb701e8b0894d75fce2f2e252ec97de95)
- **输入责任** `paid_minor` · `user` · `int` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `35686bd3-15ff-5312-8cb3-83f3bfb9918e` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.id` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.confirmed_at` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.paid_minor`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-7efcfec38eac4f93d43b018f172c86adf3c66e7aae7b3605ab28e9b9d2ed05bc--01565640b3d569b5f967ecf5c9b613e0cc0325047656555316e108283b187ff3"></a>

#### `journey-subscribe-prepaid` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `confirmConfirmationPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover` 提供的当前关系 `ev:confirm-prepaid-funding` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **资源绑定** `contractId` 来自 `capture_7_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-prepaid-deduction`
- **详情读取** `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T08:45:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-63-6f-6e-66-69-72-6d-2d-66-75-6e-64-69-6e-67"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-7efcfec38eac4f93d43b018f172c86adf3c66e7aae7b3605ab28e9b9d2ed05bc--f5beac807e0ee65355f9a9f3915d5991c7b3651c1dd0d68eb0de2fae31352251"></a>

#### `read.context-content-subscription-7a9541634335` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `confirmConfirmationPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover` 提供的当前关系 `ev:confirm-prepaid-funding` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_7_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-prepaid-deduction`
- **详情读取** `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T08:45:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-63-6f-6e-66-69-72-6d-2d-66-75-6e-64-69-6e-67"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-7efcfec38eac4f93d43b018f172c86adf3c66e7aae7b3605ab28e9b9d2ed05bc--848c99a3ab9f11b8d2950a6a7e5b53e0c3e0db5200a4f64472aac793963fef2f"></a>

#### `read.context-prepaid-account-7a9541634335` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `confirmConfirmationPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover` 提供的当前关系 `ev:confirm-prepaid-funding` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_7_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-prepaid-deduction`
- **详情读取** `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T08:45:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-63-6f-6e-66-69-72-6d-2d-66-75-6e-64-69-6e-67"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-a2dced3c1509e144835a5df6d7817cbf4996e1beffeb047693018faf16294f53"></a>

### 预付账户持有人缴存100元并签发《预付账户缴存确认》。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `sub2/@payment-proof-slot/fund-prepaid-account#request-funding` · `sub2/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **关联任务** [服务端](tasks.md#implementation-task-2fe5fb2333fc2cac9e5fd2307529ce3cb320661a8ade522a1eb3c132ce2c4a40) · [前端对接](tasks.md#implementation-task-4e5ecfc4d3fc84d81a25b32edce1dbb64bde7fb5235cb50d76fa07a9179453e2) · [HTTP 验收](tasks.md#implementation-task-2aec037c354ee3f52a940f90aa3ad49bb701e8b0894d75fce2f2e252ec97de95)
- **输入责任** `paid_minor` · `user` · `int` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `35686bd3-15ff-5312-8cb3-83f3bfb9918e` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.id` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.confirmed_at` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.paid_minor`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-a2dced3c1509e144835a5df6d7817cbf4996e1beffeb047693018faf16294f53--86543187abd6e3ec4a179e3004ca98a0489336b35494706a971529a1280c7b26"></a>

#### `journey-monthly-royalty` / `sub2/@payment-proof-slot/fund-prepaid-account#confirm-funding`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `confirmConfirmationPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **入口资格** 从 `sub2/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover` 提供的当前关系 `ev:confirm-prepaid-funding` 进入
- **场景前置** `sub2/@payment-proof-slot/fund-prepaid-account#request-funding` · `sub2/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **资源绑定** `contractId` 来自 `capture_26_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-prepaid-deduction`
- **详情读取** `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T08:45:00Z"` · `$["id"]` = `"story-73-75-62-32-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-63-6f-6e-66-69-72-6d-2d-66-75-6e-64-69-6e-67"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-a2dced3c1509e144835a5df6d7817cbf4996e1beffeb047693018faf16294f53--e4b6f98b701fa3c469ee7b25ec8555f0e0bab3874c188e7035d4fe28ecbbc642"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub2/@payment-proof-slot/fund-prepaid-account#confirm-funding`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `confirmConfirmationPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **入口资格** 从 `sub2/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover` 提供的当前关系 `ev:confirm-prepaid-funding` 进入
- **场景前置** `sub2/@payment-proof-slot/fund-prepaid-account#request-funding` · `sub2/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_26_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-prepaid-deduction`
- **详情读取** `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T08:45:00Z"` · `$["id"]` = `"story-73-75-62-32-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-63-6f-6e-66-69-72-6d-2d-66-75-6e-64-69-6e-67"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-cfc7fbb11580b686733480aa56b85053b1fbc96de4bf31f9b5487ca9b215ad1a"></a>

### 预付账户持有人缴存100元并签发《预付账户缴存确认》。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **关联任务** [服务端](tasks.md#implementation-task-2fe5fb2333fc2cac9e5fd2307529ce3cb320661a8ade522a1eb3c132ce2c4a40) · [前端对接](tasks.md#implementation-task-4e5ecfc4d3fc84d81a25b32edce1dbb64bde7fb5235cb50d76fa07a9179453e2) · [HTTP 验收](tasks.md#implementation-task-2aec037c354ee3f52a940f90aa3ad49bb701e8b0894d75fce2f2e252ec97de95)
- **输入责任** `paid_minor` · `user` · `int` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `35686bd3-15ff-5312-8cb3-83f3bfb9918e` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.id` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.confirmed_at` · `35686bd3-15ff-5312-8cb3-83f3bfb9918e.paid_minor`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-cfc7fbb11580b686733480aa56b85053b1fbc96de4bf31f9b5487ca9b215ad1a--80350ccf18f9a1105f060a225775915de838379ae92d4d6aa2f844e96959a0c3"></a>

#### `journey-discontinued-refund` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `confirmConfirmationPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover` 提供的当前关系 `ev:confirm-prepaid-funding` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **资源绑定** `contractId` 来自 `capture_7_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-prepaid-deduction`
- **详情读取** `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T08:45:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-63-6f-6e-66-69-72-6d-2d-66-75-6e-64-69-6e-67"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-35686bd3-15ff-5312-8-05040784b4095cab6beffff8817289c580dee4a3f9f3b387d5ac039d8f1f08db--interaction-cfc7fbb11580b686733480aa56b85053b1fbc96de4bf31f9b5487ca9b215ad1a--d6b8570659d5d12e6ea9187d4fb4b9a6d2cfb449ccea9a2cce7140627183fbfa"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `confirmConfirmationPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover` 提供的当前关系 `ev:confirm-prepaid-funding` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding#discover`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_7_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-prepaid-deduction`
- **详情读取** `GET /prepaid-funding-confirmations/{prepaidFundingConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T08:45:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-63-6f-6e-66-69-72-6d-2d-66-75-6e-64-69-6e-67"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-3cb14aa1-30f3-58e5-b-e7d2cdfad6c905fa0a65e9133410b3b7cee7d92725e5bbba20a63c81abac5415"></a>

## [登记扣款授权回执](slices/cap-write-route-confirm-3cb14aa1-30f3-58e5-b-e7d2cdfad6c905fa0a65e9133410b3b7cee7d92725e5bbba20a63c81abac5415.json)

<a id="cap-write-route-confirm-3cb14aa1-30f3-58e5-b-e7d2cdfad6c905fa0a65e9133410b3b7cee7d92725e5bbba20a63c81abac5415--interaction-eb9ba7d560c6cb8cc7baedbe3a0c31604c19fd50a5520d1cab07e21fe06b4811"></a>

### 签发

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit` · `subscribe-core/@payment-proof-slot/third-party-pay#authorize#discover`
- **关联任务** [服务端](tasks.md#implementation-task-9598132f8eb55bfd5295dfc5d0ce3211918588c3ea84dc57f674ddc96e10446c) · [前端对接](tasks.md#implementation-task-7e34604d6b7c49baaa0439b887291201224277a776d45a7e767981753bc3aab7) · [HTTP 验收](tasks.md#implementation-task-80fbfb4c5bb4e3210f1cd0ad5a072dc045d1a1a114dc6d6a5f87785a0aa0b71b)
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `3cb14aa1-30f3-58e5-b20e-6fccf7481e36` · `3cb14aa1-30f3-58e5-b20e-6fccf7481e36.id` · `3cb14aa1-30f3-58e5-b20e-6fccf7481e36.confirmed_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-3cb14aa1-30f3-58e5-b-e7d2cdfad6c905fa0a65e9133410b3b7cee7d92725e5bbba20a63c81abac5415--interaction-eb9ba7d560c6cb8cc7baedbe3a0c31604c19fd50a5520d1cab07e21fe06b4811--d0fcf9a3afa7acc88b0126fe6d66820b3e1f069af8f023c82926904f09bc4174"></a>

#### `journey-subscribe-third-party` / `subscribe-core/@payment-proof-slot/third-party-pay#authorize`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `confirmConfirmationAuthorization` · `POST /payment-mandates/{contractId}/authorization/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/third-party-pay#authorize#discover` 提供的当前关系 `ev:confirm-authorization` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit` · `subscribe-core/@payment-proof-slot/third-party-pay#authorize#discover`
- **资源绑定** `contractId` 来自 `capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-transfer`
- **详情读取** `GET /authorization-confirmations/{authorizationConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T10:00:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-74-68-69-72-64-2d-70-61-72-74-79-2d-70-61-79-23-61-75-74-68-6f-72-69-7a-65"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-3cb14aa1-30f3-58e5-b-e7d2cdfad6c905fa0a65e9133410b3b7cee7d92725e5bbba20a63c81abac5415--interaction-eb9ba7d560c6cb8cc7baedbe3a0c31604c19fd50a5520d1cab07e21fe06b4811--0d789f1aa3ddc2052ee933e4cd8381af447ec3d27446493863cedfa301466651"></a>

#### `read.context-third-party-payment-193227ea7f82` / `subscribe-core/@payment-proof-slot/third-party-pay#authorize`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `confirmConfirmationAuthorization` · `POST /payment-mandates/{contractId}/authorization/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/third-party-pay#authorize#discover` 提供的当前关系 `ev:confirm-authorization` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit` · `subscribe-core/@payment-proof-slot/third-party-pay#authorize#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:request-transfer`
- **详情读取** `GET /authorization-confirmations/{authorizationConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T10:00:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-74-68-69-72-64-2d-70-61-72-74-79-2d-70-61-79-23-61-75-74-68-6f-72-69-7a-65"`

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb"></a>

## [登记预付费扣款凭证](slices/cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb.json)

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-2c50e604b1ed12661a4ff7654681730bc203e3eaaed0cc79abe539aa6ada856e"></a>

### 预付账户发行方按《预付费扣款申请》扣款39元，向预付账户持有人出具《预付费扣款凭证》。这份凭证作为该笔订阅付款的《订阅到账依据》。

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-86dc2458e0651d8e1d2910836b42ba7665613a6de1573beab7dbf65d453e1bc7) · [前端对接](tasks.md#implementation-task-a5f942c405ea3782fddd151943a107233f35d9d8dd37b057212a87beb5daab36) · [HTTP 验收](tasks.md#implementation-task-1dcc69dabc4ef8c3434f56fed0781bc64636d0f2f25bf6263427de0eef409065)
- **输入责任** `bill_id` · `service` · `id` · 禁填 · derived
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `61987c58-6813-585f-ab09-e5cff42129f3` · `61987c58-6813-585f-ab09-e5cff42129f3.id` · `61987c58-6813-585f-ab09-e5cff42129f3.confirmed_at` · `61987c58-6813-585f-ab09-e5cff42129f3.bill_id` · `61987c58-6813-585f-ab09-e5cff42129f3.paid_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-2c50e604b1ed12661a4ff7654681730bc203e3eaaed0cc79abe539aa6ada856e--46d70d950427e4dc34ec5e31f0c98d086d03350c260b8cc15f7bfb633e970915"></a>

#### `journey-subscribe-prepaid` / `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `confirmConfirmationPrepaidDeduction` · `POST /prepaid-deduction-requests/{prepaidDeductionRequestId}/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1#discover` 提供的当前关系 `ev:confirm-prepaid-deduction` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **资源绑定** `prepaidDeductionRequestId` 来自 `capture_13_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /prepaid-deduction-confirmations/{prepaidDeductionConfirmationId}`
- **可读取的响应事实** `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["confirmed_at"]` = `"2026-08-10T09:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"` · `$["paid_minor"]` = `3900`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/bill_id` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-2c50e604b1ed12661a4ff7654681730bc203e3eaaed0cc79abe539aa6ada856e--801b95fed70b8a79ba6ec97234ca58b4021c0e1a48eb741ab48eb5335d7ee25a"></a>

#### `read.context-content-subscription-7a9541634335` / `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `confirmConfirmationPrepaidDeduction` · `POST /prepaid-deduction-requests/{prepaidDeductionRequestId}/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1#discover` 提供的当前关系 `ev:confirm-prepaid-deduction` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **资源绑定** `prepaidDeductionRequestId` 来自 `journey-subscribe-prepaid_capture_13_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /prepaid-deduction-confirmations/{prepaidDeductionConfirmationId}`
- **可读取的响应事实** `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["confirmed_at"]` = `"2026-08-10T09:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"` · `$["paid_minor"]` = `3900`

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-2c50e604b1ed12661a4ff7654681730bc203e3eaaed0cc79abe539aa6ada856e--e4e9b69122af8f68c81e1f72d890147898f7c3add899167f47581b010e03765c"></a>

#### `read.context-prepaid-account-7a9541634335` / `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `confirmConfirmationPrepaidDeduction` · `POST /prepaid-deduction-requests/{prepaidDeductionRequestId}/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1#discover` 提供的当前关系 `ev:confirm-prepaid-deduction` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **资源绑定** `prepaidDeductionRequestId` 来自 `journey-subscribe-prepaid_capture_13_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /prepaid-deduction-confirmations/{prepaidDeductionConfirmationId}`
- **可读取的响应事实** `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["confirmed_at"]` = `"2026-08-10T09:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"` · `$["paid_minor"]` = `3900`

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-43724ab4f85270b8605e561df7b02cd670e3f8cec2fff41c1167f18f0b441f64"></a>

### 预付账户发行方按《预付费扣款申请》扣款39元，向预付账户持有人出具《预付费扣款凭证》。这份凭证作为该笔订阅付款的《订阅到账依据》。

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `sub2/@payment-proof-slot/prepaid-deduct#deduct-1` · `sub2/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-86dc2458e0651d8e1d2910836b42ba7665613a6de1573beab7dbf65d453e1bc7) · [前端对接](tasks.md#implementation-task-a5f942c405ea3782fddd151943a107233f35d9d8dd37b057212a87beb5daab36) · [HTTP 验收](tasks.md#implementation-task-1dcc69dabc4ef8c3434f56fed0781bc64636d0f2f25bf6263427de0eef409065)
- **输入责任** `bill_id` · `service` · `id` · 禁填 · derived
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `61987c58-6813-585f-ab09-e5cff42129f3` · `61987c58-6813-585f-ab09-e5cff42129f3.id` · `61987c58-6813-585f-ab09-e5cff42129f3.confirmed_at` · `61987c58-6813-585f-ab09-e5cff42129f3.bill_id` · `61987c58-6813-585f-ab09-e5cff42129f3.paid_minor`

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-43724ab4f85270b8605e561df7b02cd670e3f8cec2fff41c1167f18f0b441f64--3914e3fea1767860caa79caf4deaedda2d9e4ba77f8bcd670afa279ad09b7104"></a>

#### `journey-monthly-royalty` / `sub2/@payment-proof-slot/prepaid-deduct#deducted-1`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `confirmConfirmationPrepaidDeduction` · `POST /prepaid-deduction-requests/{prepaidDeductionRequestId}/confirmation`
- **入口资格** 从 `sub2/@payment-proof-slot/prepaid-deduct#deducted-1#discover` 提供的当前关系 `ev:confirm-prepaid-deduction` 进入
- **场景前置** `sub2/@payment-proof-slot/prepaid-deduct#deduct-1` · `sub2/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **资源绑定** `prepaidDeductionRequestId` 来自 `capture_32_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /prepaid-deduction-confirmations/{prepaidDeductionConfirmationId}`
- **可读取的响应事实** `$["bill_id"]` = `"story-73-75-62-32-23-62-69-6c-6c-2d-31"` · `$["confirmed_at"]` = `"2026-08-12T09:30:00Z"` · `$["id"]` = `"story-73-75-62-32-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"` · `$["paid_minor"]` = `3900`

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-43724ab4f85270b8605e561df7b02cd670e3f8cec2fff41c1167f18f0b441f64--515accfa652dfa3cd22f0b51bc425a0f2e8da2bbb3142419c3007fb1cf7233f2"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub2/@payment-proof-slot/prepaid-deduct#deducted-1`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `confirmConfirmationPrepaidDeduction` · `POST /prepaid-deduction-requests/{prepaidDeductionRequestId}/confirmation`
- **入口资格** 从 `sub2/@payment-proof-slot/prepaid-deduct#deducted-1#discover` 提供的当前关系 `ev:confirm-prepaid-deduction` 进入
- **场景前置** `sub2/@payment-proof-slot/prepaid-deduct#deduct-1` · `sub2/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **资源绑定** `prepaidDeductionRequestId` 来自 `journey-monthly-royalty_capture_32_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /prepaid-deduction-confirmations/{prepaidDeductionConfirmationId}`
- **可读取的响应事实** `$["bill_id"]` = `"story-73-75-62-32-23-62-69-6c-6c-2d-31"` · `$["confirmed_at"]` = `"2026-08-12T09:30:00Z"` · `$["id"]` = `"story-73-75-62-32-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"` · `$["paid_minor"]` = `3900`

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-a4aab98e2d15d34b8bcd9cfcf77f42be42d7205324ba79888de1d068268fc2e7"></a>

### 预付账户发行方按《预付费扣款申请》扣款39元，向预付账户持有人出具《预付费扣款凭证》。这份凭证作为该笔订阅付款的《订阅到账依据》。

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-86dc2458e0651d8e1d2910836b42ba7665613a6de1573beab7dbf65d453e1bc7) · [前端对接](tasks.md#implementation-task-a5f942c405ea3782fddd151943a107233f35d9d8dd37b057212a87beb5daab36) · [HTTP 验收](tasks.md#implementation-task-1dcc69dabc4ef8c3434f56fed0781bc64636d0f2f25bf6263427de0eef409065)
- **输入责任** `bill_id` · `service` · `id` · 禁填 · derived
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `61987c58-6813-585f-ab09-e5cff42129f3` · `61987c58-6813-585f-ab09-e5cff42129f3.id` · `61987c58-6813-585f-ab09-e5cff42129f3.confirmed_at` · `61987c58-6813-585f-ab09-e5cff42129f3.bill_id` · `61987c58-6813-585f-ab09-e5cff42129f3.paid_minor`

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-a4aab98e2d15d34b8bcd9cfcf77f42be42d7205324ba79888de1d068268fc2e7--8cf4f56299db6f8d447bc75b61ffed49e800b480c9bc362660cfb4d3d07f6c84"></a>

#### `journey-discontinued-refund` / `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `confirmConfirmationPrepaidDeduction` · `POST /prepaid-deduction-requests/{prepaidDeductionRequestId}/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1#discover` 提供的当前关系 `ev:confirm-prepaid-deduction` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **资源绑定** `prepaidDeductionRequestId` 来自 `capture_13_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /prepaid-deduction-confirmations/{prepaidDeductionConfirmationId}`
- **可读取的响应事实** `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["confirmed_at"]` = `"2026-08-10T09:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"` · `$["paid_minor"]` = `3900`

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-a4aab98e2d15d34b8bcd9cfcf77f42be42d7205324ba79888de1d068268fc2e7--4ad33ac91b8ca3ecde92a4da6e58439ea8d0372ab2d23db3932f4edd52bdd89b"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `confirmConfirmationPrepaidDeduction` · `POST /prepaid-deduction-requests/{prepaidDeductionRequestId}/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1#discover` 提供的当前关系 `ev:confirm-prepaid-deduction` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **资源绑定** `prepaidDeductionRequestId` 来自 `journey-discontinued-refund_capture_13_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /prepaid-deduction-confirmations/{prepaidDeductionConfirmationId}`
- **可读取的响应事实** `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["confirmed_at"]` = `"2026-08-10T09:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"` · `$["paid_minor"]` = `3900`

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-e66f581cb30d562c157207c1be620def9071970ce691f6fe65545420462f0fcc"></a>

### 预付账户发行方按《预付费扣款申请》扣款39元，向预付账户持有人出具《预付费扣款凭证》。这份凭证作为该笔订阅付款的《订阅到账依据》。

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `sub1/@payment-proof-slot/prepaid-deduct#deduct-1` · `sub1/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-86dc2458e0651d8e1d2910836b42ba7665613a6de1573beab7dbf65d453e1bc7) · [前端对接](tasks.md#implementation-task-a5f942c405ea3782fddd151943a107233f35d9d8dd37b057212a87beb5daab36) · [HTTP 验收](tasks.md#implementation-task-1dcc69dabc4ef8c3434f56fed0781bc64636d0f2f25bf6263427de0eef409065)
- **输入责任** `bill_id` · `service` · `id` · 禁填 · derived
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `61987c58-6813-585f-ab09-e5cff42129f3` · `61987c58-6813-585f-ab09-e5cff42129f3.id` · `61987c58-6813-585f-ab09-e5cff42129f3.confirmed_at` · `61987c58-6813-585f-ab09-e5cff42129f3.bill_id` · `61987c58-6813-585f-ab09-e5cff42129f3.paid_minor`

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-e66f581cb30d562c157207c1be620def9071970ce691f6fe65545420462f0fcc--073ed540f57917bb3f561d590f51f1fd2d1c2e725ed60b45119d699a906058bb"></a>

#### `journey-monthly-royalty` / `sub1/@payment-proof-slot/prepaid-deduct#deducted-1`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `confirmConfirmationPrepaidDeduction` · `POST /prepaid-deduction-requests/{prepaidDeductionRequestId}/confirmation`
- **入口资格** 从 `sub1/@payment-proof-slot/prepaid-deduct#deducted-1#discover` 提供的当前关系 `ev:confirm-prepaid-deduction` 进入
- **场景前置** `sub1/@payment-proof-slot/prepaid-deduct#deduct-1` · `sub1/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **资源绑定** `prepaidDeductionRequestId` 来自 `capture_16_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /prepaid-deduction-confirmations/{prepaidDeductionConfirmationId}`
- **可读取的响应事实** `$["bill_id"]` = `"story-73-75-62-31-23-62-69-6c-6c-2d-31"` · `$["confirmed_at"]` = `"2026-08-10T09:30:00Z"` · `$["id"]` = `"story-73-75-62-31-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"` · `$["paid_minor"]` = `3900`

<a id="cap-write-route-confirm-61987c58-6813-585f-a-dcca218270ec17f933d4e556bae53cfeefdd55438c5c1a9dce8abc2ed1f1c1bb--interaction-e66f581cb30d562c157207c1be620def9071970ce691f6fe65545420462f0fcc--04d813600737e440f937c3cb0c4f244149375a0460e8dc30bdbbd1c06b1bc42c"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub1/@payment-proof-slot/prepaid-deduct#deducted-1`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `confirmConfirmationPrepaidDeduction` · `POST /prepaid-deduction-requests/{prepaidDeductionRequestId}/confirmation`
- **入口资格** 从 `sub1/@payment-proof-slot/prepaid-deduct#deducted-1#discover` 提供的当前关系 `ev:confirm-prepaid-deduction` 进入
- **场景前置** `sub1/@payment-proof-slot/prepaid-deduct#deduct-1` · `sub1/@payment-proof-slot/prepaid-deduct#deducted-1#discover`
- **资源绑定** `prepaidDeductionRequestId` 来自 `journey-monthly-royalty_capture_16_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /prepaid-deduction-confirmations/{prepaidDeductionConfirmationId}`
- **可读取的响应事实** `$["bill_id"]` = `"story-73-75-62-31-23-62-69-6c-6c-2d-31"` · `$["confirmed_at"]` = `"2026-08-10T09:30:00Z"` · `$["id"]` = `"story-73-75-62-31-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"` · `$["paid_minor"]` = `3900`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61"></a>

## [登记订阅款到账确认](slices/cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61.json)

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-0b6e123c3cabd01bbd5d97db1d7cd5ee04f8091eab7570a891f6088d2a5e0141"></a>

### 登记

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#bill-1` · `subscribe-core/@payment-proof-slot/third-party-pay#transfer` · `subscribe-core#paid-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ef3d7eda4f242b2fae305fdda0208d322e5b0d9ea84e8283b4b39fb28d3a964f) · [前端对接](tasks.md#implementation-task-3525fb40634ad47f885f529eb2b906a248b03be2e3f79369c1bb54a3b67479b1) · [HTTP 验收](tasks.md#implementation-task-5616abf6606a7e4864b4da333a8f983d7ffe471d2411a29ec8a351f79b12c4ed)
- **输入责任** `receipt_id` · `service` · `id` · 禁填 · derived
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `7b1dff83-be05-5a2d-a2a7-732b34b52992` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.confirmed_at` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.receipt_id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.paid_minor`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-0b6e123c3cabd01bbd5d97db1d7cd5ee04f8091eab7570a891f6088d2a5e0141--4ea7dc42b9b617f80dffbb161f5ff6206802ba56b068f93b38edcb9310ee7b16"></a>

#### `journey-subscribe-third-party` / `subscribe-core#paid-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `confirmConfirmationSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment/confirmation`
- **入口资格** 从 `subscribe-core#paid-1#discover` 提供的当前关系 `ev:confirm-subscription-payment` 进入
- **场景前置** `subscribe-core#bill-1` · `subscribe-core/@payment-proof-slot/third-party-pay#transfer` · `subscribe-core#paid-1#discover`
- **资源绑定** `contractId` 来自 `capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:capability-payment-proof` · `ev:contract` · `ev:request` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T10:15:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-paid-1"` · `$["paid_minor"]` = `3900` · `$["receipt_id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-74-68-69-72-64-2d-70-61-72-74-79-2d-70-61-79-23-74-72-61-6e-73-66-65-72"`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-0b6e123c3cabd01bbd5d97db1d7cd5ee04f8091eab7570a891f6088d2a5e0141--d2238d9365f22af5da7123c74e29e385acba1afe37b5d990b79c758424be8aff"></a>

#### `read.context-third-party-payment-193227ea7f82` / `subscribe-core#paid-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `confirmConfirmationSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment/confirmation`
- **入口资格** 从 `subscribe-core#paid-1#discover` 提供的当前关系 `ev:confirm-subscription-payment` 进入
- **场景前置** `subscribe-core#bill-1` · `subscribe-core/@payment-proof-slot/third-party-pay#transfer` · `subscribe-core#paid-1#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:capability-payment-proof` · `ev:contract` · `ev:request` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T10:15:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-paid-1"` · `$["paid_minor"]` = `3900` · `$["receipt_id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-74-68-69-72-64-2d-70-61-72-74-79-2d-70-61-79-23-74-72-61-6e-73-66-65-72"`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-111509901b9d6c4afc508e68b2a401c62482867cc01a3ba781f874408bc28538"></a>

### 登记

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `sub2#bill-1` · `sub2/@payment-proof-slot/prepaid-deduct#deducted-1` · `sub2#paid-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ef3d7eda4f242b2fae305fdda0208d322e5b0d9ea84e8283b4b39fb28d3a964f) · [前端对接](tasks.md#implementation-task-3525fb40634ad47f885f529eb2b906a248b03be2e3f79369c1bb54a3b67479b1) · [HTTP 验收](tasks.md#implementation-task-5616abf6606a7e4864b4da333a8f983d7ffe471d2411a29ec8a351f79b12c4ed)
- **输入责任** `receipt_id` · `service` · `id` · 禁填 · derived
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `7b1dff83-be05-5a2d-a2a7-732b34b52992` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.confirmed_at` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.receipt_id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.paid_minor`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-111509901b9d6c4afc508e68b2a401c62482867cc01a3ba781f874408bc28538--70f9571aa76e49793dcf44f25ec4e53e23c47903cdba3d85ec4ea5c49c4e810f"></a>

#### `journey-monthly-royalty` / `sub2#paid-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `confirmConfirmationSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment/confirmation`
- **入口资格** 从 `sub2#paid-1#discover` 提供的当前关系 `ev:confirm-subscription-payment` 进入
- **场景前置** `sub2#bill-1` · `sub2/@payment-proof-slot/prepaid-deduct#deducted-1` · `sub2#paid-1#discover`
- **资源绑定** `contractId` 来自 `capture_23_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:capability-payment-proof` · `ev:contract` · `ev:request` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-12T10:15:00Z"` · `$["id"]` = `"story-73-75-62-32-23-70-61-69-64-2d-31"` · `$["paid_minor"]` = `3900` · `$["receipt_id"]` = `"story-73-75-62-32-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-111509901b9d6c4afc508e68b2a401c62482867cc01a3ba781f874408bc28538--40861d6b094fd6f2cb8d3baeaeee6bc318bfafaeafa666025510c2dff3b4a0c7"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub2#paid-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `confirmConfirmationSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment/confirmation`
- **入口资格** 从 `sub2#paid-1#discover` 提供的当前关系 `ev:confirm-subscription-payment` 进入
- **场景前置** `sub2#bill-1` · `sub2/@payment-proof-slot/prepaid-deduct#deducted-1` · `sub2#paid-1#discover`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_23_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:capability-payment-proof` · `ev:contract` · `ev:request` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-12T10:15:00Z"` · `$["id"]` = `"story-73-75-62-32-23-70-61-69-64-2d-31"` · `$["paid_minor"]` = `3900` · `$["receipt_id"]` = `"story-73-75-62-32-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-3068e034cbf07d9fe05ebe00e457a0f24855a3e973e43e0122b3b5ad846fcd41"></a>

### 登记

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `sub1#bill-1` · `sub1/@payment-proof-slot/prepaid-deduct#deducted-1` · `sub1#paid-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ef3d7eda4f242b2fae305fdda0208d322e5b0d9ea84e8283b4b39fb28d3a964f) · [前端对接](tasks.md#implementation-task-3525fb40634ad47f885f529eb2b906a248b03be2e3f79369c1bb54a3b67479b1) · [HTTP 验收](tasks.md#implementation-task-5616abf6606a7e4864b4da333a8f983d7ffe471d2411a29ec8a351f79b12c4ed)
- **输入责任** `receipt_id` · `service` · `id` · 禁填 · derived
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `7b1dff83-be05-5a2d-a2a7-732b34b52992` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.confirmed_at` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.receipt_id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.paid_minor`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-3068e034cbf07d9fe05ebe00e457a0f24855a3e973e43e0122b3b5ad846fcd41--e2bdbfbdece73948f40bbd5b99ee2c2eec7ceda33f5cef9c35f42ba6f60256df"></a>

#### `journey-monthly-royalty` / `sub1#paid-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `confirmConfirmationSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment/confirmation`
- **入口资格** 从 `sub1#paid-1#discover` 提供的当前关系 `ev:confirm-subscription-payment` 进入
- **场景前置** `sub1#bill-1` · `sub1/@payment-proof-slot/prepaid-deduct#deducted-1` · `sub1#paid-1#discover`
- **资源绑定** `contractId` 来自 `capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:capability-payment-proof` · `ev:contract` · `ev:request` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T10:15:00Z"` · `$["id"]` = `"story-73-75-62-31-23-70-61-69-64-2d-31"` · `$["paid_minor"]` = `3900` · `$["receipt_id"]` = `"story-73-75-62-31-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-3068e034cbf07d9fe05ebe00e457a0f24855a3e973e43e0122b3b5ad846fcd41--78e874f0140dbe6ee8fd5235fb6a8b05fe5a7aed943ac60bb2d7a5860ee67472"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub1#paid-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `confirmConfirmationSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment/confirmation`
- **入口资格** 从 `sub1#paid-1#discover` 提供的当前关系 `ev:confirm-subscription-payment` 进入
- **场景前置** `sub1#bill-1` · `sub1/@payment-proof-slot/prepaid-deduct#deducted-1` · `sub1#paid-1#discover`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:capability-payment-proof` · `ev:contract` · `ev:request` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T10:15:00Z"` · `$["id"]` = `"story-73-75-62-31-23-70-61-69-64-2d-31"` · `$["paid_minor"]` = `3900` · `$["receipt_id"]` = `"story-73-75-62-31-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-c06f6a58c7f79783e49d5df1238b924c47dc4161a98ddc242c8ba4b97e4a7a63"></a>

### 登记

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#bill-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1` · `subscribe-core#paid-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ef3d7eda4f242b2fae305fdda0208d322e5b0d9ea84e8283b4b39fb28d3a964f) · [前端对接](tasks.md#implementation-task-3525fb40634ad47f885f529eb2b906a248b03be2e3f79369c1bb54a3b67479b1) · [HTTP 验收](tasks.md#implementation-task-5616abf6606a7e4864b4da333a8f983d7ffe471d2411a29ec8a351f79b12c4ed)
- **输入责任** `receipt_id` · `service` · `id` · 禁填 · derived
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `7b1dff83-be05-5a2d-a2a7-732b34b52992` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.confirmed_at` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.receipt_id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.paid_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.deadline\_expired · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-c06f6a58c7f79783e49d5df1238b924c47dc4161a98ddc242c8ba4b97e4a7a63--8d81d4f11d821fec4a7fdde209605f650720e84fb3cdb9e05c40f7c501ae5ce3"></a>

#### `journey-subscribe-prepaid` / `subscribe-core#paid-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `confirmConfirmationSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment/confirmation`
- **入口资格** 从 `subscribe-core#paid-1#discover` 提供的当前关系 `ev:confirm-subscription-payment` 进入
- **场景前置** `subscribe-core#bill-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1` · `subscribe-core#paid-1#discover`
- **资源绑定** `contractId` 来自 `capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:capability-payment-proof` · `ev:contract` · `ev:request` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T10:15:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-paid-1"` · `$["paid_minor"]` = `3900` · `$["receipt_id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/receipt_id` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-c06f6a58c7f79783e49d5df1238b924c47dc4161a98ddc242c8ba4b97e4a7a63--ee7c9e8fc235f32d12b4018f2c9f0b64098fcaf9ccd05c2b4972f06eb80acd72"></a>

#### `read.context-content-subscription-7a9541634335` / `subscribe-core#paid-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `confirmConfirmationSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment/confirmation`
- **入口资格** 从 `subscribe-core#paid-1#discover` 提供的当前关系 `ev:confirm-subscription-payment` 进入
- **场景前置** `subscribe-core#bill-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1` · `subscribe-core#paid-1#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:capability-payment-proof` · `ev:contract` · `ev:request` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T10:15:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-paid-1"` · `$["paid_minor"]` = `3900` · `$["receipt_id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-c06f6a58c7f79783e49d5df1238b924c47dc4161a98ddc242c8ba4b97e4a7a63--fdecac6f399d6dde358359078582a5bca9adb3f24cdfe4af7c1a4b04f82ac327"></a>

#### `read.context-prepaid-account-7a9541634335` / `subscribe-core#paid-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `confirmConfirmationSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment/confirmation`
- **入口资格** 从 `subscribe-core#paid-1#discover` 提供的当前关系 `ev:confirm-subscription-payment` 进入
- **场景前置** `subscribe-core#bill-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1` · `subscribe-core#paid-1#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:capability-payment-proof` · `ev:contract` · `ev:request` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T10:15:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-paid-1"` · `$["paid_minor"]` = `3900` · `$["receipt_id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-f8e79182e0855258af9f88c501c3a34a0fad174bd3cd8f9063e55e8a16174216"></a>

### 登记

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#bill-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1` · `subscribe-core#paid-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-ef3d7eda4f242b2fae305fdda0208d322e5b0d9ea84e8283b4b39fb28d3a964f) · [前端对接](tasks.md#implementation-task-3525fb40634ad47f885f529eb2b906a248b03be2e3f79369c1bb54a3b67479b1) · [HTTP 验收](tasks.md#implementation-task-5616abf6606a7e4864b4da333a8f983d7ffe471d2411a29ec8a351f79b12c4ed)
- **输入责任** `receipt_id` · `service` · `id` · 禁填 · derived
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `7b1dff83-be05-5a2d-a2a7-732b34b52992` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.confirmed_at` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.receipt_id` · `7b1dff83-be05-5a2d-a2a7-732b34b52992.paid_minor`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-f8e79182e0855258af9f88c501c3a34a0fad174bd3cd8f9063e55e8a16174216--d65af97893be9047a3b99258326479d06370b410f55b97fe8b719e20879a2873"></a>

#### `journey-discontinued-refund` / `subscribe-core#paid-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `confirmConfirmationSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment/confirmation`
- **入口资格** 从 `subscribe-core#paid-1#discover` 提供的当前关系 `ev:confirm-subscription-payment` 进入
- **场景前置** `subscribe-core#bill-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1` · `subscribe-core#paid-1#discover`
- **资源绑定** `contractId` 来自 `capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:capability-payment-proof` · `ev:contract` · `ev:request` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T10:15:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-paid-1"` · `$["paid_minor"]` = `3900` · `$["receipt_id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"`

<a id="cap-write-route-confirm-7b1dff83-be05-5a2d-a-c099dd757877c34cf2a239c77c63f79decb85b96e305924d4b9883fd00e4da61--interaction-f8e79182e0855258af9f88c501c3a34a0fad174bd3cd8f9063e55e8a16174216--600673d3147420e680a180a765a24ade9230589e91bbc840b738c33287855011"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `subscribe-core#paid-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `confirmConfirmationSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment/confirmation`
- **入口资格** 从 `subscribe-core#paid-1#discover` 提供的当前关系 `ev:confirm-subscription-payment` 进入
- **场景前置** `subscribe-core#bill-1` · `subscribe-core/@payment-proof-slot/prepaid-deduct#deducted-1` · `subscribe-core#paid-1#discover`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:capability-payment-proof` · `ev:contract` · `ev:request` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-royalty-settlement`
- **详情读取** `GET /subscription-payment-confirmations/{subscriptionPaymentConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-10T10:15:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-paid-1"` · `$["paid_minor"]` = `3900` · `$["receipt_id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-65-64-2d-31"`

<a id="cap-write-route-confirm-86de5e6b-ae2b-5598-b-3393dfb820c408509ada2e37912ffeceaf658856a41d449477d7f1387969c107"></a>

## [登记作者断更违约金回执](slices/cap-write-route-confirm-86de5e6b-ae2b-5598-b-3393dfb820c408509ada2e37912ffeceaf658856a41d449477d7f1387969c107.json)

<a id="cap-write-route-confirm-86de5e6b-ae2b-5598-b-3393dfb820c408509ada2e37912ffeceaf658856a41d449477d7f1387969c107--interaction-2f05aeaaafe46bb2e8c77e6a977556ba327ed484b720a1f269f4c3841c16a101"></a>

### 签约作者按《作者断更违约金申请》向平台赔付100元违约金，并出具《作者断更违约金回执》。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-breach-penalty#breach-penalty` · `author-breach-penalty#breach-penalty-paid#discover`
- **关联任务** [服务端](tasks.md#implementation-task-7894c0435c26bc48b9975652666b1bfafd89081ae213eb296055270427907022) · [前端对接](tasks.md#implementation-task-7f4cc7f34604fcb9a784c7c38a70f7414d49585f92052ee85714cd316c477adb) · [HTTP 验收](tasks.md#implementation-task-86ca581d533043251721199b6e6470f7ef11bed40a8a9a0f199fafdee7c55c79)
- **输入责任** `paid_minor` · `user` · `int` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `86de5e6b-ae2b-5598-b526-6dd50f93f300` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.id` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.confirmed_at` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.paid_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/paid_minor` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-86de5e6b-ae2b-5598-b-3393dfb820c408509ada2e37912ffeceaf658856a41d449477d7f1387969c107--interaction-2f05aeaaafe46bb2e8c77e6a977556ba327ed484b720a1f269f4c3841c16a101--1814a6e66db7b41874c6790abd137a09a6ee737339208ce7ffc6f0035b9011e8"></a>

#### `journey-discontinued-refund` / `author-breach-penalty#breach-penalty-paid`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationAuthorBreachPenalty` · `POST /author-breach-penalty-requests/{authorBreachPenaltyRequestId}/confirmation`
- **入口资格** 从 `author-breach-penalty#breach-penalty-paid#discover` 提供的当前关系 `ev:confirm-author-breach-penalty` 进入
- **场景前置** `author-breach-penalty#breach-penalty` · `author-breach-penalty#breach-penalty-paid#discover`
- **资源绑定** `authorBreachPenaltyRequestId` 来自 `capture_33_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /author-breach-penalty-confirmations/{authorBreachPenaltyConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-21T09:00:00Z"` · `$["id"]` = `"column-discontinued-refund-breach-penalty-paid"` · `$["paid_minor"]` = `10000`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 422` `input.invalid` `/paid_minor` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-86de5e6b-ae2b-5598-b-3393dfb820c408509ada2e37912ffeceaf658856a41d449477d7f1387969c107--interaction-2f05aeaaafe46bb2e8c77e6a977556ba327ed484b720a1f269f4c3841c16a101--86435ff87d478d41d6fa0a448f4de1bae6ed06a0680b7982cbb78a6a38b071ad"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `author-breach-penalty#breach-penalty-paid`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationAuthorBreachPenalty` · `POST /author-breach-penalty-requests/{authorBreachPenaltyRequestId}/confirmation`
- **入口资格** 从 `author-breach-penalty#breach-penalty-paid#discover` 提供的当前关系 `ev:confirm-author-breach-penalty` 进入
- **场景前置** `author-breach-penalty#breach-penalty` · `author-breach-penalty#breach-penalty-paid#discover`
- **资源绑定** `authorBreachPenaltyRequestId` 来自 `journey-discontinued-refund_capture_33_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /author-breach-penalty-confirmations/{authorBreachPenaltyConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-21T09:00:00Z"` · `$["id"]` = `"column-discontinued-refund-breach-penalty-paid"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-86de5e6b-ae2b-5598-b-3393dfb820c408509ada2e37912ffeceaf658856a41d449477d7f1387969c107--interaction-37a67774d2c0d46244bcca65fa8b3b64c2cbf429f348fe7b1bee0b1a14894e99"></a>

### 签约作者按《作者断更违约金申请》向平台赔付100元违约金，并出具《作者断更违约金回执》。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-breach-penalty#breach-penalty` · `author-breach-penalty#breach-penalty-paid#discover`
- **关联任务** [服务端](tasks.md#implementation-task-7894c0435c26bc48b9975652666b1bfafd89081ae213eb296055270427907022) · [前端对接](tasks.md#implementation-task-7f4cc7f34604fcb9a784c7c38a70f7414d49585f92052ee85714cd316c477adb) · [HTTP 验收](tasks.md#implementation-task-86ca581d533043251721199b6e6470f7ef11bed40a8a9a0f199fafdee7c55c79)
- **输入责任** `paid_minor` · `user` · `int` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `86de5e6b-ae2b-5598-b526-6dd50f93f300` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.id` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.confirmed_at` · `86de5e6b-ae2b-5598-b526-6dd50f93f300.paid_minor`

<a id="cap-write-route-confirm-86de5e6b-ae2b-5598-b-3393dfb820c408509ada2e37912ffeceaf658856a41d449477d7f1387969c107--interaction-37a67774d2c0d46244bcca65fa8b3b64c2cbf429f348fe7b1bee0b1a14894e99--48ca1f59619b9346843bc5f462c2a82ff30700128938e4b26e5e9f6c28c3abc5"></a>

#### `author-breach-penalty#breach-penalty-paid`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationAuthorBreachPenalty` · `POST /author-breach-penalty-requests/{authorBreachPenaltyRequestId}/confirmation`
- **入口资格** 从 `author-breach-penalty#breach-penalty-paid#discover` 提供的当前关系 `ev:confirm-author-breach-penalty` 进入
- **场景前置** `author-breach-penalty#breach-penalty` · `author-breach-penalty#breach-penalty-paid#discover`
- **资源绑定** `authorBreachPenaltyRequestId` 来自 `capture_17_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /author-breach-penalty-confirmations/{authorBreachPenaltyConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-21T09:00:00Z"` · `$["id"]` = `"column-discontinued-refund-breach-penalty-paid"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-86de5e6b-ae2b-5598-b-3393dfb820c408509ada2e37912ffeceaf658856a41d449477d7f1387969c107--interaction-37a67774d2c0d46244bcca65fa8b3b64c2cbf429f348fe7b1bee0b1a14894e99--91686b3c6195fd2e539ae7f2857fc92d81d07272084fa15d4890be362b27104f"></a>

#### `read.context-author-creation-e9e119e0688f` / `author-breach-penalty#breach-penalty-paid`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationAuthorBreachPenalty` · `POST /author-breach-penalty-requests/{authorBreachPenaltyRequestId}/confirmation`
- **入口资格** 从 `author-breach-penalty#breach-penalty-paid#discover` 提供的当前关系 `ev:confirm-author-breach-penalty` 进入
- **场景前置** `author-breach-penalty#breach-penalty` · `author-breach-penalty#breach-penalty-paid#discover`
- **资源绑定** `authorBreachPenaltyRequestId` 来自 `author-breach-penalty_capture_17_0`
- **请求示例** `paid_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /author-breach-penalty-confirmations/{authorBreachPenaltyConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-08-21T09:00:00Z"` · `$["id"]` = `"column-discontinued-refund-breach-penalty-paid"` · `$["paid_minor"]` = `10000`

<a id="cap-write-route-confirm-a610bd19-2d1f-5054-8-df64db44298e3c2219acaf0f8bdffedf43960bd6df8c15bf0a84a8d11c61e9bf"></a>

## [登记代付支付凭证](slices/cap-write-route-confirm-a610bd19-2d1f-5054-8-df64db44298e3c2219acaf0f8bdffedf43960bd6df8c15bf0a84a8d11c61e9bf.json)

<a id="cap-write-route-confirm-a610bd19-2d1f-5054-8-df64db44298e3c2219acaf0f8bdffedf43960bd6df8c15bf0a84a8d11c61e9bf--interaction-08e77babd5155ff078ef9a8109c51145894da38de5669cb977c5742adb23a231"></a>

### 出具

- **角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#instruct` · `subscribe-core/@payment-proof-slot/third-party-pay#transfer#discover`
- **关联任务** [服务端](tasks.md#implementation-task-9cf74c294e90b8af956223e89037a642333d5bf596be6e4a763731cad27fbc29) · [前端对接](tasks.md#implementation-task-52325de66687c63a9ac4ba7e0c1a7a1908f05c3b2ba7421b76b85cd7a5332b45) · [HTTP 验收](tasks.md#implementation-task-4e9ea90e02fef017504d0228ef67e6a4af61b3246152a41b53cdfd3198b58d8a)
- **输入责任** `bill_id` · `service` · `id` · 禁填 · derived
- **输入责任** `paid_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `a610bd19-2d1f-5054-8911-8edd4572337f` · `a610bd19-2d1f-5054-8911-8edd4572337f.id` · `a610bd19-2d1f-5054-8911-8edd4572337f.confirmed_at` · `a610bd19-2d1f-5054-8911-8edd4572337f.bill_id` · `a610bd19-2d1f-5054-8911-8edd4572337f.paid_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-a610bd19-2d1f-5054-8-df64db44298e3c2219acaf0f8bdffedf43960bd6df8c15bf0a84a8d11c61e9bf--interaction-08e77babd5155ff078ef9a8109c51145894da38de5669cb977c5742adb23a231--d7f6f8bad591590f976fe4bd2bb0fbb836bd76c4f93040cc593bda142453faec"></a>

#### `journey-subscribe-third-party` / `subscribe-core/@payment-proof-slot/third-party-pay#transfer`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `confirmConfirmationTransfer` · `POST /payment-mandates/{contractId}/transfer/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/third-party-pay#transfer#discover` 提供的当前关系 `ev:confirm-transfer` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#instruct` · `subscribe-core/@payment-proof-slot/third-party-pay#transfer#discover`
- **资源绑定** `contractId` 来自 `capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /transfer-confirmations/{transferConfirmationId}`
- **可读取的响应事实** `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["confirmed_at"]` = `"2026-08-10T10:00:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-74-68-69-72-64-2d-70-61-72-74-79-2d-70-61-79-23-74-72-61-6e-73-66-65-72"` · `$["paid_minor"]` = `3900`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/bill_id` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-a610bd19-2d1f-5054-8-df64db44298e3c2219acaf0f8bdffedf43960bd6df8c15bf0a84a8d11c61e9bf--interaction-08e77babd5155ff078ef9a8109c51145894da38de5669cb977c5742adb23a231--dd50ea3137a1fa809cf315830ef04c0bd884802eed1c6f8cc42985180cd038c8"></a>

#### `read.context-third-party-payment-193227ea7f82` / `subscribe-core/@payment-proof-slot/third-party-pay#transfer`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `confirmConfirmationTransfer` · `POST /payment-mandates/{contractId}/transfer/confirmation`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/third-party-pay#transfer#discover` 提供的当前关系 `ev:confirm-transfer` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#instruct` · `subscribe-core/@payment-proof-slot/third-party-pay#transfer#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /transfer-confirmations/{transferConfirmationId}`
- **可读取的响应事实** `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["confirmed_at"]` = `"2026-08-10T10:00:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-74-68-69-72-64-2d-70-61-72-74-79-2d-70-61-79-23-74-72-61-6e-73-66-65-72"` · `$["paid_minor"]` = `3900`

<a id="cap-write-route-confirm-afbb9745-6e02-5c5f-a-eac93c913800db791acec5badd1af1b4b3977f4d022bcc9bc919042328cf014d"></a>

## [登记阅读权限开通回执](slices/cap-write-route-confirm-afbb9745-6e02-5c5f-a-eac93c913800db791acec5badd1af1b4b3977f4d022bcc9bc919042328cf014d.json)

<a id="cap-write-route-confirm-afbb9745-6e02-5c5f-a-eac93c913800db791acec5badd1af1b4b3977f4d022bcc9bc919042328cf014d--interaction-12210cf579cc2e7376f9d3767ff233f9d1c5899431217ba33e502492393ddc23"></a>

### 出具

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#open` · `subscribe-core#grant#discover`
- **关联任务** [服务端](tasks.md#implementation-task-953567ffaf0dc5880416bc131e2e7ec868152b56820e4ccb363a2e35026e98b8) · [前端对接](tasks.md#implementation-task-8170f5b1e60abaf8690e85a432f451c65b86dd3591b083219e938fa932b71b52) · [HTTP 验收](tasks.md#implementation-task-54b1250d7759ebdf0b7db8b9c8b9b06b18882fb3123bffb7eac2ec1b35d152e3)
- **输入责任** `column_id` · `service` · `id` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `afbb9745-6e02-5c5f-aeee-9dde7d8063e9` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.id` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.confirmed_at` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.column_id`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-afbb9745-6e02-5c5f-a-eac93c913800db791acec5badd1af1b4b3977f4d022bcc9bc919042328cf014d--interaction-12210cf579cc2e7376f9d3767ff233f9d1c5899431217ba33e502492393ddc23--5bdccc68c0dc1ca7100785e3355a3d290773d5669e70f4077e39a4400c9b5a50"></a>

#### `journey-subscribe-prepaid` / `subscribe-core#grant`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `confirmConfirmationAccess` · `POST /subscriptions/{contractId}/access/confirmation`
- **入口资格** 从 `subscribe-core#grant#discover` 提供的当前关系 `ev:confirm-access` 进入
- **场景前置** `subscribe-core#open` · `subscribe-core#grant#discover`
- **资源绑定** `contractId` 来自 `capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /access-confirmations/{accessConfirmationId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["confirmed_at"]` = `"2026-08-10T12:00:00Z"` · `$["id"]` = `"subscribe-and-open-grant"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/column_id` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-afbb9745-6e02-5c5f-a-eac93c913800db791acec5badd1af1b4b3977f4d022bcc9bc919042328cf014d--interaction-12210cf579cc2e7376f9d3767ff233f9d1c5899431217ba33e502492393ddc23--e0332adc33cc4c5d7328a3394ce31ab708b44f0a351414d3e7b31dc9c380abcd"></a>

#### `read.context-content-subscription-7a9541634335` / `subscribe-core#grant`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `confirmConfirmationAccess` · `POST /subscriptions/{contractId}/access/confirmation`
- **入口资格** 从 `subscribe-core#grant#discover` 提供的当前关系 `ev:confirm-access` 进入
- **场景前置** `subscribe-core#open` · `subscribe-core#grant#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /access-confirmations/{accessConfirmationId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["confirmed_at"]` = `"2026-08-10T12:00:00Z"` · `$["id"]` = `"subscribe-and-open-grant"`

<a id="cap-write-route-confirm-afbb9745-6e02-5c5f-a-eac93c913800db791acec5badd1af1b4b3977f4d022bcc9bc919042328cf014d--interaction-12210cf579cc2e7376f9d3767ff233f9d1c5899431217ba33e502492393ddc23--313fcf4730059f3dfd52bb028e79065c1f530a6f68e201b1ecaf1e404bfeb02f"></a>

#### `read.context-prepaid-account-7a9541634335` / `subscribe-core#grant`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `confirmConfirmationAccess` · `POST /subscriptions/{contractId}/access/confirmation`
- **入口资格** 从 `subscribe-core#grant#discover` 提供的当前关系 `ev:confirm-access` 进入
- **场景前置** `subscribe-core#open` · `subscribe-core#grant#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /access-confirmations/{accessConfirmationId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["confirmed_at"]` = `"2026-08-10T12:00:00Z"` · `$["id"]` = `"subscribe-and-open-grant"`

<a id="cap-write-route-confirm-afbb9745-6e02-5c5f-a-eac93c913800db791acec5badd1af1b4b3977f4d022bcc9bc919042328cf014d--interaction-d2a53365d3f1d306d5224f0e00c1c16a981cc3171ab7102413532bb76f29959d"></a>

### 出具

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#open` · `subscribe-core#grant#discover`
- **关联任务** [服务端](tasks.md#implementation-task-953567ffaf0dc5880416bc131e2e7ec868152b56820e4ccb363a2e35026e98b8) · [前端对接](tasks.md#implementation-task-8170f5b1e60abaf8690e85a432f451c65b86dd3591b083219e938fa932b71b52) · [HTTP 验收](tasks.md#implementation-task-54b1250d7759ebdf0b7db8b9c8b9b06b18882fb3123bffb7eac2ec1b35d152e3)
- **输入责任** `column_id` · `service` · `id` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `afbb9745-6e02-5c5f-aeee-9dde7d8063e9` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.id` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.confirmed_at` · `afbb9745-6e02-5c5f-aeee-9dde7d8063e9.column_id`

<a id="cap-write-route-confirm-afbb9745-6e02-5c5f-a-eac93c913800db791acec5badd1af1b4b3977f4d022bcc9bc919042328cf014d--interaction-d2a53365d3f1d306d5224f0e00c1c16a981cc3171ab7102413532bb76f29959d--fc7bba64fc0baa264f7c8616812e1047302904cc676d755f4f8015edd460bc89"></a>

#### `journey-subscribe-third-party` / `subscribe-core#grant`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `confirmConfirmationAccess` · `POST /subscriptions/{contractId}/access/confirmation`
- **入口资格** 从 `subscribe-core#grant#discover` 提供的当前关系 `ev:confirm-access` 进入
- **场景前置** `subscribe-core#open` · `subscribe-core#grant#discover`
- **资源绑定** `contractId` 来自 `capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /access-confirmations/{accessConfirmationId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["confirmed_at"]` = `"2026-08-10T12:00:00Z"` · `$["id"]` = `"subscribe-and-open-grant"`

<a id="cap-write-route-confirm-afbb9745-6e02-5c5f-a-eac93c913800db791acec5badd1af1b4b3977f4d022bcc9bc919042328cf014d--interaction-d2a53365d3f1d306d5224f0e00c1c16a981cc3171ab7102413532bb76f29959d--dba0d0bfcf9a5783d1ad3e9cfd52e0197724da321b6580f9f9a1b31492725fba"></a>

#### `read.context-third-party-payment-193227ea7f82` / `subscribe-core#grant`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `confirmConfirmationAccess` · `POST /subscriptions/{contractId}/access/confirmation`
- **入口资格** 从 `subscribe-core#grant#discover` 提供的当前关系 `ev:confirm-access` 进入
- **场景前置** `subscribe-core#open` · `subscribe-core#grant#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /access-confirmations/{accessConfirmationId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["confirmed_at"]` = `"2026-08-10T12:00:00Z"` · `$["id"]` = `"subscribe-and-open-grant"`

<a id="cap-write-route-confirm-cad591d4-03e1-5807-b-dfa04cd38d1b2b8aba29328c6a643e623c2d4613acb730c15a63d3539b6b5b5c"></a>

## [登记编辑目标审批回执](slices/cap-write-route-confirm-cad591d4-03e1-5807-b-dfa04cd38d1b2b8aba29328c6a643e623c2d4613acb730c15a63d3539b6b5b5c.json)

<a id="cap-write-route-confirm-cad591d4-03e1-5807-b-dfa04cd38d1b2b8aba29328c6a643e623c2d4613acb730c15a63d3539b6b5b5c--interaction-248f0c0bf0f89accf7239b757ce52c5ec832f62b12a3e389fc16675ce6e18e19"></a>

### 内容主编行使不同意权，出具《编辑目标审批回执》驳回24章目标，要求编辑重新拆解并调整季度上线计划。

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#goal-1` · `editor-goal-and-weekly-review#goal-1-rejected#discover`
- **关联任务** [服务端](tasks.md#implementation-task-94ac6cc37a6f1259e60b11e497bba913066b9728155a89ac278eb9d2d84d8809) · [前端对接](tasks.md#implementation-task-7524ebb8190715f9857e825d5dd5ff0065b002e34b65458621aa3f8378a08538) · [HTTP 验收](tasks.md#implementation-task-1ea2ef3f7e1389e7429918a0ce0450670d094780e1f3293a308766f651a84d60)
- **输入责任** `approved` · `user` · `bool` · 必填
- **输入责任** `review_comment` · `user` · `string` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `cad591d4-03e1-5807-bd4d-c2e654684b00` · `cad591d4-03e1-5807-bd4d-c2e654684b00.id` · `cad591d4-03e1-5807-bd4d-c2e654684b00.confirmed_at` · `cad591d4-03e1-5807-bd4d-c2e654684b00.approved` · `cad591d4-03e1-5807-bd4d-c2e654684b00.review_comment`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/approved` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-cad591d4-03e1-5807-b-dfa04cd38d1b2b8aba29328c6a643e623c2d4613acb730c15a63d3539b6b5b5c--interaction-248f0c0bf0f89accf7239b757ce52c5ec832f62b12a3e389fc16675ce6e18e19--b06c6665adcc1ef099768ba182792528237e9243334aa659e4a9e23c30c4ed7c"></a>

#### `editor-goal-and-weekly-review#goal-1-rejected`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `confirmConfirmationEditorialGoal` · `POST /editorial-goal-requests/{editorialGoalRequestId}/confirmation`
- **入口资格** 从 `editor-goal-and-weekly-review#goal-1-rejected#discover` 提供的当前关系 `ev:confirm-editorial-goal` 进入
- **场景前置** `editor-goal-and-weekly-review#goal-1` · `editor-goal-and-weekly-review#goal-1-rejected#discover`
- **资源绑定** `editorialGoalRequestId` 来自 `capture_17_0`
- **请求示例** `approved` = `false` · `review_comment` = `"首季排期偏高，建议先聚焦前12章打磨质量"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /editorial-goal-confirmations/{editorialGoalConfirmationId}`
- **可读取的响应事实** `$["approved"]` = `false` · `$["confirmed_at"]` = `"2026-08-01T14:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-goal-1-rejected"` · `$["review_comment"]` = `"首季排期偏高，建议先聚焦前12章打磨质量"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 422` `input.invalid` `/approved` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-cad591d4-03e1-5807-b-dfa04cd38d1b2b8aba29328c6a643e623c2d4613acb730c15a63d3539b6b5b5c--interaction-248f0c0bf0f89accf7239b757ce52c5ec832f62b12a3e389fc16675ce6e18e19--df9844bd7bd2827e76a0d72f20cd89cdd00ef73d09c19048e19aac5d0ae3eefc"></a>

#### `read.context-editor-performance-8f69828a9eba` / `editor-goal-and-weekly-review#goal-1-rejected`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `confirmConfirmationEditorialGoal` · `POST /editorial-goal-requests/{editorialGoalRequestId}/confirmation`
- **入口资格** 从 `editor-goal-and-weekly-review#goal-1-rejected#discover` 提供的当前关系 `ev:confirm-editorial-goal` 进入
- **场景前置** `editor-goal-and-weekly-review#goal-1` · `editor-goal-and-weekly-review#goal-1-rejected#discover`
- **资源绑定** `editorialGoalRequestId` 来自 `editor-goal-and-weekly-review_capture_17_0`
- **请求示例** `approved` = `false` · `review_comment` = `"首季排期偏高，建议先聚焦前12章打磨质量"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /editorial-goal-confirmations/{editorialGoalConfirmationId}`
- **可读取的响应事实** `$["approved"]` = `false` · `$["confirmed_at"]` = `"2026-08-01T14:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-goal-1-rejected"` · `$["review_comment"]` = `"首季排期偏高，建议先聚焦前12章打磨质量"`

<a id="cap-write-route-confirm-cad591d4-03e1-5807-b-dfa04cd38d1b2b8aba29328c6a643e623c2d4613acb730c15a63d3539b6b5b5c--interaction-ebac61539d4464105357b58290c46e06c8eff7e9bb0cce7d1de2f234ffa21764"></a>

### 内容主编签发《编辑目标审批回执》同意12章目标，目标设定履约完成。

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#goal-2` · `editor-goal-and-weekly-review#goal-2-approved#discover`
- **关联任务** [服务端](tasks.md#implementation-task-94ac6cc37a6f1259e60b11e497bba913066b9728155a89ac278eb9d2d84d8809) · [前端对接](tasks.md#implementation-task-7524ebb8190715f9857e825d5dd5ff0065b002e34b65458621aa3f8378a08538) · [HTTP 验收](tasks.md#implementation-task-1ea2ef3f7e1389e7429918a0ce0450670d094780e1f3293a308766f651a84d60)
- **输入责任** `approved` · `user` · `bool` · 必填
- **输入责任** `review_comment` · `user` · `string` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `cad591d4-03e1-5807-bd4d-c2e654684b00` · `cad591d4-03e1-5807-bd4d-c2e654684b00.id` · `cad591d4-03e1-5807-bd4d-c2e654684b00.confirmed_at` · `cad591d4-03e1-5807-bd4d-c2e654684b00.approved` · `cad591d4-03e1-5807-bd4d-c2e654684b00.review_comment`

<a id="cap-write-route-confirm-cad591d4-03e1-5807-b-dfa04cd38d1b2b8aba29328c6a643e623c2d4613acb730c15a63d3539b6b5b5c--interaction-ebac61539d4464105357b58290c46e06c8eff7e9bb0cce7d1de2f234ffa21764--adcbfc87a669c27afa03c105b6383a52212fee4167f4f2d93241280ddb1f058d"></a>

#### `editor-goal-and-weekly-review#goal-2-approved`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `confirmConfirmationEditorialGoal` · `POST /editorial-goal-requests/{editorialGoalRequestId}/confirmation`
- **入口资格** 从 `editor-goal-and-weekly-review#goal-2-approved#discover` 提供的当前关系 `ev:confirm-editorial-goal` 进入
- **场景前置** `editor-goal-and-weekly-review#goal-2` · `editor-goal-and-weekly-review#goal-2-approved#discover`
- **资源绑定** `editorialGoalRequestId` 来自 `capture_20_0`
- **请求示例** `approved` = `true` · `review_comment` = `"目标合理，同意按12章推进并纳入周度检查"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /editorial-goal-confirmations/{editorialGoalConfirmationId}`
- **可读取的响应事实** `$["approved"]` = `true` · `$["confirmed_at"]` = `"2026-08-01T18:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-goal-2-approved"` · `$["review_comment"]` = `"目标合理，同意按12章推进并纳入周度检查"`

<a id="cap-write-route-confirm-cad591d4-03e1-5807-b-dfa04cd38d1b2b8aba29328c6a643e623c2d4613acb730c15a63d3539b6b5b5c--interaction-ebac61539d4464105357b58290c46e06c8eff7e9bb0cce7d1de2f234ffa21764--5a5b34542eaed9193cd9801e344793dc8a3ebbbd2fb5b09277da32d51e42e7c7"></a>

#### `read.context-editor-performance-8f69828a9eba` / `editor-goal-and-weekly-review#goal-2-approved`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `confirmConfirmationEditorialGoal` · `POST /editorial-goal-requests/{editorialGoalRequestId}/confirmation`
- **入口资格** 从 `editor-goal-and-weekly-review#goal-2-approved#discover` 提供的当前关系 `ev:confirm-editorial-goal` 进入
- **场景前置** `editor-goal-and-weekly-review#goal-2` · `editor-goal-and-weekly-review#goal-2-approved#discover`
- **资源绑定** `editorialGoalRequestId` 来自 `editor-goal-and-weekly-review_capture_20_0`
- **请求示例** `approved` = `true` · `review_comment` = `"目标合理，同意按12章推进并纳入周度检查"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /editorial-goal-confirmations/{editorialGoalConfirmationId}`
- **可读取的响应事实** `$["approved"]` = `true` · `$["confirmed_at"]` = `"2026-08-01T18:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-goal-2-approved"` · `$["review_comment"]` = `"目标合理，同意按12章推进并纳入周度检查"`

<a id="cap-write-route-confirm-f0f7c376-88f8-5a70-9-869fdfaaa2b319cff29fa46b3a663cbee7269a563eb73a6a86011e5b1e14cd6a"></a>

## [登记专栏分成结算回执](slices/cap-write-route-confirm-f0f7c376-88f8-5a70-9-869fdfaaa2b319cff29fa46b3a663cbee7269a563eb73a6a86011e5b1e14cd6a.json)

<a id="cap-write-route-confirm-f0f7c376-88f8-5a70-9-869fdfaaa2b319cff29fa46b3a663cbee7269a563eb73a6a86011e5b1e14cd6a--interaction-5b678a4a56b06e55027361e06e24e8916b7c5c7f7d3a2885055a1643c3362ee1"></a>

### 平台签约方在结算窗口内向签约作者支付8.40元盈余分成，并出具《专栏分成结算回执》闭合本期收益结算。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `monthly-author-royalty#request-royalty` · `monthly-author-royalty#settle-royalty#discover`
- **关联任务** [服务端](tasks.md#implementation-task-37194e1c37816049c59b002253c701392c25ce7334b4280c23f997476dc31167) · [前端对接](tasks.md#implementation-task-3a9876991cc760e371c1a748028fac8a8ce30e8a7bdfe454d91c77f1ae87b812) · [HTTP 验收](tasks.md#implementation-task-0828b8dddae40c9397a38008b7eac87a53d12d6741bda4029d0158b81715069d)
- **输入责任** `paid_minor` · `user` · `int` · 必填
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.id` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.confirmed_at` · `f0f7c376-88f8-5a70-9fd4-0ec1dad624ea.paid_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/paid_minor` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-f0f7c376-88f8-5a70-9-869fdfaaa2b319cff29fa46b3a663cbee7269a563eb73a6a86011e5b1e14cd6a--interaction-5b678a4a56b06e55027361e06e24e8916b7c5c7f7d3a2885055a1643c3362ee1--82bde4acde7df6322a9a138e44d2e9b9f2738d2e8b548ba9b04ea67acdb101e7"></a>

#### `journey-monthly-royalty` / `monthly-author-royalty#settle-royalty`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `confirmConfirmationRoyaltySettlement` · `POST /royalty-settlement-requests/{royaltySettlementRequestId}/confirmation`
- **入口资格** 从 `monthly-author-royalty#settle-royalty#discover` 提供的当前关系 `ev:confirm-royalty-settlement` 进入
- **场景前置** `monthly-author-royalty#request-royalty` · `monthly-author-royalty#settle-royalty#discover`
- **资源绑定** `royaltySettlementRequestId` 来自 `capture_52_0`
- **请求示例** `paid_minor` = `840`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /royalty-settlement-confirmations/{royaltySettlementConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-settle-royalty"` · `$["paid_minor"]` = `840`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/confirmed_at` · `HTTP 422` `input.invalid` `/paid_minor` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-f0f7c376-88f8-5a70-9-869fdfaaa2b319cff29fa46b3a663cbee7269a563eb73a6a86011e5b1e14cd6a--interaction-5b678a4a56b06e55027361e06e24e8916b7c5c7f7d3a2885055a1643c3362ee1--29302133e4cdfbe1fd78d3b8adbf8a038974c2ed96d5b34ae4e2cd8fe5a5d3fd"></a>

#### `read.context-author-creation-0ad5b1432534` / `monthly-author-royalty#settle-royalty`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `confirmConfirmationRoyaltySettlement` · `POST /royalty-settlement-requests/{royaltySettlementRequestId}/confirmation`
- **入口资格** 从 `monthly-author-royalty#settle-royalty#discover` 提供的当前关系 `ev:confirm-royalty-settlement` 进入
- **场景前置** `monthly-author-royalty#request-royalty` · `monthly-author-royalty#settle-royalty#discover`
- **资源绑定** `royaltySettlementRequestId` 来自 `journey-monthly-royalty_capture_52_0`
- **请求示例** `paid_minor` = `840`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request`
- **详情读取** `GET /royalty-settlement-confirmations/{royaltySettlementConfirmationId}`
- **可读取的响应事实** `$["confirmed_at"]` = `"2026-09-02T10:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-settle-royalty"` · `$["paid_minor"]` = `840`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6"></a>

## [登记章节交稿确认](slices/cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6.json)

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-311d0ed925af49bc1a44386c200b9689a816fed941d4d20921d99a0adc644d36"></a>

### 签约作者按期完成第1章文稿交付并出具《章节交稿确认》。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `editorial-manuscript-delivery#deliver-ch1-req` · `editorial-manuscript-delivery#register-chapter-01` · `editorial-manuscript-delivery#deliver-ch1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-3a8bacbb6c340bfcaf994117a1d2ac1ea613d81203e7ddfb87375c5c1a7d8232) · [前端对接](tasks.md#implementation-task-970ce0245412bb80c59d81fa0591c2b483bcf7325380323d73234700eb308c11) · [HTTP 验收](tasks.md#implementation-task-204ca5a1f1722af8ba1b927af0404c3d4ba04ba175af2ddc430da4d015f562aa)
- **输入责任** `chapter_id` · `service` · `id` · 禁填 · derived
- **输入责任** `chapter_index` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `fb3a4778-e8bc-5d25-b693-347e8cf0fbee` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.confirmed_at` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_index`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.deadline\_expired · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-311d0ed925af49bc1a44386c200b9689a816fed941d4d20921d99a0adc644d36--2ef476d0c07b339a08f2646f160f0c090e90a08e54965004d2540597a42f65a0"></a>

#### `editorial-manuscript-delivery#deliver-ch1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch1#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#deliver-ch1-req` · `editorial-manuscript-delivery#register-chapter-01` · `editorial-manuscript-delivery#deliver-ch1#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-01"` · `$["chapter_index"]` = `1` · `$["confirmed_at"]` = `"2026-08-05T15:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch1"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/chapter_id` · `HTTP 409` `state.conflict`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-311d0ed925af49bc1a44386c200b9689a816fed941d4d20921d99a0adc644d36--41d0a8613e692120cee2ca27630f6abda5b489dafab9850732ce2f922db7d18e"></a>

#### `read.context-author-creation-4b3b04265360` / `editorial-manuscript-delivery#deliver-ch1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch1#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#deliver-ch1-req` · `editorial-manuscript-delivery#register-chapter-01` · `editorial-manuscript-delivery#deliver-ch1#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `editorial-manuscript-delivery_capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-01"` · `$["chapter_index"]` = `1` · `$["confirmed_at"]` = `"2026-08-05T15:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch1"`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-44f8cc1f1fe742b9a414497393319568f59a3f1a2ee0e3118a784ef1a0efc8e8"></a>

### 签约作者按期完成第2章文稿交付并出具《章节交稿确认》。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `editorial-manuscript-delivery#deliver-ch2-req` · `editorial-manuscript-delivery#register-chapter-02` · `editorial-manuscript-delivery#deliver-ch2#discover`
- **关联任务** [服务端](tasks.md#implementation-task-3a8bacbb6c340bfcaf994117a1d2ac1ea613d81203e7ddfb87375c5c1a7d8232) · [前端对接](tasks.md#implementation-task-970ce0245412bb80c59d81fa0591c2b483bcf7325380323d73234700eb308c11) · [HTTP 验收](tasks.md#implementation-task-204ca5a1f1722af8ba1b927af0404c3d4ba04ba175af2ddc430da4d015f562aa)
- **输入责任** `chapter_id` · `service` · `id` · 禁填 · derived
- **输入责任** `chapter_index` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `fb3a4778-e8bc-5d25-b693-347e8cf0fbee` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.confirmed_at` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_index`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-44f8cc1f1fe742b9a414497393319568f59a3f1a2ee0e3118a784ef1a0efc8e8--50033b78bf6497e77fadbc30d1c69f015490bd3678053a4a1029249c03ba6da7"></a>

#### `editorial-manuscript-delivery#deliver-ch2`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch2#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#deliver-ch2-req` · `editorial-manuscript-delivery#register-chapter-02` · `editorial-manuscript-delivery#deliver-ch2#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `capture_12_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-02"` · `$["chapter_index"]` = `2` · `$["confirmed_at"]` = `"2026-08-11T16:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch2"`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-44f8cc1f1fe742b9a414497393319568f59a3f1a2ee0e3118a784ef1a0efc8e8--ac6ec11e3555a880f3369e482c47e9b9336e26047f023e17126b5114a4ae646b"></a>

#### `read.context-author-creation-4b3b04265360` / `editorial-manuscript-delivery#deliver-ch2`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch2#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#deliver-ch2-req` · `editorial-manuscript-delivery#register-chapter-02` · `editorial-manuscript-delivery#deliver-ch2#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `editorial-manuscript-delivery_capture_12_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-02"` · `$["chapter_index"]` = `2` · `$["confirmed_at"]` = `"2026-08-11T16:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch2"`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-6b1e952b2d3421e57175ac4f6d08362a1b688e0cbf2486a0fa73de45a8aef580"></a>

### 签约作者按期完成第1章文稿交付并出具《章节交稿确认》。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `editorial-manuscript-delivery#deliver-ch1-req` · `editorial-manuscript-delivery#register-chapter-01` · `editorial-manuscript-delivery#deliver-ch1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-3a8bacbb6c340bfcaf994117a1d2ac1ea613d81203e7ddfb87375c5c1a7d8232) · [前端对接](tasks.md#implementation-task-970ce0245412bb80c59d81fa0591c2b483bcf7325380323d73234700eb308c11) · [HTTP 验收](tasks.md#implementation-task-204ca5a1f1722af8ba1b927af0404c3d4ba04ba175af2ddc430da4d015f562aa)
- **输入责任** `chapter_id` · `service` · `id` · 禁填 · derived
- **输入责任** `chapter_index` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `fb3a4778-e8bc-5d25-b693-347e8cf0fbee` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.confirmed_at` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_index`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-6b1e952b2d3421e57175ac4f6d08362a1b688e0cbf2486a0fa73de45a8aef580--af12348e38012cdbef5958c7e98c07ebda2e4c4e8f943a0d777dd33c50820998"></a>

#### `editor-goal-and-weekly-review` / `editorial-manuscript-delivery#deliver-ch1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch1#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#deliver-ch1-req` · `editorial-manuscript-delivery#register-chapter-01` · `editorial-manuscript-delivery#deliver-ch1#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-01"` · `$["chapter_index"]` = `1` · `$["confirmed_at"]` = `"2026-08-05T15:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch1"`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-6b1e952b2d3421e57175ac4f6d08362a1b688e0cbf2486a0fa73de45a8aef580--bb82b8cce638230dba40fd12f0e02737317009afc735ef3f282c80124c60cac1"></a>

#### `read.context-editor-performance-8f69828a9eba` / `editorial-manuscript-delivery#deliver-ch1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch1#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#deliver-ch1-req` · `editorial-manuscript-delivery#register-chapter-01` · `editorial-manuscript-delivery#deliver-ch1#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `editor-goal-and-weekly-review_capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-01"` · `$["chapter_index"]` = `1` · `$["confirmed_at"]` = `"2026-08-05T15:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch1"`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-acaae4dea49b09516f99426efd16f721b73dd5e954d8f809ce551af6e3446f17"></a>

### 签约作者按期完成第2章文稿交付并出具《章节交稿确认》。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `editorial-manuscript-delivery#deliver-ch2-req` · `editorial-manuscript-delivery#register-chapter-02` · `editorial-manuscript-delivery#deliver-ch2#discover`
- **关联任务** [服务端](tasks.md#implementation-task-3a8bacbb6c340bfcaf994117a1d2ac1ea613d81203e7ddfb87375c5c1a7d8232) · [前端对接](tasks.md#implementation-task-970ce0245412bb80c59d81fa0591c2b483bcf7325380323d73234700eb308c11) · [HTTP 验收](tasks.md#implementation-task-204ca5a1f1722af8ba1b927af0404c3d4ba04ba175af2ddc430da4d015f562aa)
- **输入责任** `chapter_id` · `service` · `id` · 禁填 · derived
- **输入责任** `chapter_index` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `fb3a4778-e8bc-5d25-b693-347e8cf0fbee` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.confirmed_at` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_index`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-acaae4dea49b09516f99426efd16f721b73dd5e954d8f809ce551af6e3446f17--64172279df15e71ac25780e2fbbd7170386c947e6ee491a65e7de735980abfb8"></a>

#### `editor-goal-and-weekly-review` / `editorial-manuscript-delivery#deliver-ch2`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch2#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#deliver-ch2-req` · `editorial-manuscript-delivery#register-chapter-02` · `editorial-manuscript-delivery#deliver-ch2#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `capture_12_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-02"` · `$["chapter_index"]` = `2` · `$["confirmed_at"]` = `"2026-08-11T16:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch2"`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-acaae4dea49b09516f99426efd16f721b73dd5e954d8f809ce551af6e3446f17--bed1bb4b4eece99b3d89746b2e56ce77fc05a5420fc6f5ecb9cee9d629626850"></a>

#### `read.context-editor-performance-8f69828a9eba` / `editorial-manuscript-delivery#deliver-ch2`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch2#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#deliver-ch2-req` · `editorial-manuscript-delivery#register-chapter-02` · `editorial-manuscript-delivery#deliver-ch2#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `editor-goal-and-weekly-review_capture_12_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-02"` · `$["chapter_index"]` = `2` · `$["confirmed_at"]` = `"2026-08-11T16:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch2"`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-e205ca753c58d978079158ba2a0f840b328ecadbfb73a985d2ac87508a6c5822"></a>

### 签约作者按期完成第1章文稿创作并落入专栏出版领域标的，出具《章节交稿确认》。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#request-ch1` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#deliver-ch1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-3a8bacbb6c340bfcaf994117a1d2ac1ea613d81203e7ddfb87375c5c1a7d8232) · [前端对接](tasks.md#implementation-task-970ce0245412bb80c59d81fa0591c2b483bcf7325380323d73234700eb308c11) · [HTTP 验收](tasks.md#implementation-task-204ca5a1f1722af8ba1b927af0404c3d4ba04ba175af2ddc430da4d015f562aa)
- **输入责任** `chapter_id` · `service` · `id` · 禁填 · derived
- **输入责任** `chapter_index` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `fb3a4778-e8bc-5d25-b693-347e8cf0fbee` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.confirmed_at` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_index`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-e205ca753c58d978079158ba2a0f840b328ecadbfb73a985d2ac87508a6c5822--b45547fdabe20bc3364a917a041db58b4df46e09de574428f4a549a22238440a"></a>

#### `journey-monthly-royalty` / `author-contract-onboarding#deliver-ch1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `author-contract-onboarding#deliver-ch1#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#request-ch1` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#deliver-ch1#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `capture_47_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["confirmed_at"]` = `"2026-08-08T15:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-deliver-ch1"`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-e205ca753c58d978079158ba2a0f840b328ecadbfb73a985d2ac87508a6c5822--a13cfd4e7c10cc88ef51b5b3698b8c5f7b5c2c9d4a2531b8ae443b4367b2cc80"></a>

#### `read.context-author-creation-0ad5b1432534` / `author-contract-onboarding#deliver-ch1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `author-contract-onboarding#deliver-ch1#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#request-ch1` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#deliver-ch1#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `journey-monthly-royalty_capture_47_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["confirmed_at"]` = `"2026-08-08T15:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-deliver-ch1"`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-ef4b9f87e4f8ad27b143ad956e25b9c67a2224a814ea0b99f0d731b316b31ede"></a>

### 签约作者按期完成第1章文稿创作并落入专栏出版领域标的，出具《章节交稿确认》。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#request-ch1` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#deliver-ch1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-3a8bacbb6c340bfcaf994117a1d2ac1ea613d81203e7ddfb87375c5c1a7d8232) · [前端对接](tasks.md#implementation-task-970ce0245412bb80c59d81fa0591c2b483bcf7325380323d73234700eb308c11) · [HTTP 验收](tasks.md#implementation-task-204ca5a1f1722af8ba1b927af0404c3d4ba04ba175af2ddc430da4d015f562aa)
- **输入责任** `chapter_id` · `service` · `id` · 禁填 · derived
- **输入责任** `chapter_index` · `service` · `int` · 禁填 · derived
- **输入责任** `confirmed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `fb3a4778-e8bc-5d25-b693-347e8cf0fbee` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.confirmed_at` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_id` · `fb3a4778-e8bc-5d25-b693-347e8cf0fbee.chapter_index`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-ef4b9f87e4f8ad27b143ad956e25b9c67a2224a814ea0b99f0d731b316b31ede--fe8687a37d4993de0b115edfb29e1502b1287904a3c5dbafacc273aa16024a15"></a>

#### `author-contract-onboarding#deliver-ch1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `author-contract-onboarding#deliver-ch1#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#request-ch1` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#deliver-ch1#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `capture_15_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["confirmed_at"]` = `"2026-08-08T15:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-deliver-ch1"`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-ef4b9f87e4f8ad27b143ad956e25b9c67a2224a814ea0b99f0d731b316b31ede--a6c2ce576f62a5d89a579637529fe08cbcef473a3e8d99572c455b2fadcadce7"></a>

#### `read.context-author-creation-24691ca224a3` / `author-contract-onboarding#deliver-ch1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `author-contract-onboarding#deliver-ch1#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#request-ch1` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#deliver-ch1#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `author-contract-onboarding_capture_15_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["confirmed_at"]` = `"2026-08-08T15:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-deliver-ch1"`

<a id="cap-write-route-confirm-fb3a4778-e8bc-5d25-b-2b4a7c5029913eb1d33386557adf32396e57694ef8e3e696c465bc810386c1e6--interaction-ef4b9f87e4f8ad27b143ad956e25b9c67a2224a814ea0b99f0d731b316b31ede--921b607a96a37d5c42e5cb2f191197bccf324038c9c5b78165974c12d9ce4d39"></a>

#### `read.context-column-proposal-24691ca224a3` / `author-contract-onboarding#deliver-ch1`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `confirmConfirmationManuscriptDelivery` · `POST /manuscript-delivery-requests/{manuscriptDeliveryRequestId}/confirmation`
- **入口资格** 从 `author-contract-onboarding#deliver-ch1#discover` 提供的当前关系 `ev:confirm-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#request-ch1` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#deliver-ch1#discover`
- **资源绑定** `manuscriptDeliveryRequestId` 来自 `author-contract-onboarding_capture_15_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:request` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /manuscript-delivery-confirmations/{manuscriptDeliveryConfirmationId}`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["confirmed_at"]` = `"2026-08-08T15:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-deliver-ch1"`

<a id="cap-write-route-create-0e43e05e-5301-50e7-b5-782e4c2c442422ccaee5da15686ce7f302776fd934abc3f32424ada8b5684dc6"></a>

## [创建专栏](slices/cap-write-route-create-0e43e05e-5301-50e7-b5-782e4c2c442422ccaee5da15686ce7f302776fd934abc3f32424ada8b5684dc6.json)

<a id="cap-write-route-create-0e43e05e-5301-50e7-b5-782e4c2c442422ccaee5da15686ce7f302776fd934abc3f32424ada8b5684dc6--interaction-c20001d4d60a57f1b14dd6cc49323bca879708ed71074bb52ecf6e7f279c6cac"></a>

### 创建专栏

- **角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **业务前置** `column-lifecycle#publisher` · `column-lifecycle#draft-discover`
- **关联任务** [服务端](tasks.md#implementation-task-b43af2ffbebfad874c622369d2ee6fa5244fbe35541afeef93fce1527671ab7f) · [前端对接](tasks.md#implementation-task-e7b06c85d33bbd576972dba26672e25592d2692e3575f9d7938b347a5fb8c488) · [HTTP 验收](tasks.md#implementation-task-f1690225b47d70fbd743307493d5542fe95ae0b8459ef3aa6e0e022d2fa012f2)
- **输入责任** `title` · `user` · `string` · 必填
- **输入责任** `planned_chapters` · `user` · `int` · 选填
- **输入责任** `status` · `user` · `string` · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `0e43e05e-5301-50e7-b5d0-71023d7ae18a` · `0e43e05e-5301-50e7-b5d0-71023d7ae18a.id` · `0e43e05e-5301-50e7-b5d0-71023d7ae18a.title` · `0e43e05e-5301-50e7-b5d0-71023d7ae18a.planned_chapters` · `0e43e05e-5301-50e7-b5d0-71023d7ae18a.status`
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-create-0e43e05e-5301-50e7-b5-782e4c2c442422ccaee5da15686ce7f302776fd934abc3f32424ada8b5684dc6--interaction-c20001d4d60a57f1b14dd6cc49323bca879708ed71074bb52ecf6e7f279c6cac--b80a80349069ee75164d75b5ef57d4479511aae18b66de58563eb59e7ca5ce00"></a>

#### `column-lifecycle#draft`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `createThingColumn` · `POST /publishers/{publisherId}/columns`
- **入口资格** 从 `column-lifecycle#draft-discover` 提供的当前关系 `ev:create-column` 进入
- **场景前置** `column-lifecycle#publisher` · `column-lifecycle#draft-discover`
- **资源绑定** `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#draft-discover` 的当前版本
- **请求示例** `planned_chapters` = `30` · `status` = `"draft"` · `title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}`
- **可读取的响应事实** `$["id"]` = `"thing.column-2"` · `$["planned_chapters"]` = `30` · `$["status"]` = `"draft"` · `$["title"]` = `"系统设计内功"`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 422` `input.forbiddenField` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-create-0e43e05e-5301-50e7-b5-782e4c2c442422ccaee5da15686ce7f302776fd934abc3f32424ada8b5684dc6--interaction-c20001d4d60a57f1b14dd6cc49323bca879708ed71074bb52ecf6e7f279c6cac--d89a4e3ce51790a99648c4ff0d679baa96e0813dd3c5fd735e0b738304a4cd99"></a>

#### `journey-subscribe-third-party` / `column-lifecycle#draft`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `createThingColumn` · `POST /publishers/{publisherId}/columns`
- **入口资格** 从 `column-lifecycle#draft-discover` 提供的当前关系 `ev:create-column` 进入
- **场景前置** `column-lifecycle#publisher` · `column-lifecycle#draft-discover`
- **资源绑定** `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#draft-discover` 的当前版本
- **请求示例** `planned_chapters` = `30` · `status` = `"draft"` · `title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}`
- **可读取的响应事实** `$["id"]` = `"column-system-design"` · `$["planned_chapters"]` = `30` · `$["status"]` = `"draft"` · `$["title"]` = `"系统设计内功"`

<a id="cap-write-route-create-0e43e05e-5301-50e7-b5-782e4c2c442422ccaee5da15686ce7f302776fd934abc3f32424ada8b5684dc6--interaction-c20001d4d60a57f1b14dd6cc49323bca879708ed71074bb52ecf6e7f279c6cac--a2b36ceb93ec7eaed907375ae2e5f8c30b26e1192cc816bfaf2d0d2c85f0e1cd"></a>

#### `read.context-third-party-payment-193227ea7f82` / `column-lifecycle#draft`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `createThingColumn` · `POST /publishers/{publisherId}/columns`
- **入口资格** 从 `column-lifecycle#draft-discover` 提供的当前关系 `ev:create-column` 进入
- **场景前置** `column-lifecycle#publisher` · `column-lifecycle#draft-discover`
- **资源绑定** `publisherId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#draft-discover` 的当前版本
- **请求示例** `planned_chapters` = `30` · `status` = `"draft"` · `title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}`
- **可读取的响应事实** `$["id"]` = `"column-system-design"` · `$["planned_chapters"]` = `30` · `$["status"]` = `"draft"` · `$["title"]` = `"系统设计内功"`

<a id="cap-write-route-create-1cf8db91-ce91-5b3e-99-f6a718b2d2e9097152a554e450e7fcb28102c4c5596796c4e2ae88e9c5ae6471"></a>

## [创建章节](slices/cap-write-route-create-1cf8db91-ce91-5b3e-99-f6a718b2d2e9097152a554e450e7fcb28102c4c5596796c4e2ae88e9c5ae6471.json)

<a id="cap-write-route-create-1cf8db91-ce91-5b3e-99-f6a718b2d2e9097152a554e450e7fcb28102c4c5596796c4e2ae88e9c5ae6471--interaction-51068b427bc823fe81ed29f8ba81bf92ea970d8caea7fb9cbd89c2f344bbf1b3"></a>

### 创建章节

- **角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **业务前置** `column-lifecycle#draft` · `column-lifecycle#chapter` · `column-lifecycle#chapter-temp-discover`
- **关联任务** [服务端](tasks.md#implementation-task-c2366fd314254f81ada27e1832191448065b7299b4bb3bd88d002c7f54d5754d) · [前端对接](tasks.md#implementation-task-31c6342f248cd8d3f0c0f463b54afbf22d61b601143254a065068816825f1292) · [HTTP 验收](tasks.md#implementation-task-900a575be7b8e1ca55556ae1dc47a0a67ebe81d7ecbcd11364a6a3ac662ad368)
- **输入责任** `title` · `user` · `string` · 必填
- **输入责任** `chapter_code` · `user` · `string` · 必填
- **输入责任** `summary` · `user` · `string` · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `1cf8db91-ce91-5b3e-9972-f491fb8b9e31` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.id` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.title` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.chapter_code` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.summary`

<a id="cap-write-route-create-1cf8db91-ce91-5b3e-99-f6a718b2d2e9097152a554e450e7fcb28102c4c5596796c4e2ae88e9c5ae6471--interaction-51068b427bc823fe81ed29f8ba81bf92ea970d8caea7fb9cbd89c2f344bbf1b3--c9fd2dd6b7f81cd2718962b3b223c2666b89b7212d61c22426b8015a4baf197b"></a>

#### `column-lifecycle#chapter-temp`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `createThingChapter` · `POST /publishers/{publisherId}/columns/{columnId}/chapters`
- **入口资格** 从 `column-lifecycle#chapter-temp-discover` 提供的当前关系 `ev:create-chapter` 进入
- **场景前置** `column-lifecycle#draft` · `column-lifecycle#chapter` · `column-lifecycle#chapter-temp-discover`
- **资源绑定** `columnId` 来自 `domain_column-lifecycle#draft` · `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#chapter-temp-discover` 的当前版本
- **请求示例** `chapter_code` = `"SD-TEMP"` · `title` = `"待删草稿"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **可读取的响应事实** `$["chapter_code"]` = `"SD-TEMP"` · `$["id"]` = `"thing.chapter-4"` · `$["title"]` = `"待删草稿"`

<a id="cap-write-route-create-1cf8db91-ce91-5b3e-99-f6a718b2d2e9097152a554e450e7fcb28102c4c5596796c4e2ae88e9c5ae6471--interaction-51068b427bc823fe81ed29f8ba81bf92ea970d8caea7fb9cbd89c2f344bbf1b3--05db1a7f399b673cb15f8e10251da6d463ee4e39729ddb72ee01cdb37a4216b2"></a>

#### `journey-subscribe-third-party` / `column-lifecycle#chapter-temp`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `createThingChapter` · `POST /publishers/{publisherId}/columns/{columnId}/chapters`
- **入口资格** 从 `column-lifecycle#chapter-temp-discover` 提供的当前关系 `ev:create-chapter` 进入
- **场景前置** `column-lifecycle#draft` · `column-lifecycle#chapter` · `column-lifecycle#chapter-temp-discover`
- **资源绑定** `columnId` 来自 `domain_column-lifecycle#draft` · `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#chapter-temp-discover` 的当前版本
- **请求示例** `chapter_code` = `"SD-TEMP"` · `title` = `"待删草稿"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **可读取的响应事实** `$["chapter_code"]` = `"SD-TEMP"` · `$["id"]` = `"thing.chapter-4"` · `$["title"]` = `"待删草稿"`

<a id="cap-write-route-create-1cf8db91-ce91-5b3e-99-f6a718b2d2e9097152a554e450e7fcb28102c4c5596796c4e2ae88e9c5ae6471--interaction-51068b427bc823fe81ed29f8ba81bf92ea970d8caea7fb9cbd89c2f344bbf1b3--4674fa714286250832a53f3c7e62f8c90c758af9883156187e29564c0642a61a"></a>

#### `read.context-third-party-payment-193227ea7f82` / `column-lifecycle#chapter-temp`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `createThingChapter` · `POST /publishers/{publisherId}/columns/{columnId}/chapters`
- **入口资格** 从 `column-lifecycle#chapter-temp-discover` 提供的当前关系 `ev:create-chapter` 进入
- **场景前置** `column-lifecycle#draft` · `column-lifecycle#chapter` · `column-lifecycle#chapter-temp-discover`
- **资源绑定** `columnId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#draft` · `publisherId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#chapter-temp-discover` 的当前版本
- **请求示例** `chapter_code` = `"SD-TEMP"` · `title` = `"待删草稿"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **可读取的响应事实** `$["chapter_code"]` = `"SD-TEMP"` · `$["id"]` = `"thing.chapter-4"` · `$["title"]` = `"待删草稿"`

<a id="cap-write-route-create-1cf8db91-ce91-5b3e-99-f6a718b2d2e9097152a554e450e7fcb28102c4c5596796c4e2ae88e9c5ae6471--interaction-f7bd2795bce8c607901318cca225bb5f563f1106f87caf90fd80d3ecf9906188"></a>

### 创建章节

- **角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **业务前置** `column-lifecycle#draft` · `column-lifecycle#chapter-discover`
- **关联任务** [服务端](tasks.md#implementation-task-c2366fd314254f81ada27e1832191448065b7299b4bb3bd88d002c7f54d5754d) · [前端对接](tasks.md#implementation-task-31c6342f248cd8d3f0c0f463b54afbf22d61b601143254a065068816825f1292) · [HTTP 验收](tasks.md#implementation-task-900a575be7b8e1ca55556ae1dc47a0a67ebe81d7ecbcd11364a6a3ac662ad368)
- **输入责任** `title` · `user` · `string` · 必填
- **输入责任** `chapter_code` · `user` · `string` · 必填
- **输入责任** `summary` · `user` · `string` · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `1cf8db91-ce91-5b3e-9972-f491fb8b9e31` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.id` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.title` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.chapter_code` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.summary`
- **失败与恢复** domain.before\_write · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-create-1cf8db91-ce91-5b3e-99-f6a718b2d2e9097152a554e450e7fcb28102c4c5596796c4e2ae88e9c5ae6471--interaction-f7bd2795bce8c607901318cca225bb5f563f1106f87caf90fd80d3ecf9906188--e5f7c30fb3890aa82a1cb935c8dec562291af23c6cd1b773b3c54b42241eedf7"></a>

#### `column-lifecycle#chapter`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `createThingChapter` · `POST /publishers/{publisherId}/columns/{columnId}/chapters`
- **入口资格** 从 `column-lifecycle#chapter-discover` 提供的当前关系 `ev:create-chapter` 进入
- **场景前置** `column-lifecycle#draft` · `column-lifecycle#chapter-discover`
- **资源绑定** `columnId` 来自 `domain_column-lifecycle#draft` · `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#chapter-discover` 的当前版本
- **请求示例** `chapter_code` = `"SD-01"` · `summary` = `"初稿提纲"` · `title` = `"第 1 讲：业务建模起点"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **可读取的响应事实** `$["chapter_code"]` = `"SD-01"` · `$["id"]` = `"thing.chapter-3"` · `$["summary"]` = `"初稿提纲"` · `$["title"]` = `"第 1 讲：业务建模起点"`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 409` `guard.rejected` · `HTTP 422` `input.forbiddenField` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-create-1cf8db91-ce91-5b3e-99-f6a718b2d2e9097152a554e450e7fcb28102c4c5596796c4e2ae88e9c5ae6471--interaction-f7bd2795bce8c607901318cca225bb5f563f1106f87caf90fd80d3ecf9906188--99be074420aad609bb9654e6482a6a40b183a2bda00c2283f3c9aac4103fdb80"></a>

#### `journey-subscribe-third-party` / `column-lifecycle#chapter`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `createThingChapter` · `POST /publishers/{publisherId}/columns/{columnId}/chapters`
- **入口资格** 从 `column-lifecycle#chapter-discover` 提供的当前关系 `ev:create-chapter` 进入
- **场景前置** `column-lifecycle#draft` · `column-lifecycle#chapter-discover`
- **资源绑定** `columnId` 来自 `domain_column-lifecycle#draft` · `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#chapter-discover` 的当前版本
- **请求示例** `chapter_code` = `"SD-01"` · `summary` = `"初稿提纲"` · `title` = `"第 1 讲：业务建模起点"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **可读取的响应事实** `$["chapter_code"]` = `"SD-01"` · `$["id"]` = `"chapter-sd-01"` · `$["summary"]` = `"初稿提纲"` · `$["title"]` = `"第 1 讲：业务建模起点"`

<a id="cap-write-route-create-1cf8db91-ce91-5b3e-99-f6a718b2d2e9097152a554e450e7fcb28102c4c5596796c4e2ae88e9c5ae6471--interaction-f7bd2795bce8c607901318cca225bb5f563f1106f87caf90fd80d3ecf9906188--be16cfa89edc7bbfc05ae236b0af3fa25282256fa6fa8965a90fcc25b6630b85"></a>

#### `read.context-third-party-payment-193227ea7f82` / `column-lifecycle#chapter`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `createThingChapter` · `POST /publishers/{publisherId}/columns/{columnId}/chapters`
- **入口资格** 从 `column-lifecycle#chapter-discover` 提供的当前关系 `ev:create-chapter` 进入
- **场景前置** `column-lifecycle#draft` · `column-lifecycle#chapter-discover`
- **资源绑定** `columnId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#draft` · `publisherId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#chapter-discover` 的当前版本
- **请求示例** `chapter_code` = `"SD-01"` · `summary` = `"初稿提纲"` · `title` = `"第 1 讲：业务建模起点"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **可读取的响应事实** `$["chapter_code"]` = `"SD-01"` · `$["id"]` = `"chapter-sd-01"` · `$["summary"]` = `"初稿提纲"` · `$["title"]` = `"第 1 讲：业务建模起点"`

<a id="cap-write-route-create-d1dfec0f-1d89-57cd-97-4058f318b0d006f74db5a373581dbc65bc3927e5d9bf0487f38ff9802506203d"></a>

## [创建内容平台](slices/cap-write-route-create-d1dfec0f-1d89-57cd-97-4058f318b0d006f74db5a373581dbc65bc3927e5d9bf0487f38ff9802506203d.json)

<a id="cap-write-route-create-d1dfec0f-1d89-57cd-97-4058f318b0d006f74db5a373581dbc65bc3927e5d9bf0487f38ff9802506203d--interaction-3afc26ce270e08f16e64871a6d3c84c7edae9caa5ce885666e410f0a0d6a0227"></a>

### 创建内容平台

- **角色** `7fb6eb55-4d79-5fb2-8684-41bc85742904`
- **业务前置** `column-lifecycle#publisher-discover`
- **关联任务** [服务端](tasks.md#implementation-task-8b767feef2d59be163abf2b8e1fcbe0b8677b777d83b79d47101dcf7b1aa0951) · [前端对接](tasks.md#implementation-task-86e7e8412785e5287553434bc34812c4a503882b2b220dd3e8296f9804c760d3) · [HTTP 验收](tasks.md#implementation-task-fc094c2210948a6cf4be0159df036bf359fca41ef43c93f4d2d70d7c2209877f)
- **输入责任** `display_name` · `user` · `string` · 必填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `d1dfec0f-1d89-57cd-9799-61bd6e13c9e0` · `d1dfec0f-1d89-57cd-9799-61bd6e13c9e0.id` · `d1dfec0f-1d89-57cd-9799-61bd6e13c9e0.display_name`
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-create-d1dfec0f-1d89-57cd-97-4058f318b0d006f74db5a373581dbc65bc3927e5d9bf0487f38ff9802506203d--interaction-3afc26ce270e08f16e64871a6d3c84c7edae9caa5ce885666e410f0a0d6a0227--47db24d317b8dfee15fde9cb37173f9e729f421464c2604fccc9181dd9c4a9b7"></a>

#### `column-lifecycle#publisher`

- **执行角色** `7fb6eb55-4d79-5fb2-8684-41bc85742904`
- **入口操作** `createPartyPublisher` · `POST /publishers`
- **入口资格** 从 `column-lifecycle#publisher-discover` 提供的当前关系 `ev:create-publisher` 进入
- **场景前置** `column-lifecycle#publisher-discover`
- **请求示例** `display_name` = `"内容平台"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}`
- **可读取的响应事实** `$["display_name"]` = `"内容平台"` · `$["id"]` = `"party.publisher-1"`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-create-d1dfec0f-1d89-57cd-97-4058f318b0d006f74db5a373581dbc65bc3927e5d9bf0487f38ff9802506203d--interaction-3afc26ce270e08f16e64871a6d3c84c7edae9caa5ce885666e410f0a0d6a0227--850593d2c819bef6c23a998b1485428bc353c602aa9e45268f8c6b68d656cad3"></a>

#### `journey-subscribe-third-party` / `column-lifecycle#publisher`

- **执行角色** `7fb6eb55-4d79-5fb2-8684-41bc85742904`
- **入口操作** `createPartyPublisher` · `POST /publishers`
- **入口资格** 从 `column-lifecycle#publisher-discover` 提供的当前关系 `ev:create-publisher` 进入
- **场景前置** `column-lifecycle#publisher-discover`
- **请求示例** `display_name` = `"内容平台"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}`
- **可读取的响应事实** `$["display_name"]` = `"内容平台"` · `$["id"]` = `"publisher-main"`

<a id="cap-write-route-create-d1dfec0f-1d89-57cd-97-4058f318b0d006f74db5a373581dbc65bc3927e5d9bf0487f38ff9802506203d--interaction-3afc26ce270e08f16e64871a6d3c84c7edae9caa5ce885666e410f0a0d6a0227--e768a85fc95c68d5ca752123cddefce00372dfe891c82d42b4bbe600b4cc22e9"></a>

#### `read.context-third-party-payment-193227ea7f82` / `column-lifecycle#publisher`

- **执行角色** `7fb6eb55-4d79-5fb2-8684-41bc85742904`
- **入口操作** `createPartyPublisher` · `POST /publishers`
- **入口资格** 从 `column-lifecycle#publisher-discover` 提供的当前关系 `ev:create-publisher` 进入
- **场景前置** `column-lifecycle#publisher-discover`
- **请求示例** `display_name` = `"内容平台"`
- **响应状态** `201`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}`
- **可读取的响应事实** `$["display_name"]` = `"内容平台"` · `$["id"]` = `"publisher-main"`

<a id="cap-write-route-delete-1cf8db91-ce91-5b3e-99-0e3ba35df3268e9b14a634d10555dd97fec29da79113188734ca62ca045ef7bb"></a>

## [删除章节](slices/cap-write-route-delete-1cf8db91-ce91-5b3e-99-0e3ba35df3268e9b14a634d10555dd97fec29da79113188734ca62ca045ef7bb.json)

<a id="cap-write-route-delete-1cf8db91-ce91-5b3e-99-0e3ba35df3268e9b14a634d10555dd97fec29da79113188734ca62ca045ef7bb--interaction-82918ba86eae9162484a531b9dd3dfc58957d00a6ae1c2e306fd5e583e21a6aa"></a>

### 删除章节

- **角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **业务前置** `column-lifecycle#chapter-temp` · `column-lifecycle#replace-chapter` · `column-lifecycle#delete-chapter-discover`
- **关联任务** [服务端](tasks.md#implementation-task-98b3fa5c2659770aff7823e3d6b9b77e077ed69706e2bcf7c5db857932762e4c) · [前端对接](tasks.md#implementation-task-64431184c74f0e8b513c03cb242a28c1b06603989fc51958b2768c26f2fb4ee8) · [HTTP 验收](tasks.md#implementation-task-197f3157f667bb656eb2969e8a2855797eea3ac53c71ccd1e4130a0a72679619)
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `chapter_code` · `service` · `string` · 禁填 · service-value
- **成功结果** `1cf8db91-ce91-5b3e-9972-f491fb8b9e31` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.id` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.title` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.chapter_code` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.summary`
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-delete-1cf8db91-ce91-5b3e-99-0e3ba35df3268e9b14a634d10555dd97fec29da79113188734ca62ca045ef7bb--interaction-82918ba86eae9162484a531b9dd3dfc58957d00a6ae1c2e306fd5e583e21a6aa--7716ad918142b93870b0c1aa2d1d5f11b5dfdc82f0a843e08f6e5f227f47194f"></a>

#### `column-lifecycle#delete-chapter`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `deleteThingChapter` · `DELETE /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **入口资格** 从 `column-lifecycle#delete-chapter-discover` 提供的当前关系 `ev:delete-chapter` 进入
- **场景前置** `column-lifecycle#chapter-temp` · `column-lifecycle#replace-chapter` · `column-lifecycle#delete-chapter-discover`
- **资源绑定** `chapterId` 来自 `domain_column-lifecycle#chapter-temp` · `columnId` 来自 `domain_column-lifecycle#draft` · `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#delete-chapter-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-delete-1cf8db91-ce91-5b3e-99-0e3ba35df3268e9b14a634d10555dd97fec29da79113188734ca62ca045ef7bb--interaction-82918ba86eae9162484a531b9dd3dfc58957d00a6ae1c2e306fd5e583e21a6aa--9cb9b1124877b1ebb9694ec973829210f354c702e0e2d565ccc58036247603b7"></a>

#### `journey-subscribe-third-party` / `column-lifecycle#delete-chapter`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `deleteThingChapter` · `DELETE /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **入口资格** 从 `column-lifecycle#delete-chapter-discover` 提供的当前关系 `ev:delete-chapter` 进入
- **场景前置** `column-lifecycle#chapter-temp` · `column-lifecycle#replace-chapter` · `column-lifecycle#delete-chapter-discover`
- **资源绑定** `chapterId` 来自 `domain_column-lifecycle#chapter-temp` · `columnId` 来自 `domain_column-lifecycle#draft` · `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#delete-chapter-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`

<a id="cap-write-route-delete-1cf8db91-ce91-5b3e-99-0e3ba35df3268e9b14a634d10555dd97fec29da79113188734ca62ca045ef7bb--interaction-82918ba86eae9162484a531b9dd3dfc58957d00a6ae1c2e306fd5e583e21a6aa--7ead46e3cdd207328ad5ee210675e222410e47ab42ede21a59107b940247bbf2"></a>

#### `read.context-third-party-payment-193227ea7f82` / `column-lifecycle#delete-chapter`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `deleteThingChapter` · `DELETE /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **入口资格** 从 `column-lifecycle#delete-chapter-discover` 提供的当前关系 `ev:delete-chapter` 进入
- **场景前置** `column-lifecycle#chapter-temp` · `column-lifecycle#replace-chapter` · `column-lifecycle#delete-chapter-discover`
- **资源绑定** `chapterId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#chapter-temp` · `columnId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#draft` · `publisherId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#delete-chapter-discover` 的当前版本
- **响应状态** `204`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1"></a>

## [发起专栏选题意向](slices/cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1.json)

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-085916e6091d8d2750621b15ab76866c9e551cd74975e36afb6999be54479603"></a>

### 选题提案作者（专栏作者）在立项磋商渠道向立项策划编辑（专栏编辑）提交《专栏选题意向》，拟定选题为系统设计内功、计划30篇。

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **关联任务** [服务端](tasks.md#implementation-task-4010a12a11f3a31556cd939d494489c2fddb695c3503e4be3623b407281418de) · [前端对接](tasks.md#implementation-task-b7c74ad630e5222d90deb74e78c810d8d3aa15a96ebe0fe67a779da5322f8041) · [HTTP 验收](tasks.md#implementation-task-3fef34c2d2cbc5f434f315e5e8a7f1b56eedb988c52defb1ed2a4156cd9f75ae)
- **输入责任** `topic_title` · `user` · `string` · 必填
- **输入责任** `target_chapters` · `user` · `int` · 必填
- **输入责任** `topic_id` · `resource` · `id` · 选填 · 候选资源 `58c06595-1b31-5eb1-bbfa-655ee648ec13`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `5f5bb769-3754-5080-938a-96f71b415ada` · `5f5bb769-3754-5080-938a-96f71b415ada.id` · `5f5bb769-3754-5080-938a-96f71b415ada.started_at` · `5f5bb769-3754-5080-938a-96f71b415ada.expired_at` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_title` · `5f5bb769-3754-5080-938a-96f71b415ada.target_chapters` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_id`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-085916e6091d8d2750621b15ab76866c9e551cd74975e36afb6999be54479603--0e6deda270c8bdbbd5c412db853f23ec4b7e891836555a31fbcef6948f6ae1eb"></a>

#### `journey-discontinued-refund` / `author-proposal-channel#topic-proposal`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `openRfpTopicProposal` · `POST /topic-proposals`
- **请求示例** `target_chapters` = `30` · `topic_title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:propose-sample-manuscript`
- **详情读取** `GET /topic-proposals/{proposalId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-08T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-topic-proposal"` · `$["started_at"]` = `"2026-08-01T09:00:00Z"` · `$["target_chapters"]` = `30` · `$["topic_title"]` = `"系统设计内功"`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-085916e6091d8d2750621b15ab76866c9e551cd74975e36afb6999be54479603--9f0988256d166bef0e4d82fa72a8865db65cac2e48590e15bc35a77c4a48d6b2"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `author-proposal-channel#topic-proposal`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `openRfpTopicProposal` · `POST /topic-proposals`
- **请求示例** `target_chapters` = `30` · `topic_title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:propose-sample-manuscript`
- **详情读取** `GET /topic-proposals/{proposalId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-08T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-topic-proposal"` · `$["started_at"]` = `"2026-08-01T09:00:00Z"` · `$["target_chapters"]` = `30` · `$["topic_title"]` = `"系统设计内功"`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-75eabaf3994470318f279dbc6fa335406d95a2e5d4ef0582fcde7ab12ef5db5f"></a>

### 选题提案作者（专栏作者）在立项磋商渠道向立项策划编辑（专栏编辑）提交《专栏选题意向》，拟定选题为系统设计内功、计划30篇。

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **关联任务** [服务端](tasks.md#implementation-task-4010a12a11f3a31556cd939d494489c2fddb695c3503e4be3623b407281418de) · [前端对接](tasks.md#implementation-task-b7c74ad630e5222d90deb74e78c810d8d3aa15a96ebe0fe67a779da5322f8041) · [HTTP 验收](tasks.md#implementation-task-3fef34c2d2cbc5f434f315e5e8a7f1b56eedb988c52defb1ed2a4156cd9f75ae)
- **输入责任** `topic_title` · `user` · `string` · 必填
- **输入责任** `target_chapters` · `user` · `int` · 必填
- **输入责任** `topic_id` · `resource` · `id` · 选填 · 候选资源 `58c06595-1b31-5eb1-bbfa-655ee648ec13`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `5f5bb769-3754-5080-938a-96f71b415ada` · `5f5bb769-3754-5080-938a-96f71b415ada.id` · `5f5bb769-3754-5080-938a-96f71b415ada.started_at` · `5f5bb769-3754-5080-938a-96f71b415ada.expired_at` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_title` · `5f5bb769-3754-5080-938a-96f71b415ada.target_chapters` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_id`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/target_chapters` · 停止当前操作

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-75eabaf3994470318f279dbc6fa335406d95a2e5d4ef0582fcde7ab12ef5db5f--292398db5d8be0b2a1c1d8b68ca17600297e1aa979d57c85a658b8b1886fd207"></a>

#### `author-proposal-channel#topic-proposal`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `openRfpTopicProposal` · `POST /topic-proposals`
- **请求示例** `target_chapters` = `30` · `topic_title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:propose-sample-manuscript`
- **详情读取** `GET /topic-proposals/{proposalId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-08T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-topic-proposal"` · `$["started_at"]` = `"2026-08-01T09:00:00Z"` · `$["target_chapters"]` = `30` · `$["topic_title"]` = `"系统设计内功"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/target_chapters`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-75eabaf3994470318f279dbc6fa335406d95a2e5d4ef0582fcde7ab12ef5db5f--0be1877863d95ad2eaa7d816b1b36088dd9891c5a84b4ba9a37e93ed2bf6983c"></a>

#### `read.context-column-proposal-b6a2538a47b4` / `author-proposal-channel#topic-proposal`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `openRfpTopicProposal` · `POST /topic-proposals`
- **请求示例** `target_chapters` = `30` · `topic_title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:propose-sample-manuscript`
- **详情读取** `GET /topic-proposals/{proposalId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-08T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-topic-proposal"` · `$["started_at"]` = `"2026-08-01T09:00:00Z"` · `$["target_chapters"]` = `30` · `$["topic_title"]` = `"系统设计内功"`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-75eabaf3994470318f279dbc6fa335406d95a2e5d4ef0582fcde7ab12ef5db5f--20d11c4f4eabad45829f505f97e708e02d2c4320a005e8b6cd98e382e91dd568"></a>

#### `read.context-publishing-b6a2538a47b4` / `author-proposal-channel#topic-proposal`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `openRfpTopicProposal` · `POST /topic-proposals`
- **请求示例** `target_chapters` = `30` · `topic_title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:propose-sample-manuscript`
- **详情读取** `GET /topic-proposals/{proposalId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-08T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-topic-proposal"` · `$["started_at"]` = `"2026-08-01T09:00:00Z"` · `$["target_chapters"]` = `30` · `$["topic_title"]` = `"系统设计内功"`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-903e399d6a11053160b17887e7474dbab2fd0a90c6bc364bd6f217701a450b43"></a>

### 选题提案作者（专栏作者）在立项磋商渠道向立项策划编辑（专栏编辑）提交《专栏选题意向》，拟定选题为系统设计内功、计划30篇。

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **关联任务** [服务端](tasks.md#implementation-task-4010a12a11f3a31556cd939d494489c2fddb695c3503e4be3623b407281418de) · [前端对接](tasks.md#implementation-task-b7c74ad630e5222d90deb74e78c810d8d3aa15a96ebe0fe67a779da5322f8041) · [HTTP 验收](tasks.md#implementation-task-3fef34c2d2cbc5f434f315e5e8a7f1b56eedb988c52defb1ed2a4156cd9f75ae)
- **输入责任** `topic_title` · `user` · `string` · 必填
- **输入责任** `target_chapters` · `user` · `int` · 必填
- **输入责任** `topic_id` · `resource` · `id` · 选填 · 候选资源 `58c06595-1b31-5eb1-bbfa-655ee648ec13`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `5f5bb769-3754-5080-938a-96f71b415ada` · `5f5bb769-3754-5080-938a-96f71b415ada.id` · `5f5bb769-3754-5080-938a-96f71b415ada.started_at` · `5f5bb769-3754-5080-938a-96f71b415ada.expired_at` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_title` · `5f5bb769-3754-5080-938a-96f71b415ada.target_chapters` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_id`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-903e399d6a11053160b17887e7474dbab2fd0a90c6bc364bd6f217701a450b43--ff4855f8ee846da13b15fb05c8fe032e3c1bbfe2bcc3533cd2c74b7fbb918f4c"></a>

#### `author-breach-penalty` / `author-proposal-channel#topic-proposal`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `openRfpTopicProposal` · `POST /topic-proposals`
- **请求示例** `target_chapters` = `30` · `topic_title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:propose-sample-manuscript`
- **详情读取** `GET /topic-proposals/{proposalId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-08T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-topic-proposal"` · `$["started_at"]` = `"2026-08-01T09:00:00Z"` · `$["target_chapters"]` = `30` · `$["topic_title"]` = `"系统设计内功"`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-903e399d6a11053160b17887e7474dbab2fd0a90c6bc364bd6f217701a450b43--4cb8a0b10e66df913da9b5d13cd09216dfcdc44f713def8e8c80b0b7173fbb53"></a>

#### `author-contract-onboarding` / `author-proposal-channel#topic-proposal`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `openRfpTopicProposal` · `POST /topic-proposals`
- **请求示例** `target_chapters` = `30` · `topic_title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:propose-sample-manuscript`
- **详情读取** `GET /topic-proposals/{proposalId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-08T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-topic-proposal"` · `$["started_at"]` = `"2026-08-01T09:00:00Z"` · `$["target_chapters"]` = `30` · `$["topic_title"]` = `"系统设计内功"`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-903e399d6a11053160b17887e7474dbab2fd0a90c6bc364bd6f217701a450b43--11c71040c30cba79350b3f7725c90c423b729747315fa8915b153f14ca27ad75"></a>

#### `read.context-author-creation-24691ca224a3` / `author-proposal-channel#topic-proposal`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `openRfpTopicProposal` · `POST /topic-proposals`
- **请求示例** `target_chapters` = `30` · `topic_title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:propose-sample-manuscript`
- **详情读取** `GET /topic-proposals/{proposalId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-08T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-topic-proposal"` · `$["started_at"]` = `"2026-08-01T09:00:00Z"` · `$["target_chapters"]` = `30` · `$["topic_title"]` = `"系统设计内功"`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-903e399d6a11053160b17887e7474dbab2fd0a90c6bc364bd6f217701a450b43--32cd5d05669ff48a005b227e75c380f1935f0d7931932b47e4d92c200bd6e8b7"></a>

#### `read.context-author-creation-e9e119e0688f` / `author-proposal-channel#topic-proposal`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `openRfpTopicProposal` · `POST /topic-proposals`
- **请求示例** `target_chapters` = `30` · `topic_title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:propose-sample-manuscript`
- **详情读取** `GET /topic-proposals/{proposalId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-08T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-topic-proposal"` · `$["started_at"]` = `"2026-08-01T09:00:00Z"` · `$["target_chapters"]` = `30` · `$["topic_title"]` = `"系统设计内功"`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-903e399d6a11053160b17887e7474dbab2fd0a90c6bc364bd6f217701a450b43--3fad98080a976940ad2d557f52e7dc8fe1a14c4b8aeeb57b677dcd1104529db5"></a>

#### `read.context-column-proposal-24691ca224a3` / `author-proposal-channel#topic-proposal`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `openRfpTopicProposal` · `POST /topic-proposals`
- **请求示例** `target_chapters` = `30` · `topic_title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:propose-sample-manuscript`
- **详情读取** `GET /topic-proposals/{proposalId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-08T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-topic-proposal"` · `$["started_at"]` = `"2026-08-01T09:00:00Z"` · `$["target_chapters"]` = `30` · `$["topic_title"]` = `"系统设计内功"`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-a65132b9259ebcbc6b341a0e3beb0037bc925d4a21245db9e0c173361fe3d6a6"></a>

### 选题提案作者（专栏作者）在立项磋商渠道向立项策划编辑（专栏编辑）提交《专栏选题意向》，拟定选题为系统设计内功、计划30篇。

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **关联任务** [服务端](tasks.md#implementation-task-4010a12a11f3a31556cd939d494489c2fddb695c3503e4be3623b407281418de) · [前端对接](tasks.md#implementation-task-b7c74ad630e5222d90deb74e78c810d8d3aa15a96ebe0fe67a779da5322f8041) · [HTTP 验收](tasks.md#implementation-task-3fef34c2d2cbc5f434f315e5e8a7f1b56eedb988c52defb1ed2a4156cd9f75ae)
- **输入责任** `topic_title` · `user` · `string` · 必填
- **输入责任** `target_chapters` · `user` · `int` · 必填
- **输入责任** `topic_id` · `resource` · `id` · 选填 · 候选资源 `58c06595-1b31-5eb1-bbfa-655ee648ec13`
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `5f5bb769-3754-5080-938a-96f71b415ada` · `5f5bb769-3754-5080-938a-96f71b415ada.id` · `5f5bb769-3754-5080-938a-96f71b415ada.started_at` · `5f5bb769-3754-5080-938a-96f71b415ada.expired_at` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_title` · `5f5bb769-3754-5080-938a-96f71b415ada.target_chapters` · `5f5bb769-3754-5080-938a-96f71b415ada.topic_id`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-a65132b9259ebcbc6b341a0e3beb0037bc925d4a21245db9e0c173361fe3d6a6--c9001a373b84296a1b3a01228b60d14b3434727fa54c72e85eb2c320f3f66a84"></a>

#### `journey-monthly-royalty` / `author-proposal-channel#topic-proposal`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `openRfpTopicProposal` · `POST /topic-proposals`
- **请求示例** `target_chapters` = `30` · `topic_title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:propose-sample-manuscript`
- **详情读取** `GET /topic-proposals/{proposalId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-08T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-topic-proposal"` · `$["started_at"]` = `"2026-08-01T09:00:00Z"` · `$["target_chapters"]` = `30` · `$["topic_title"]` = `"系统设计内功"`

<a id="cap-write-route-open-5f5bb769-3754-5080-938a-22f906db258d701d951881989db8389ba2ec4b24353b0a37b6c75654c5cfafb1--interaction-a65132b9259ebcbc6b341a0e3beb0037bc925d4a21245db9e0c173361fe3d6a6--2ccfbc601940d173851767343d194fe5f16bace0c85ba4a5e2265259752ae90a"></a>

#### `read.context-author-creation-0ad5b1432534` / `author-proposal-channel#topic-proposal`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `openRfpTopicProposal` · `POST /topic-proposals`
- **请求示例** `target_chapters` = `30` · `topic_title` = `"系统设计内功"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:proposals` · `ev:propose-sample-manuscript`
- **详情读取** `GET /topic-proposals/{proposalId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-08T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-topic-proposal"` · `$["started_at"]` = `"2026-08-01T09:00:00Z"` · `$["target_chapters"]` = `30` · `$["topic_title"]` = `"系统设计内功"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a"></a>

## [提交试写大纲与样稿，回应专栏选题意向](slices/cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a.json)

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-15dc0575d5bde9fbd8a8ab44289aa0e9de5f191aa4f762d8a117808fd2fba04c"></a>

### 选题提案作者根据策划编辑建议打磨大纲并补充试写，提交第2版《试写大纲与样稿》，累计试写样稿达到3篇。这一版通过评审，结果记入《专栏立项评审凭证》。

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **关联任务** [服务端](tasks.md#implementation-task-87b605cc6d25fa45cae4d5c66ef13a439bb972c29151dedebd088f5ed5e8d94b) · [前端对接](tasks.md#implementation-task-2153fe17ee301b1bc8ff4ba7aa3a6c2fc59b3fca3e6ac731ff0d7931354c80e7) · [HTTP 验收](tasks.md#implementation-task-117ac6610999fe12f6696bf90bdb73df2b74dd6b59fbc0de652815c39efd0a39)
- **输入责任** `outline_version` · `user` · `string` · 必填
- **输入责任** `sample_chapter_count` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.id` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.started_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.expired_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.outline_version` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.sample_chapter_count`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-15dc0575d5bde9fbd8a8ab44289aa0e9de5f191aa4f762d8a117808fd2fba04c--401ba3dc907d34fff7322ec7cf0862827b68a41abaeb6c381b5773dbe12a8c06"></a>

#### `journey-discontinued-refund` / `author-proposal-channel#sample-approved`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **资源绑定** `proposalId` 来自 `capture_20_0`
- **请求示例** `outline_version` = `"v2"` · `sample_chapter_count` = `3`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-12T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-approved"` · `$["outline_version"]` = `"v2"` · `$["sample_chapter_count"]` = `3` · `$["started_at"]` = `"2026-08-05T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-15dc0575d5bde9fbd8a8ab44289aa0e9de5f191aa4f762d8a117808fd2fba04c--900e4564fc67416e41c11d7ee28542332b20888b9517207f41287da89f35608b"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `author-proposal-channel#sample-approved`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **资源绑定** `proposalId` 来自 `journey-discontinued-refund_capture_20_0`
- **请求示例** `outline_version` = `"v2"` · `sample_chapter_count` = `3`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-12T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-approved"` · `$["outline_version"]` = `"v2"` · `$["sample_chapter_count"]` = `3` · `$["started_at"]` = `"2026-08-05T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-2ef15882418b941e2229acd99df06af793f6bbe9b354cb058eb9d0799b8e6781"></a>

### 选题提案作者根据策划编辑建议打磨大纲并补充试写，提交第2版《试写大纲与样稿》，累计试写样稿达到3篇。这一版通过评审，结果记入《专栏立项评审凭证》。

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **关联任务** [服务端](tasks.md#implementation-task-87b605cc6d25fa45cae4d5c66ef13a439bb972c29151dedebd088f5ed5e8d94b) · [前端对接](tasks.md#implementation-task-2153fe17ee301b1bc8ff4ba7aa3a6c2fc59b3fca3e6ac731ff0d7931354c80e7) · [HTTP 验收](tasks.md#implementation-task-117ac6610999fe12f6696bf90bdb73df2b74dd6b59fbc0de652815c39efd0a39)
- **输入责任** `outline_version` · `user` · `string` · 必填
- **输入责任** `sample_chapter_count` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.id` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.started_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.expired_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.outline_version` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.sample_chapter_count`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-2ef15882418b941e2229acd99df06af793f6bbe9b354cb058eb9d0799b8e6781--e86c5e3f410ec5357fc5a1b111ad1be03c6647999d619f7813e95adae022b036"></a>

#### `author-breach-penalty` / `author-proposal-channel#sample-approved`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **资源绑定** `proposalId` 来自 `capture_4_0`
- **请求示例** `outline_version` = `"v2"` · `sample_chapter_count` = `3`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-12T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-approved"` · `$["outline_version"]` = `"v2"` · `$["sample_chapter_count"]` = `3` · `$["started_at"]` = `"2026-08-05T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-2ef15882418b941e2229acd99df06af793f6bbe9b354cb058eb9d0799b8e6781--8083761e857e8071829515c8715a1c9fc5020510ea36cb1fb8150956765a3ce7"></a>

#### `author-contract-onboarding` / `author-proposal-channel#sample-approved`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **资源绑定** `proposalId` 来自 `capture_4_0`
- **请求示例** `outline_version` = `"v2"` · `sample_chapter_count` = `3`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-12T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-approved"` · `$["outline_version"]` = `"v2"` · `$["sample_chapter_count"]` = `3` · `$["started_at"]` = `"2026-08-05T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-2ef15882418b941e2229acd99df06af793f6bbe9b354cb058eb9d0799b8e6781--0b6cec6816c985c5c0ca7b4ac1f5d3b2191b31f8d2f0f9c5ce38e1da430d0b0c"></a>

#### `read.context-author-creation-24691ca224a3` / `author-proposal-channel#sample-approved`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **资源绑定** `proposalId` 来自 `author-contract-onboarding_capture_4_0`
- **请求示例** `outline_version` = `"v2"` · `sample_chapter_count` = `3`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-12T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-approved"` · `$["outline_version"]` = `"v2"` · `$["sample_chapter_count"]` = `3` · `$["started_at"]` = `"2026-08-05T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-2ef15882418b941e2229acd99df06af793f6bbe9b354cb058eb9d0799b8e6781--702d55a0c28a4b01f1924e8598c7728095b39ffb5e2626f662092ff3f4a823ed"></a>

#### `read.context-author-creation-e9e119e0688f` / `author-proposal-channel#sample-approved`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **资源绑定** `proposalId` 来自 `author-breach-penalty_capture_4_0`
- **请求示例** `outline_version` = `"v2"` · `sample_chapter_count` = `3`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-12T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-approved"` · `$["outline_version"]` = `"v2"` · `$["sample_chapter_count"]` = `3` · `$["started_at"]` = `"2026-08-05T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-2ef15882418b941e2229acd99df06af793f6bbe9b354cb058eb9d0799b8e6781--8e620c8af22dcbb24bef108441c9d319d6bf5461c3f00992d2123ba4e2505006"></a>

#### `read.context-column-proposal-24691ca224a3` / `author-proposal-channel#sample-approved`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **资源绑定** `proposalId` 来自 `author-contract-onboarding_capture_4_0`
- **请求示例** `outline_version` = `"v2"` · `sample_chapter_count` = `3`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-12T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-approved"` · `$["outline_version"]` = `"v2"` · `$["sample_chapter_count"]` = `3` · `$["started_at"]` = `"2026-08-05T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-3d0edc538af0d89b77b9f602b6838a1bc648348c5e8ccd211e3c0ce97e37401d"></a>

### 选题提案作者根据策划编辑建议打磨大纲并补充试写，提交第2版《试写大纲与样稿》，累计试写样稿达到3篇。这一版通过评审，结果记入《专栏立项评审凭证》。

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **关联任务** [服务端](tasks.md#implementation-task-87b605cc6d25fa45cae4d5c66ef13a439bb972c29151dedebd088f5ed5e8d94b) · [前端对接](tasks.md#implementation-task-2153fe17ee301b1bc8ff4ba7aa3a6c2fc59b3fca3e6ac731ff0d7931354c80e7) · [HTTP 验收](tasks.md#implementation-task-117ac6610999fe12f6696bf90bdb73df2b74dd6b59fbc0de652815c39efd0a39)
- **输入责任** `outline_version` · `user` · `string` · 必填
- **输入责任** `sample_chapter_count` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.id` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.started_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.expired_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.outline_version` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.sample_chapter_count`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-3d0edc538af0d89b77b9f602b6838a1bc648348c5e8ccd211e3c0ce97e37401d--af8d674e5b59182892b07d43daed6ee7597ca542696751d968177e7fd4d82932"></a>

#### `author-proposal-channel#sample-approved`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **资源绑定** `proposalId` 来自 `capture_4_0`
- **请求示例** `outline_version` = `"v2"` · `sample_chapter_count` = `3`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-12T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-approved"` · `$["outline_version"]` = `"v2"` · `$["sample_chapter_count"]` = `3` · `$["started_at"]` = `"2026-08-05T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-3d0edc538af0d89b77b9f602b6838a1bc648348c5e8ccd211e3c0ce97e37401d--3346f840f9282e8804054996e25d99debe0eb452402df7220533a850b09a01f6"></a>

#### `read.context-column-proposal-b6a2538a47b4` / `author-proposal-channel#sample-approved`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **资源绑定** `proposalId` 来自 `author-proposal-channel_capture_4_0`
- **请求示例** `outline_version` = `"v2"` · `sample_chapter_count` = `3`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-12T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-approved"` · `$["outline_version"]` = `"v2"` · `$["sample_chapter_count"]` = `3` · `$["started_at"]` = `"2026-08-05T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-3d0edc538af0d89b77b9f602b6838a1bc648348c5e8ccd211e3c0ce97e37401d--dff05bc4de01501aa51b68e0551b993399d1a4b4b439c844541686fb9ce28141"></a>

#### `read.context-publishing-b6a2538a47b4` / `author-proposal-channel#sample-approved`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **资源绑定** `proposalId` 来自 `author-proposal-channel_capture_4_0`
- **请求示例** `outline_version` = `"v2"` · `sample_chapter_count` = `3`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-12T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-approved"` · `$["outline_version"]` = `"v2"` · `$["sample_chapter_count"]` = `3` · `$["started_at"]` = `"2026-08-05T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-5abecae27c20c2896851c45d39213ca872f1a512633d32284fae341ffae75f39"></a>

### 选题提案作者围绕选题意向提交第1版《试写大纲与样稿》，此时累计试写样稿为1篇。

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-proposal-channel#topic-proposal`
- **关联任务** [服务端](tasks.md#implementation-task-87b605cc6d25fa45cae4d5c66ef13a439bb972c29151dedebd088f5ed5e8d94b) · [前端对接](tasks.md#implementation-task-2153fe17ee301b1bc8ff4ba7aa3a6c2fc59b3fca3e6ac731ff0d7931354c80e7) · [HTTP 验收](tasks.md#implementation-task-117ac6610999fe12f6696bf90bdb73df2b74dd6b59fbc0de652815c39efd0a39)
- **输入责任** `outline_version` · `user` · `string` · 必填
- **输入责任** `sample_chapter_count` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.id` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.started_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.expired_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.outline_version` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.sample_chapter_count`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/outline_version` · 停止当前操作

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-5abecae27c20c2896851c45d39213ca872f1a512633d32284fae341ffae75f39--c5410bf0ae0ddd533d01e217bf7c5cbb1785b2799ba18fb06a5bab1d96453891"></a>

#### `author-proposal-channel#sample-draft`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `capture_4_0`
- **请求示例** `outline_version` = `"v1"` · `sample_chapter_count` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-draft"` · `$["outline_version"]` = `"v1"` · `$["sample_chapter_count"]` = `1` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/outline_version`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-5abecae27c20c2896851c45d39213ca872f1a512633d32284fae341ffae75f39--d244e30dbf5740a79006057df954dff69e8200cecbb39b5a398359022978e020"></a>

#### `read.context-column-proposal-b6a2538a47b4` / `author-proposal-channel#sample-draft`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `author-proposal-channel_capture_4_0`
- **请求示例** `outline_version` = `"v1"` · `sample_chapter_count` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-draft"` · `$["outline_version"]` = `"v1"` · `$["sample_chapter_count"]` = `1` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-5abecae27c20c2896851c45d39213ca872f1a512633d32284fae341ffae75f39--1ccc9c867d8cd2435dbbac47e8274dcaab096f13b4a48d2bb7fea53a7201da5d"></a>

#### `read.context-publishing-b6a2538a47b4` / `author-proposal-channel#sample-draft`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `author-proposal-channel_capture_4_0`
- **请求示例** `outline_version` = `"v1"` · `sample_chapter_count` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-draft"` · `$["outline_version"]` = `"v1"` · `$["sample_chapter_count"]` = `1` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-5e9c8209cbb431bcf76b757946d8750bc931b4819650da8c64e4a8844638aef7"></a>

### 选题提案作者围绕选题意向提交第1版《试写大纲与样稿》，此时累计试写样稿为1篇。

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-proposal-channel#topic-proposal`
- **关联任务** [服务端](tasks.md#implementation-task-87b605cc6d25fa45cae4d5c66ef13a439bb972c29151dedebd088f5ed5e8d94b) · [前端对接](tasks.md#implementation-task-2153fe17ee301b1bc8ff4ba7aa3a6c2fc59b3fca3e6ac731ff0d7931354c80e7) · [HTTP 验收](tasks.md#implementation-task-117ac6610999fe12f6696bf90bdb73df2b74dd6b59fbc0de652815c39efd0a39)
- **输入责任** `outline_version` · `user` · `string` · 必填
- **输入责任** `sample_chapter_count` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.id` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.started_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.expired_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.outline_version` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.sample_chapter_count`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-5e9c8209cbb431bcf76b757946d8750bc931b4819650da8c64e4a8844638aef7--af7909c227b3c08ebd118d7c08965d6d52b050cbdd63bfb6ed357f7c3e35da2b"></a>

#### `journey-monthly-royalty` / `author-proposal-channel#sample-draft`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `capture_4_0`
- **请求示例** `outline_version` = `"v1"` · `sample_chapter_count` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-draft"` · `$["outline_version"]` = `"v1"` · `$["sample_chapter_count"]` = `1` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-5e9c8209cbb431bcf76b757946d8750bc931b4819650da8c64e4a8844638aef7--47b297a5d78077320d3288e024d417633725404ece58e17d4a4998975fed93d1"></a>

#### `read.context-author-creation-0ad5b1432534` / `author-proposal-channel#sample-draft`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `journey-monthly-royalty_capture_4_0`
- **请求示例** `outline_version` = `"v1"` · `sample_chapter_count` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-draft"` · `$["outline_version"]` = `"v1"` · `$["sample_chapter_count"]` = `1` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-723c8526d0e9bc676c33665b537419a5474679f6e32f10b2833865448c99d3e5"></a>

### 选题提案作者根据策划编辑建议打磨大纲并补充试写，提交第2版《试写大纲与样稿》，累计试写样稿达到3篇。这一版通过评审，结果记入《专栏立项评审凭证》。

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **关联任务** [服务端](tasks.md#implementation-task-87b605cc6d25fa45cae4d5c66ef13a439bb972c29151dedebd088f5ed5e8d94b) · [前端对接](tasks.md#implementation-task-2153fe17ee301b1bc8ff4ba7aa3a6c2fc59b3fca3e6ac731ff0d7931354c80e7) · [HTTP 验收](tasks.md#implementation-task-117ac6610999fe12f6696bf90bdb73df2b74dd6b59fbc0de652815c39efd0a39)
- **输入责任** `outline_version` · `user` · `string` · 必填
- **输入责任** `sample_chapter_count` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.id` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.started_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.expired_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.outline_version` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.sample_chapter_count`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-723c8526d0e9bc676c33665b537419a5474679f6e32f10b2833865448c99d3e5--b1d4a8df6b48e3ac7b24e4e8bc38e5ba4ef37044aad5c5d5c1db1687feec5183"></a>

#### `journey-monthly-royalty` / `author-proposal-channel#sample-approved`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **资源绑定** `proposalId` 来自 `capture_4_0`
- **请求示例** `outline_version` = `"v2"` · `sample_chapter_count` = `3`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-12T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-approved"` · `$["outline_version"]` = `"v2"` · `$["sample_chapter_count"]` = `3` · `$["started_at"]` = `"2026-08-05T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-723c8526d0e9bc676c33665b537419a5474679f6e32f10b2833865448c99d3e5--0dc0a6bcbc75dcd17857d70a3cc8afa07012ad9aa5a0f29b9ee0ebf93d542c8f"></a>

#### `read.context-author-creation-0ad5b1432534` / `author-proposal-channel#sample-approved`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal` · `author-proposal-channel#sample-draft`
- **资源绑定** `proposalId` 来自 `journey-monthly-royalty_capture_4_0`
- **请求示例** `outline_version` = `"v2"` · `sample_chapter_count` = `3`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-12T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-approved"` · `$["outline_version"]` = `"v2"` · `$["sample_chapter_count"]` = `3` · `$["started_at"]` = `"2026-08-05T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-777131999f9ab65e2d157479c8abf25a11334135fd94c0e3fe74144e14762fce"></a>

### 选题提案作者围绕选题意向提交第1版《试写大纲与样稿》，此时累计试写样稿为1篇。

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-proposal-channel#topic-proposal`
- **关联任务** [服务端](tasks.md#implementation-task-87b605cc6d25fa45cae4d5c66ef13a439bb972c29151dedebd088f5ed5e8d94b) · [前端对接](tasks.md#implementation-task-2153fe17ee301b1bc8ff4ba7aa3a6c2fc59b3fca3e6ac731ff0d7931354c80e7) · [HTTP 验收](tasks.md#implementation-task-117ac6610999fe12f6696bf90bdb73df2b74dd6b59fbc0de652815c39efd0a39)
- **输入责任** `outline_version` · `user` · `string` · 必填
- **输入责任** `sample_chapter_count` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.id` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.started_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.expired_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.outline_version` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.sample_chapter_count`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-777131999f9ab65e2d157479c8abf25a11334135fd94c0e3fe74144e14762fce--2771f7ddfcf526b9158a5d449e7c5a923eecafd981a80cf185eff43558557a1e"></a>

#### `author-breach-penalty` / `author-proposal-channel#sample-draft`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `capture_4_0`
- **请求示例** `outline_version` = `"v1"` · `sample_chapter_count` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-draft"` · `$["outline_version"]` = `"v1"` · `$["sample_chapter_count"]` = `1` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-777131999f9ab65e2d157479c8abf25a11334135fd94c0e3fe74144e14762fce--1779bff3e0effcb4cb0114af75c93a158df28b62459127e83699eee58650a29d"></a>

#### `author-contract-onboarding` / `author-proposal-channel#sample-draft`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `capture_4_0`
- **请求示例** `outline_version` = `"v1"` · `sample_chapter_count` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-draft"` · `$["outline_version"]` = `"v1"` · `$["sample_chapter_count"]` = `1` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-777131999f9ab65e2d157479c8abf25a11334135fd94c0e3fe74144e14762fce--21c0b132d0aaa1f3505d0e80fa056218bb922f4ba22220fd8c70a1b079cd0250"></a>

#### `read.context-author-creation-24691ca224a3` / `author-proposal-channel#sample-draft`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `author-contract-onboarding_capture_4_0`
- **请求示例** `outline_version` = `"v1"` · `sample_chapter_count` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-draft"` · `$["outline_version"]` = `"v1"` · `$["sample_chapter_count"]` = `1` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-777131999f9ab65e2d157479c8abf25a11334135fd94c0e3fe74144e14762fce--fb51c8ae5d3e15857cf3b070b2b651298da01973001c180e1e3595489e45234d"></a>

#### `read.context-author-creation-e9e119e0688f` / `author-proposal-channel#sample-draft`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `author-breach-penalty_capture_4_0`
- **请求示例** `outline_version` = `"v1"` · `sample_chapter_count` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-draft"` · `$["outline_version"]` = `"v1"` · `$["sample_chapter_count"]` = `1` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-777131999f9ab65e2d157479c8abf25a11334135fd94c0e3fe74144e14762fce--e02b2e5995d69cbe6c2926a49322aa397fdbd4535aa08ce05afc9ed1d17442de"></a>

#### `read.context-column-proposal-24691ca224a3` / `author-proposal-channel#sample-draft`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `author-contract-onboarding_capture_4_0`
- **请求示例** `outline_version` = `"v1"` · `sample_chapter_count` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-draft"` · `$["outline_version"]` = `"v1"` · `$["sample_chapter_count"]` = `1` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-ee31fb2418aa760e2f5526bd49be2b591e4126d3c2315a0f15eada1d73c5f0fb"></a>

### 选题提案作者围绕选题意向提交第1版《试写大纲与样稿》，此时累计试写样稿为1篇。

- **角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **业务前置** `author-proposal-channel#topic-proposal`
- **关联任务** [服务端](tasks.md#implementation-task-87b605cc6d25fa45cae4d5c66ef13a439bb972c29151dedebd088f5ed5e8d94b) · [前端对接](tasks.md#implementation-task-2153fe17ee301b1bc8ff4ba7aa3a6c2fc59b3fca3e6ac731ff0d7931354c80e7) · [HTTP 验收](tasks.md#implementation-task-117ac6610999fe12f6696bf90bdb73df2b74dd6b59fbc0de652815c39efd0a39)
- **输入责任** `outline_version` · `user` · `string` · 必填
- **输入责任** `sample_chapter_count` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.id` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.started_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.expired_at` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.outline_version` · `8bbf686c-30b4-5af4-af87-0ca1e7aa8c1a.sample_chapter_count`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-ee31fb2418aa760e2f5526bd49be2b591e4126d3c2315a0f15eada1d73c5f0fb--a7b853240f29f53b8ac799a260bb05f540a0c944fe95136ce1bf968266c76428"></a>

#### `journey-discontinued-refund` / `author-proposal-channel#sample-draft`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `capture_20_0`
- **请求示例** `outline_version` = `"v1"` · `sample_chapter_count` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-draft"` · `$["outline_version"]` = `"v1"` · `$["sample_chapter_count"]` = `1` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-propose-8bbf686c-30b4-5af4-a-cfca33beff905f766b862c134115ba08e365c96b26a4ce932962ef2dd450490a--interaction-ee31fb2418aa760e2f5526bd49be2b591e4126d3c2315a0f15eada1d73c5f0fb--627e8656b1338404282217a09fc59d8b385c77b18c2b25168f751ae3548ad039"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `author-proposal-channel#sample-draft`

- **执行角色** `db6fc3af-2923-59dd-8d9a-4f2f62b0586e`
- **入口操作** `proposeProposalSampleManuscript` · `POST /topic-proposals/{proposalId}/sample-manuscripts`
- **入口资格** 从 `author-proposal-channel#topic-proposal` 提供的当前关系 `ev:propose-sample-manuscript` 进入
- **场景前置** `author-proposal-channel#topic-proposal`
- **资源绑定** `proposalId` 来自 `journey-discontinued-refund_capture_20_0`
- **请求示例** `outline_version` = `"v1"` · `sample_chapter_count` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:rfp`
- **响应中不可用的关系** `ev:sign-author-creation`
- **详情读取** `GET /sample-manuscripts/{sampleManuscriptId}`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-sample-draft"` · `$["outline_version"]` = `"v1"` · `$["sample_chapter_count"]` = `1` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-replace-1cf8db91-ce91-5b3e-9-d83bdc0c8b05c30e624b4b57544e07f8dcac9259cf3ad8c89bcba5cffddefcb8"></a>

## [替换章节](slices/cap-write-route-replace-1cf8db91-ce91-5b3e-9-d83bdc0c8b05c30e624b4b57544e07f8dcac9259cf3ad8c89bcba5cffddefcb8.json)

<a id="cap-write-route-replace-1cf8db91-ce91-5b3e-9-d83bdc0c8b05c30e624b4b57544e07f8dcac9259cf3ad8c89bcba5cffddefcb8--interaction-ee1ce1ff52fe9b80690a6aafbf90f153a5d0fa6223717c278adb9625be2886a5"></a>

### 替换章节

- **角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **业务前置** `column-lifecycle#chapter` · `column-lifecycle#update-chapter` · `column-lifecycle#replace-chapter-discover`
- **关联任务** [服务端](tasks.md#implementation-task-bf251f2f6ccf3e2f66d46a6f0506c78bf46a205e40eb16f682a64a58f33860ce) · [前端对接](tasks.md#implementation-task-45e0afac808f782132938e270c0246524a11739d162092d8bc7688e725661817) · [HTTP 验收](tasks.md#implementation-task-7026484d2f8d01dd3721390b0b6d01efe8e5c8df5d5518a7040aed333602ba75)
- **输入责任** `title` · `user` · `string` · 必填
- **输入责任** `summary` · `user` · `string` · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `chapter_code` · `service` · `string` · 禁填 · service-value
- **成功结果** `1cf8db91-ce91-5b3e-9972-f491fb8b9e31` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.id` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.title` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.chapter_code` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.summary`
- **失败与恢复** domain.before\_write · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-replace-1cf8db91-ce91-5b3e-9-d83bdc0c8b05c30e624b4b57544e07f8dcac9259cf3ad8c89bcba5cffddefcb8--interaction-ee1ce1ff52fe9b80690a6aafbf90f153a5d0fa6223717c278adb9625be2886a5--e1f7f8c0cd673604299850864e291e352e615fbcfc2333c3852f469764ec88f6"></a>

#### `column-lifecycle#replace-chapter`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `replaceThingChapter` · `PUT /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **入口资格** 从 `column-lifecycle#replace-chapter-discover` 提供的当前关系 `ev:replace-chapter` 进入
- **场景前置** `column-lifecycle#chapter` · `column-lifecycle#update-chapter` · `column-lifecycle#replace-chapter-discover`
- **资源绑定** `chapterId` 来自 `domain_column-lifecycle#chapter` · `columnId` 来自 `domain_column-lifecycle#draft` · `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#replace-chapter-discover` 的当前版本
- **请求示例** `title` = `"第 1 讲：业务建模起点"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **可读取的响应事实** `$["chapter_code"]` = `"SD-01"` · `$["id"]` = `"thing.chapter-3"` · `$["title"]` = `"第 1 讲：业务建模起点"`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 409` `guard.rejected` · `HTTP 422` `input.forbiddenField` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-replace-1cf8db91-ce91-5b3e-9-d83bdc0c8b05c30e624b4b57544e07f8dcac9259cf3ad8c89bcba5cffddefcb8--interaction-ee1ce1ff52fe9b80690a6aafbf90f153a5d0fa6223717c278adb9625be2886a5--e4e0eb4503aa78b35d5469fc8978deb2f63633763d73b1ace5af814bddfae024"></a>

#### `journey-subscribe-third-party` / `column-lifecycle#replace-chapter`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `replaceThingChapter` · `PUT /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **入口资格** 从 `column-lifecycle#replace-chapter-discover` 提供的当前关系 `ev:replace-chapter` 进入
- **场景前置** `column-lifecycle#chapter` · `column-lifecycle#update-chapter` · `column-lifecycle#replace-chapter-discover`
- **资源绑定** `chapterId` 来自 `domain_column-lifecycle#chapter` · `columnId` 来自 `domain_column-lifecycle#draft` · `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#replace-chapter-discover` 的当前版本
- **请求示例** `title` = `"第 1 讲：业务建模起点"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **可读取的响应事实** `$["chapter_code"]` = `"SD-01"` · `$["id"]` = `"chapter-sd-01"` · `$["title"]` = `"第 1 讲：业务建模起点"`

<a id="cap-write-route-replace-1cf8db91-ce91-5b3e-9-d83bdc0c8b05c30e624b4b57544e07f8dcac9259cf3ad8c89bcba5cffddefcb8--interaction-ee1ce1ff52fe9b80690a6aafbf90f153a5d0fa6223717c278adb9625be2886a5--c7367cbd39ce3b75935b5cd6cab118b26b4cf3cef789f1f77eb1d397c304b243"></a>

#### `read.context-third-party-payment-193227ea7f82` / `column-lifecycle#replace-chapter`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `replaceThingChapter` · `PUT /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **入口资格** 从 `column-lifecycle#replace-chapter-discover` 提供的当前关系 `ev:replace-chapter` 进入
- **场景前置** `column-lifecycle#chapter` · `column-lifecycle#update-chapter` · `column-lifecycle#replace-chapter-discover`
- **资源绑定** `chapterId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#chapter` · `columnId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#draft` · `publisherId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#replace-chapter-discover` 的当前版本
- **请求示例** `title` = `"第 1 讲：业务建模起点"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **可读取的响应事实** `$["chapter_code"]` = `"SD-01"` · `$["id"]` = `"chapter-sd-01"` · `$["title"]` = `"第 1 讲：业务建模起点"`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637"></a>

## [发起订阅款申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637.json)

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-19458af0729a9f1c6fee874001610db49c63e027bf978f11e4ac429937ebafee"></a>

### 内容提供方就该笔订阅发出39元的《订阅款申请》。

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `sub2#subscribe-1` · `sub2#bill-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-6d0afeae508ae75a8947d9623ad592e6d0d55510da091a40d46fc320d65637c3) · [前端对接](tasks.md#implementation-task-bfd34226f5c790eabc89bb51b273e5fbc50691f1129b8d487faddb8d50227802) · [HTTP 验收](tasks.md#implementation-task-ff1f85a6688b65c24972ac8c44ac37f6dc236ec0390c60b79b6841292bec3765)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `1066129f-0bbb-5624-90ce-244ad5841aa3` · `1066129f-0bbb-5624-90ce-244ad5841aa3.id` · `1066129f-0bbb-5624-90ce-244ad5841aa3.started_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.expired_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.amount_due_minor`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-19458af0729a9f1c6fee874001610db49c63e027bf978f11e4ac429937ebafee--bf810be4d2651d65ee15c4dedc88e8b09ef88ad3e31a6f0efb510bfe8aed8eea"></a>

#### `journey-monthly-royalty` / `sub2#bill-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `requestRequestSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment`
- **入口资格** 从 `sub2#bill-1#discover` 提供的当前关系 `ev:request-subscription-payment` 进入
- **场景前置** `sub2#subscribe-1` · `sub2#bill-1#discover`
- **资源绑定** `contractId` 来自 `capture_23_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-subscription-payment`
- **详情读取** `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`
- **可读取的响应事实** `$["amount_due_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-13T09:00:00Z"` · `$["id"]` = `"story-73-75-62-32-23-62-69-6c-6c-2d-31"` · `$["started_at"]` = `"2026-08-12T09:00:00Z"`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-19458af0729a9f1c6fee874001610db49c63e027bf978f11e4ac429937ebafee--e096daf3a393744d03d9b68269a6bbd8f626ba869c88e41c65ca9ff3c879c38d"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub2#bill-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `requestRequestSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment`
- **入口资格** 从 `sub2#bill-1#discover` 提供的当前关系 `ev:request-subscription-payment` 进入
- **场景前置** `sub2#subscribe-1` · `sub2#bill-1#discover`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_23_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-subscription-payment`
- **详情读取** `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`
- **可读取的响应事实** `$["amount_due_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-13T09:00:00Z"` · `$["id"]` = `"story-73-75-62-32-23-62-69-6c-6c-2d-31"` · `$["started_at"]` = `"2026-08-12T09:00:00Z"`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-51fc318331a1274e9a162d804798610cb4aba4ed080bff3a4779f006d9844348"></a>

### 内容提供方就该笔订阅发出39元的《订阅款申请》。

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#subscribe-1` · `subscribe-core#bill-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-6d0afeae508ae75a8947d9623ad592e6d0d55510da091a40d46fc320d65637c3) · [前端对接](tasks.md#implementation-task-bfd34226f5c790eabc89bb51b273e5fbc50691f1129b8d487faddb8d50227802) · [HTTP 验收](tasks.md#implementation-task-ff1f85a6688b65c24972ac8c44ac37f6dc236ec0390c60b79b6841292bec3765)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `1066129f-0bbb-5624-90ce-244ad5841aa3` · `1066129f-0bbb-5624-90ce-244ad5841aa3.id` · `1066129f-0bbb-5624-90ce-244ad5841aa3.started_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.expired_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.amount_due_minor`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-51fc318331a1274e9a162d804798610cb4aba4ed080bff3a4779f006d9844348--b55d376c06f3916effa12662509ec6e8c9e664791d0d488102c8f1c0db1c88da"></a>

#### `journey-subscribe-third-party` / `subscribe-core#bill-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `requestRequestSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment`
- **入口资格** 从 `subscribe-core#bill-1#discover` 提供的当前关系 `ev:request-subscription-payment` 进入
- **场景前置** `subscribe-core#subscribe-1` · `subscribe-core#bill-1#discover`
- **资源绑定** `contractId` 来自 `capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-subscription-payment`
- **详情读取** `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`
- **可读取的响应事实** `$["amount_due_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["started_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-51fc318331a1274e9a162d804798610cb4aba4ed080bff3a4779f006d9844348--c062889b38ffebed6fded7071d807e767f9c27a976940068572e18041d440216"></a>

#### `read.context-third-party-payment-193227ea7f82` / `subscribe-core#bill-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `requestRequestSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment`
- **入口资格** 从 `subscribe-core#bill-1#discover` 提供的当前关系 `ev:request-subscription-payment` 进入
- **场景前置** `subscribe-core#subscribe-1` · `subscribe-core#bill-1#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-subscription-payment`
- **详情读取** `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`
- **可读取的响应事实** `$["amount_due_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["started_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-8aa6f4939d369c524476beb3c76a6496f3dc15f36d6aecca3121df0b0576fcf1"></a>

### 内容提供方就该笔订阅发出39元的《订阅款申请》。

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `sub1#subscribe-1` · `sub1#bill-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-6d0afeae508ae75a8947d9623ad592e6d0d55510da091a40d46fc320d65637c3) · [前端对接](tasks.md#implementation-task-bfd34226f5c790eabc89bb51b273e5fbc50691f1129b8d487faddb8d50227802) · [HTTP 验收](tasks.md#implementation-task-ff1f85a6688b65c24972ac8c44ac37f6dc236ec0390c60b79b6841292bec3765)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `1066129f-0bbb-5624-90ce-244ad5841aa3` · `1066129f-0bbb-5624-90ce-244ad5841aa3.id` · `1066129f-0bbb-5624-90ce-244ad5841aa3.started_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.expired_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.amount_due_minor`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-8aa6f4939d369c524476beb3c76a6496f3dc15f36d6aecca3121df0b0576fcf1--dc3313329c947a2fe034088de48155aed17b57af839b5d860a277673aa8257f7"></a>

#### `journey-monthly-royalty` / `sub1#bill-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `requestRequestSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment`
- **入口资格** 从 `sub1#bill-1#discover` 提供的当前关系 `ev:request-subscription-payment` 进入
- **场景前置** `sub1#subscribe-1` · `sub1#bill-1#discover`
- **资源绑定** `contractId` 来自 `capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-subscription-payment`
- **详情读取** `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`
- **可读取的响应事实** `$["amount_due_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:00:00Z"` · `$["id"]` = `"story-73-75-62-31-23-62-69-6c-6c-2d-31"` · `$["started_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-8aa6f4939d369c524476beb3c76a6496f3dc15f36d6aecca3121df0b0576fcf1--78e62f55ab25c179a06336c2e451b5a6544cbfb2da8e84dea128035e36f76b36"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub1#bill-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `requestRequestSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment`
- **入口资格** 从 `sub1#bill-1#discover` 提供的当前关系 `ev:request-subscription-payment` 进入
- **场景前置** `sub1#subscribe-1` · `sub1#bill-1#discover`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-subscription-payment`
- **详情读取** `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`
- **可读取的响应事实** `$["amount_due_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:00:00Z"` · `$["id"]` = `"story-73-75-62-31-23-62-69-6c-6c-2d-31"` · `$["started_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-c0c4f5311dc37513995cc46897493347c61d4a757ee742c4fcb52c00a95be737"></a>

### 内容提供方就该笔订阅发出39元的《订阅款申请》。

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#subscribe-1` · `subscribe-core#bill-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-6d0afeae508ae75a8947d9623ad592e6d0d55510da091a40d46fc320d65637c3) · [前端对接](tasks.md#implementation-task-bfd34226f5c790eabc89bb51b273e5fbc50691f1129b8d487faddb8d50227802) · [HTTP 验收](tasks.md#implementation-task-ff1f85a6688b65c24972ac8c44ac37f6dc236ec0390c60b79b6841292bec3765)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `1066129f-0bbb-5624-90ce-244ad5841aa3` · `1066129f-0bbb-5624-90ce-244ad5841aa3.id` · `1066129f-0bbb-5624-90ce-244ad5841aa3.started_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.expired_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.amount_due_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-c0c4f5311dc37513995cc46897493347c61d4a757ee742c4fcb52c00a95be737--fb2f23e9c170de5f99f04895a493f33a705ee46e55ce7dc5f87c2fa75769d90c"></a>

#### `journey-subscribe-prepaid` / `subscribe-core#bill-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `requestRequestSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment`
- **入口资格** 从 `subscribe-core#bill-1#discover` 提供的当前关系 `ev:request-subscription-payment` 进入
- **场景前置** `subscribe-core#subscribe-1` · `subscribe-core#bill-1#discover`
- **资源绑定** `contractId` 来自 `capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-subscription-payment`
- **详情读取** `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`
- **可读取的响应事实** `$["amount_due_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["started_at"]` = `"2026-08-10T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-c0c4f5311dc37513995cc46897493347c61d4a757ee742c4fcb52c00a95be737--b79c3b0a42a16420a9af54b4846257ead643c531ecd80cacb7229dbed1170f25"></a>

#### `read.context-content-subscription-7a9541634335` / `subscribe-core#bill-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `requestRequestSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment`
- **入口资格** 从 `subscribe-core#bill-1#discover` 提供的当前关系 `ev:request-subscription-payment` 进入
- **场景前置** `subscribe-core#subscribe-1` · `subscribe-core#bill-1#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-subscription-payment`
- **详情读取** `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`
- **可读取的响应事实** `$["amount_due_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["started_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-c0c4f5311dc37513995cc46897493347c61d4a757ee742c4fcb52c00a95be737--977aa49c739f9578f7034f0bceaa0e2b37cc3b001fd62716ed6cc39824883f77"></a>

#### `read.context-prepaid-account-7a9541634335` / `subscribe-core#bill-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `requestRequestSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment`
- **入口资格** 从 `subscribe-core#bill-1#discover` 提供的当前关系 `ev:request-subscription-payment` 进入
- **场景前置** `subscribe-core#subscribe-1` · `subscribe-core#bill-1#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-subscription-payment`
- **详情读取** `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`
- **可读取的响应事实** `$["amount_due_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["started_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-cf762d9b055e161f0185dd0e0b36d6b6c6cfe3a7105155e6aee75ae44ea9c7ac"></a>

### 内容提供方就该笔订阅发出39元的《订阅款申请》。

- **角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **业务前置** `subscribe-core#subscribe-1` · `subscribe-core#bill-1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-6d0afeae508ae75a8947d9623ad592e6d0d55510da091a40d46fc320d65637c3) · [前端对接](tasks.md#implementation-task-bfd34226f5c790eabc89bb51b273e5fbc50691f1129b8d487faddb8d50227802) · [HTTP 验收](tasks.md#implementation-task-ff1f85a6688b65c24972ac8c44ac37f6dc236ec0390c60b79b6841292bec3765)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `1066129f-0bbb-5624-90ce-244ad5841aa3` · `1066129f-0bbb-5624-90ce-244ad5841aa3.id` · `1066129f-0bbb-5624-90ce-244ad5841aa3.started_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.expired_at` · `1066129f-0bbb-5624-90ce-244ad5841aa3.amount_due_minor`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-cf762d9b055e161f0185dd0e0b36d6b6c6cfe3a7105155e6aee75ae44ea9c7ac--643288e32b19c1188ad420de23d69bfda11e2183b58e8fde22bb114832e08607"></a>

#### `journey-discontinued-refund` / `subscribe-core#bill-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `requestRequestSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment`
- **入口资格** 从 `subscribe-core#bill-1#discover` 提供的当前关系 `ev:request-subscription-payment` 进入
- **场景前置** `subscribe-core#subscribe-1` · `subscribe-core#bill-1#discover`
- **资源绑定** `contractId` 来自 `capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-subscription-payment`
- **详情读取** `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`
- **可读取的响应事实** `$["amount_due_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["started_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-route-request-1066129f-0bbb-5624-9-195397b8914f5f07e3ab92afeda5e5dc2323b6dff265bee5151c9b7cff1ec637--interaction-cf762d9b055e161f0185dd0e0b36d6b6c6cfe3a7105155e6aee75ae44ea9c7ac--71bc9aa9899b80a396772d90fa280052ca34228d17ea8719f55ea9e731afbb88"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `subscribe-core#bill-1`

- **执行角色** `cdd95679-8fc6-56d8-a987-5fd35581e69c`
- **入口操作** `requestRequestSubscriptionPayment` · `POST /subscriptions/{contractId}/subscription-payment`
- **入口资格** 从 `subscribe-core#bill-1#discover` 提供的当前关系 `ev:request-subscription-payment` 进入
- **场景前置** `subscribe-core#subscribe-1` · `subscribe-core#bill-1#discover`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-subscription-payment`
- **详情读取** `GET /subscription-payment-requests/{subscriptionPaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.payment-completed` · `open` → `breached` · `on_deadline` · `rule.payment-expired`
- **可读取的响应事实** `$["amount_due_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["started_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1"></a>

## [发起预付费扣款申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1.json)

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-65badfb94d6ca89192f52e8be337587c93820619ec79de6f5ad3465a6919b6b9"></a>

### 预付账户持有人提交一笔39元的《预付费扣款申请》。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `sub2/@payment-proof-slot/fund-prepaid-account#open-account` · `sub2/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `sub2#bill-1`
- **关联任务** [服务端](tasks.md#implementation-task-8613515a08ae104a18ddc7b4c29b684d450b695f8e940fa4209a754281a404bb) · [前端对接](tasks.md#implementation-task-a45d914f74148c9de6eb341964dfbcf4b6d4797a86b46338c88bdb05da6a91e5) · [HTTP 验收](tasks.md#implementation-task-39926152a93c00cf15b4c4c2f8d94857e73146210f4f2db93b168662b9353062)
- **输入责任** `bill_id` · `user` · `id` · 必填
- **输入责任** `deduct_minor` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.started_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.expired_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.bill_id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.deduct_minor`

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-65badfb94d6ca89192f52e8be337587c93820619ec79de6f5ad3465a6919b6b9--4e96399927ff2214b6a48b800aa536f9dae52f1f2f27b6107642b989292190e2"></a>

#### `journey-monthly-royalty` / `sub2/@payment-proof-slot/prepaid-deduct#deduct-1`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `requestRequestPrepaidDeduction` · `POST /prepaid-accounts/{contractId}/prepaid-deductions`
- **入口资格** 从 `sub2/@payment-proof-slot/fund-prepaid-account#open-account` 提供的当前关系 `ev:request-prepaid-deduction` 进入
- **场景前置** `sub2/@payment-proof-slot/fund-prepaid-account#open-account` · `sub2/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `sub2#bill-1`
- **资源绑定** `contractId` 来自 `capture_26_0`
- **请求示例** `bill_id` = `"story-73-75-62-32-23-62-69-6c-6c-2d-31"` · `deduct_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-deduction`
- **详情读取** `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`
- **可读取的响应事实** `$["bill_id"]` = `"story-73-75-62-32-23-62-69-6c-6c-2d-31"` · `$["deduct_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-13T09:30:00Z"` · `$["id"]` = `"story-73-75-62-32-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-2d-31"` · `$["started_at"]` = `"2026-08-12T09:30:00Z"`

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-65badfb94d6ca89192f52e8be337587c93820619ec79de6f5ad3465a6919b6b9--c393a14a811fdb6fa42c6d1ee152c8ebb066421e8a7bb79adc126b4322de0230"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub2/@payment-proof-slot/prepaid-deduct#deduct-1`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `requestRequestPrepaidDeduction` · `POST /prepaid-accounts/{contractId}/prepaid-deductions`
- **入口资格** 从 `sub2/@payment-proof-slot/fund-prepaid-account#open-account` 提供的当前关系 `ev:request-prepaid-deduction` 进入
- **场景前置** `sub2/@payment-proof-slot/fund-prepaid-account#open-account` · `sub2/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `sub2#bill-1`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_26_0`
- **请求示例** `bill_id` = `"story-73-75-62-32-23-62-69-6c-6c-2d-31"` · `deduct_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-deduction`
- **详情读取** `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`
- **可读取的响应事实** `$["bill_id"]` = `"story-73-75-62-32-23-62-69-6c-6c-2d-31"` · `$["deduct_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-13T09:30:00Z"` · `$["id"]` = `"story-73-75-62-32-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-2d-31"` · `$["started_at"]` = `"2026-08-12T09:30:00Z"`

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-69198aeeffb5fad1a22f7043b8cd84d42ee3aa1911f8339ef01e38896f2fec67"></a>

### 预付账户持有人提交一笔39元的《预付费扣款申请》。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `subscribe-core#bill-1`
- **关联任务** [服务端](tasks.md#implementation-task-8613515a08ae104a18ddc7b4c29b684d450b695f8e940fa4209a754281a404bb) · [前端对接](tasks.md#implementation-task-a45d914f74148c9de6eb341964dfbcf4b6d4797a86b46338c88bdb05da6a91e5) · [HTTP 验收](tasks.md#implementation-task-39926152a93c00cf15b4c4c2f8d94857e73146210f4f2db93b168662b9353062)
- **输入责任** `bill_id` · `user` · `id` · 必填
- **输入责任** `deduct_minor` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.started_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.expired_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.bill_id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.deduct_minor`

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-69198aeeffb5fad1a22f7043b8cd84d42ee3aa1911f8339ef01e38896f2fec67--621d4aa85418b2c800dff23e2631f1c10fc2bdcb06fb9b8b7064473c5f836fde"></a>

#### `journey-discontinued-refund` / `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `requestRequestPrepaidDeduction` · `POST /prepaid-accounts/{contractId}/prepaid-deductions`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` 提供的当前关系 `ev:request-prepaid-deduction` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `subscribe-core#bill-1`
- **资源绑定** `contractId` 来自 `capture_7_0`
- **请求示例** `bill_id` = `"author-onboarding-and-royalty-bill-1"` · `deduct_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-deduction`
- **详情读取** `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`
- **可读取的响应事实** `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["deduct_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-2d-31"` · `$["started_at"]` = `"2026-08-10T09:30:00Z"`

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-69198aeeffb5fad1a22f7043b8cd84d42ee3aa1911f8339ef01e38896f2fec67--bd4819eaa3fca7bb32235421f884d16c4f34472e43de07bd0d0ee4cb22d44964"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `requestRequestPrepaidDeduction` · `POST /prepaid-accounts/{contractId}/prepaid-deductions`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` 提供的当前关系 `ev:request-prepaid-deduction` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `subscribe-core#bill-1`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_7_0`
- **请求示例** `bill_id` = `"author-onboarding-and-royalty-bill-1"` · `deduct_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-deduction`
- **详情读取** `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`
- **可读取的响应事实** `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["deduct_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-2d-31"` · `$["started_at"]` = `"2026-08-10T09:30:00Z"`

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-c04a9de7d56430248c4253890642d109345359dbcd28b066deac23b2afe2da44"></a>

### 预付账户持有人提交一笔39元的《预付费扣款申请》。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `sub1/@payment-proof-slot/fund-prepaid-account#open-account` · `sub1/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `sub1#bill-1`
- **关联任务** [服务端](tasks.md#implementation-task-8613515a08ae104a18ddc7b4c29b684d450b695f8e940fa4209a754281a404bb) · [前端对接](tasks.md#implementation-task-a45d914f74148c9de6eb341964dfbcf4b6d4797a86b46338c88bdb05da6a91e5) · [HTTP 验收](tasks.md#implementation-task-39926152a93c00cf15b4c4c2f8d94857e73146210f4f2db93b168662b9353062)
- **输入责任** `bill_id` · `user` · `id` · 必填
- **输入责任** `deduct_minor` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.started_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.expired_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.bill_id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.deduct_minor`

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-c04a9de7d56430248c4253890642d109345359dbcd28b066deac23b2afe2da44--7cb61952579e0fa420d4fe356b0fcc2cddc0abb3a4a9dafe092f8b3187480bb1"></a>

#### `journey-monthly-royalty` / `sub1/@payment-proof-slot/prepaid-deduct#deduct-1`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `requestRequestPrepaidDeduction` · `POST /prepaid-accounts/{contractId}/prepaid-deductions`
- **入口资格** 从 `sub1/@payment-proof-slot/fund-prepaid-account#open-account` 提供的当前关系 `ev:request-prepaid-deduction` 进入
- **场景前置** `sub1/@payment-proof-slot/fund-prepaid-account#open-account` · `sub1/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `sub1#bill-1`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **请求示例** `bill_id` = `"story-73-75-62-31-23-62-69-6c-6c-2d-31"` · `deduct_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-deduction`
- **详情读取** `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`
- **可读取的响应事实** `$["bill_id"]` = `"story-73-75-62-31-23-62-69-6c-6c-2d-31"` · `$["deduct_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:30:00Z"` · `$["id"]` = `"story-73-75-62-31-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-2d-31"` · `$["started_at"]` = `"2026-08-10T09:30:00Z"`

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-c04a9de7d56430248c4253890642d109345359dbcd28b066deac23b2afe2da44--99a11bf90f4bc2022edced4acb4352d8c10934dcc8dabe2fba7c8cacf7526c4c"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub1/@payment-proof-slot/prepaid-deduct#deduct-1`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `requestRequestPrepaidDeduction` · `POST /prepaid-accounts/{contractId}/prepaid-deductions`
- **入口资格** 从 `sub1/@payment-proof-slot/fund-prepaid-account#open-account` 提供的当前关系 `ev:request-prepaid-deduction` 进入
- **场景前置** `sub1/@payment-proof-slot/fund-prepaid-account#open-account` · `sub1/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `sub1#bill-1`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_10_0`
- **请求示例** `bill_id` = `"story-73-75-62-31-23-62-69-6c-6c-2d-31"` · `deduct_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-deduction`
- **详情读取** `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`
- **可读取的响应事实** `$["bill_id"]` = `"story-73-75-62-31-23-62-69-6c-6c-2d-31"` · `$["deduct_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:30:00Z"` · `$["id"]` = `"story-73-75-62-31-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-2d-31"` · `$["started_at"]` = `"2026-08-10T09:30:00Z"`

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-c6cdfbd6044f5f385f4fc87dce9eb48461fb0db9f43a3d6cf2a06b348c31b812"></a>

### 预付账户持有人提交一笔39元的《预付费扣款申请》。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **业务前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `subscribe-core#bill-1`
- **关联任务** [服务端](tasks.md#implementation-task-8613515a08ae104a18ddc7b4c29b684d450b695f8e940fa4209a754281a404bb) · [前端对接](tasks.md#implementation-task-a45d914f74148c9de6eb341964dfbcf4b6d4797a86b46338c88bdb05da6a91e5) · [HTTP 验收](tasks.md#implementation-task-39926152a93c00cf15b4c4c2f8d94857e73146210f4f2db93b168662b9353062)
- **输入责任** `bill_id` · `user` · `id` · 必填
- **输入责任** `deduct_minor` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.started_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.expired_at` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.bill_id` · `28c0dc90-fa64-5e31-9a08-c8f5fe106bb6.deduct_minor`
- **失败与恢复** rule.prepaid-balance-sufficient · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/bill_id` · 停止当前操作

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-c6cdfbd6044f5f385f4fc87dce9eb48461fb0db9f43a3d6cf2a06b348c31b812--7fefe00007e3981e1a35963a9ae731285f31da2916bd66faf139cbc8f86b41ac"></a>

#### `journey-subscribe-prepaid` / `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `requestRequestPrepaidDeduction` · `POST /prepaid-accounts/{contractId}/prepaid-deductions`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` 提供的当前关系 `ev:request-prepaid-deduction` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `subscribe-core#bill-1`
- **资源绑定** `contractId` 来自 `capture_7_0`
- **请求示例** `bill_id` = `"author-onboarding-and-royalty-bill-1"` · `deduct_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-deduction`
- **详情读取** `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`
- **可读取的响应事实** `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["deduct_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-2d-31"` · `$["started_at"]` = `"2026-08-10T09:30:00Z"`
- **拒绝条件** `HTTP 422` `guard.rejected` · `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/bill_id`

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-c6cdfbd6044f5f385f4fc87dce9eb48461fb0db9f43a3d6cf2a06b348c31b812--5b1855deb42d155c7802baf93969dccfbb6523210a6cf0400e91843aefe68d1f"></a>

#### `read.context-content-subscription-7a9541634335` / `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `requestRequestPrepaidDeduction` · `POST /prepaid-accounts/{contractId}/prepaid-deductions`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` 提供的当前关系 `ev:request-prepaid-deduction` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `subscribe-core#bill-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_7_0`
- **请求示例** `bill_id` = `"author-onboarding-and-royalty-bill-1"` · `deduct_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-deduction`
- **详情读取** `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`
- **可读取的响应事实** `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["deduct_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-2d-31"` · `$["started_at"]` = `"2026-08-10T09:30:00Z"`

<a id="cap-write-route-request-28c0dc90-fa64-5e31-9-bf6add5108e28b397c24a2a89df07360946ef5eba4b1253f33314f5e7133acd1--interaction-c6cdfbd6044f5f385f4fc87dce9eb48461fb0db9f43a3d6cf2a06b348c31b812--5c8374ca79ef62b467f6821e392a8a9de9aa58013c9b2b5ccca06b5f01c0d9d6"></a>

#### `read.context-prepaid-account-7a9541634335` / `subscribe-core/@payment-proof-slot/prepaid-deduct#deduct-1`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `requestRequestPrepaidDeduction` · `POST /prepaid-accounts/{contractId}/prepaid-deductions`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` 提供的当前关系 `ev:request-prepaid-deduction` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#confirm-funding` · `subscribe-core#bill-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_7_0`
- **请求示例** `bill_id` = `"author-onboarding-and-royalty-bill-1"` · `deduct_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-deduction`
- **详情读取** `GET /prepaid-deduction-requests/{prepaidDeductionRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-deduction-completed`
- **可读取的响应事实** `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["deduct_minor"]` = `3900` · `$["expired_at"]` = `"2026-08-11T09:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-70-72-65-70-61-69-64-2d-64-65-64-75-63-74-23-64-65-64-75-63-74-2d-31"` · `$["started_at"]` = `"2026-08-10T09:30:00Z"`

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c"></a>

## [发起预付稿费申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c.json)

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-2c0026b08a8d04f317def4d932eeae6989cf9975811689a33bd722ffd081d1be"></a>

### 签约作者依协议向平台签约方提交《预付稿费申请》，应收预付款自动核算为15元。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **关联任务** [服务端](tasks.md#implementation-task-c4915800393e9ab3f71dbfef91f0cb60d6c9a21238261e1f768a819326251a10) · [前端对接](tasks.md#implementation-task-5b0e096c739b5b86c730d33f6ee291c06ffbb11e04a5511e3f9c6c3393e2a973) · [HTTP 验收](tasks.md#implementation-task-4ac086c190483c584a191231ec8541e4f95a2c30b974559b023e0518c10904a8)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `2fcaefe7-857a-5c2c-8cc4-a01a83b65119` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.id` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.started_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.expired_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.amount_due_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-2c0026b08a8d04f317def4d932eeae6989cf9975811689a33bd722ffd081d1be--fe85d22059adc34301985ba734e82e201c6941c8cbfeaa80f2d0d0da3dd09332"></a>

#### `journey-discontinued-refund` / `author-contract-onboarding#request-advance`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `requestRequestAdvancePayment` · `POST /author-creations/{contractId}/advance-payment`
- **入口资格** 从 `author-contract-onboarding#request-advance#discover` 提供的当前关系 `ev:request-advance-payment` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **资源绑定** `contractId` 来自 `capture_24_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-advance-payment`
- **详情读取** `GET /advance-payment-requests/{advancePaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `1500` · `$["expired_at"]` = `"2026-08-09T10:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-advance"` · `$["started_at"]` = `"2026-08-06T10:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-2c0026b08a8d04f317def4d932eeae6989cf9975811689a33bd722ffd081d1be--aeda74e95125fac621dd854fb50811c07a34e8df6958f7d6fe2e46a7e8c2ff1b"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `author-contract-onboarding#request-advance`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `requestRequestAdvancePayment` · `POST /author-creations/{contractId}/advance-payment`
- **入口资格** 从 `author-contract-onboarding#request-advance#discover` 提供的当前关系 `ev:request-advance-payment` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_24_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-advance-payment`
- **详情读取** `GET /advance-payment-requests/{advancePaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `1500` · `$["expired_at"]` = `"2026-08-09T10:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-advance"` · `$["started_at"]` = `"2026-08-06T10:00:00Z"`

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-85b15676f4c9b8a2a67c0ff97edb2dd1f1897eac078fb4a5d47015db2f53ab11"></a>

### 签约作者依协议向平台签约方提交《预付稿费申请》，应收预付款自动核算为15元。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **关联任务** [服务端](tasks.md#implementation-task-c4915800393e9ab3f71dbfef91f0cb60d6c9a21238261e1f768a819326251a10) · [前端对接](tasks.md#implementation-task-5b0e096c739b5b86c730d33f6ee291c06ffbb11e04a5511e3f9c6c3393e2a973) · [HTTP 验收](tasks.md#implementation-task-4ac086c190483c584a191231ec8541e4f95a2c30b974559b023e0518c10904a8)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `2fcaefe7-857a-5c2c-8cc4-a01a83b65119` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.id` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.started_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.expired_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.amount_due_minor`

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-85b15676f4c9b8a2a67c0ff97edb2dd1f1897eac078fb4a5d47015db2f53ab11--f90cfa1db93435d43348ff8e8d546f9403edfe5478dc930c636ebec62222f2ac"></a>

#### `author-contract-onboarding#request-advance`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `requestRequestAdvancePayment` · `POST /author-creations/{contractId}/advance-payment`
- **入口资格** 从 `author-contract-onboarding#request-advance#discover` 提供的当前关系 `ev:request-advance-payment` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **资源绑定** `contractId` 来自 `capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-advance-payment`
- **详情读取** `GET /advance-payment-requests/{advancePaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `1500` · `$["expired_at"]` = `"2026-08-09T10:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-advance"` · `$["started_at"]` = `"2026-08-06T10:00:00Z"`

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-85b15676f4c9b8a2a67c0ff97edb2dd1f1897eac078fb4a5d47015db2f53ab11--23ae32e537b2b3b822d73827f48a45ff8e3a9b637da630d25b9f340e2205923b"></a>

#### `read.context-author-creation-24691ca224a3` / `author-contract-onboarding#request-advance`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `requestRequestAdvancePayment` · `POST /author-creations/{contractId}/advance-payment`
- **入口资格** 从 `author-contract-onboarding#request-advance#discover` 提供的当前关系 `ev:request-advance-payment` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **资源绑定** `contractId` 来自 `author-contract-onboarding_capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-advance-payment`
- **详情读取** `GET /advance-payment-requests/{advancePaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `1500` · `$["expired_at"]` = `"2026-08-09T10:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-advance"` · `$["started_at"]` = `"2026-08-06T10:00:00Z"`

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-85b15676f4c9b8a2a67c0ff97edb2dd1f1897eac078fb4a5d47015db2f53ab11--36595fe43f330de38c55cd139490e4acbfe05e6bfbd800e2d8265233950203c5"></a>

#### `read.context-column-proposal-24691ca224a3` / `author-contract-onboarding#request-advance`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `requestRequestAdvancePayment` · `POST /author-creations/{contractId}/advance-payment`
- **入口资格** 从 `author-contract-onboarding#request-advance#discover` 提供的当前关系 `ev:request-advance-payment` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **资源绑定** `contractId` 来自 `author-contract-onboarding_capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-advance-payment`
- **详情读取** `GET /advance-payment-requests/{advancePaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `1500` · `$["expired_at"]` = `"2026-08-09T10:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-advance"` · `$["started_at"]` = `"2026-08-06T10:00:00Z"`

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-bf6735d197c7002f59acc9438982f1efadb7384b49506baadc9b087d6087a11b"></a>

### 签约作者依协议向平台签约方提交《预付稿费申请》，应收预付款自动核算为15元。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **关联任务** [服务端](tasks.md#implementation-task-c4915800393e9ab3f71dbfef91f0cb60d6c9a21238261e1f768a819326251a10) · [前端对接](tasks.md#implementation-task-5b0e096c739b5b86c730d33f6ee291c06ffbb11e04a5511e3f9c6c3393e2a973) · [HTTP 验收](tasks.md#implementation-task-4ac086c190483c584a191231ec8541e4f95a2c30b974559b023e0518c10904a8)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `2fcaefe7-857a-5c2c-8cc4-a01a83b65119` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.id` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.started_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.expired_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.amount_due_minor`

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-bf6735d197c7002f59acc9438982f1efadb7384b49506baadc9b087d6087a11b--f24e4b536be72c2487c27ed366ea8c29989070f4777a498e49650a2eb660b567"></a>

#### `journey-monthly-royalty` / `author-contract-onboarding#request-advance`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `requestRequestAdvancePayment` · `POST /author-creations/{contractId}/advance-payment`
- **入口资格** 从 `author-contract-onboarding#request-advance#discover` 提供的当前关系 `ev:request-advance-payment` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **资源绑定** `contractId` 来自 `capture_40_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-advance-payment`
- **详情读取** `GET /advance-payment-requests/{advancePaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `1500` · `$["expired_at"]` = `"2026-08-09T10:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-advance"` · `$["started_at"]` = `"2026-08-06T10:00:00Z"`

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-bf6735d197c7002f59acc9438982f1efadb7384b49506baadc9b087d6087a11b--591bcaddbf7d2a02d71ea80ec082c7cb29927bc6f4bdcfc226d96269599bd758"></a>

#### `read.context-author-creation-0ad5b1432534` / `author-contract-onboarding#request-advance`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `requestRequestAdvancePayment` · `POST /author-creations/{contractId}/advance-payment`
- **入口资格** 从 `author-contract-onboarding#request-advance#discover` 提供的当前关系 `ev:request-advance-payment` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_40_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-advance-payment`
- **详情读取** `GET /advance-payment-requests/{advancePaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `1500` · `$["expired_at"]` = `"2026-08-09T10:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-advance"` · `$["started_at"]` = `"2026-08-06T10:00:00Z"`

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-c96e08a1f6acf2ecc63e669658cba778cd9a7750efa4a4e6ba380bd1217a51c4"></a>

### 签约作者依协议向平台签约方提交《预付稿费申请》，应收预付款自动核算为15元。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **关联任务** [服务端](tasks.md#implementation-task-c4915800393e9ab3f71dbfef91f0cb60d6c9a21238261e1f768a819326251a10) · [前端对接](tasks.md#implementation-task-5b0e096c739b5b86c730d33f6ee291c06ffbb11e04a5511e3f9c6c3393e2a973) · [HTTP 验收](tasks.md#implementation-task-4ac086c190483c584a191231ec8541e4f95a2c30b974559b023e0518c10904a8)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `2fcaefe7-857a-5c2c-8cc4-a01a83b65119` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.id` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.started_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.expired_at` · `2fcaefe7-857a-5c2c-8cc4-a01a83b65119.amount_due_minor`

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-c96e08a1f6acf2ecc63e669658cba778cd9a7750efa4a4e6ba380bd1217a51c4--5e9bec5d5af98e8bcf2b46aff5046aa0ca88d5a086568176e4ed0a70d6940491"></a>

#### `author-breach-penalty` / `author-contract-onboarding#request-advance`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `requestRequestAdvancePayment` · `POST /author-creations/{contractId}/advance-payment`
- **入口资格** 从 `author-contract-onboarding#request-advance#discover` 提供的当前关系 `ev:request-advance-payment` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **资源绑定** `contractId` 来自 `capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-advance-payment`
- **详情读取** `GET /advance-payment-requests/{advancePaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `1500` · `$["expired_at"]` = `"2026-08-09T10:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-advance"` · `$["started_at"]` = `"2026-08-06T10:00:00Z"`

<a id="cap-write-route-request-2fcaefe7-857a-5c2c-8-7266421e2e4c935c7f407707e091fdd518432ac3031aba8ef6d44f7271288b9c--interaction-c96e08a1f6acf2ecc63e669658cba778cd9a7750efa4a4e6ba380bd1217a51c4--54ed4d1e27ccb1f0b77dc2e8ab4289d24230029aa76465df12da2921c4374c8c"></a>

#### `read.context-author-creation-e9e119e0688f` / `author-contract-onboarding#request-advance`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `requestRequestAdvancePayment` · `POST /author-creations/{contractId}/advance-payment`
- **入口资格** 从 `author-contract-onboarding#request-advance#discover` 提供的当前关系 `ev:request-advance-payment` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#request-advance#discover`
- **资源绑定** `contractId` 来自 `author-breach-penalty_capture_8_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-advance-payment`
- **详情读取** `GET /advance-payment-requests/{advancePaymentRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.advance-payment-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `1500` · `$["expired_at"]` = `"2026-08-09T10:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-advance"` · `$["started_at"]` = `"2026-08-06T10:00:00Z"`

<a id="cap-write-route-request-55c6a003-2eeb-5e1d-a-ff1cb828306c9914d34b8dc536d92da668f5d35e27251e854eb8b4df92cf6fc8"></a>

## [发起周度进度检查申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-55c6a003-2eeb-5e1d-a-ff1cb828306c9914d34b8dc536d92da668f5d35e27251e854eb8b4df92cf6fc8.json)

<a id="cap-write-route-request-55c6a003-2eeb-5e1d-a-ff1cb828306c9914d34b8dc536d92da668f5d35e27251e854eb8b4df92cf6fc8--interaction-8d401e92b88087929e6df43a6c6e81c354427c1f198ddb8da452dcfc7389fd2d"></a>

### 内容主编按《编辑绩效约定书》向负责专栏编辑发起2026-W33周次《周度进度检查申请》，要求以作者实际交稿凭证核验推进进度。

- **角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **业务前置** `editor-goal-and-weekly-review#agree-performance` · `editor-goal-and-weekly-review#goal-2-approved` · `editorial-manuscript-delivery#deliver-ch1` · `editorial-manuscript-delivery#deliver-ch2` · `editor-goal-and-weekly-review#weekly-review-req#discover`
- **关联任务** [服务端](tasks.md#implementation-task-f078d92235fb6951df2f4feba3f649ce9b373b7effae8672c1849cd99095352f) · [前端对接](tasks.md#implementation-task-8931d90ee782827c762c0e75889dc74ce64d33e540b92c65df2843094f90be4d) · [HTTP 验收](tasks.md#implementation-task-5769c01767e0feef8fc803fd81f3b430e7cd2fd1d82e4842aeeffb97c9a6a107)
- **输入责任** `week_label` · `user` · `string` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.id` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.started_at` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.expired_at` · `55c6a003-2eeb-5e1d-a309-b36ff3ec5cb5.week_label`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/week_label` · 停止当前操作

<a id="cap-write-route-request-55c6a003-2eeb-5e1d-a-ff1cb828306c9914d34b8dc536d92da668f5d35e27251e854eb8b4df92cf6fc8--interaction-8d401e92b88087929e6df43a6c6e81c354427c1f198ddb8da452dcfc7389fd2d--1111ab75d1436279909680f65be4f2dcefa3dbc293dd695fd7e7cdaf3c879e59"></a>

#### `editor-goal-and-weekly-review#weekly-review-req`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `requestRequestWeeklyReview` · `POST /editor-performances/{contractId}/weekly-reviews`
- **入口资格** 从 `editor-goal-and-weekly-review#weekly-review-req#discover` 提供的当前关系 `ev:request-weekly-review` 进入
- **场景前置** `editor-goal-and-weekly-review#agree-performance` · `editor-goal-and-weekly-review#goal-2-approved` · `editorial-manuscript-delivery#deliver-ch1` · `editorial-manuscript-delivery#deliver-ch2` · `editor-goal-and-weekly-review#weekly-review-req#discover`
- **资源绑定** `contractId` 来自 `capture_16_0`
- **请求示例** `week_label` = `"2026-W33"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /weekly-review-requests/{weeklyReviewRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.weekly-review-evidence-backed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-17T09:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-weekly-review-req"` · `$["started_at"]` = `"2026-08-14T09:00:00Z"` · `$["week_label"]` = `"2026-W33"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/week_label`

<a id="cap-write-route-request-55c6a003-2eeb-5e1d-a-ff1cb828306c9914d34b8dc536d92da668f5d35e27251e854eb8b4df92cf6fc8--interaction-8d401e92b88087929e6df43a6c6e81c354427c1f198ddb8da452dcfc7389fd2d--448bd1e21a7ca088fdfddf9b25b3829d9e8c500389a9a6632e79c7b59a14b051"></a>

#### `read.context-editor-performance-8f69828a9eba` / `editor-goal-and-weekly-review#weekly-review-req`

- **执行角色** `60b7d85d-04da-500d-81c7-b9f0056cb5aa`
- **入口操作** `requestRequestWeeklyReview` · `POST /editor-performances/{contractId}/weekly-reviews`
- **入口资格** 从 `editor-goal-and-weekly-review#weekly-review-req#discover` 提供的当前关系 `ev:request-weekly-review` 进入
- **场景前置** `editor-goal-and-weekly-review#agree-performance` · `editor-goal-and-weekly-review#goal-2-approved` · `editorial-manuscript-delivery#deliver-ch1` · `editorial-manuscript-delivery#deliver-ch2` · `editor-goal-and-weekly-review#weekly-review-req#discover`
- **资源绑定** `contractId` 来自 `editor-goal-and-weekly-review_capture_16_0`
- **请求示例** `week_label` = `"2026-W33"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-weekly-review`
- **详情读取** `GET /weekly-review-requests/{weeklyReviewRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.weekly-review-evidence-backed`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-17T09:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-weekly-review-req"` · `$["started_at"]` = `"2026-08-14T09:00:00Z"` · `$["week_label"]` = `"2026-W33"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d"></a>

## [发起章节交稿申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d.json)

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-10f266122c3be57a37fff211db17edc30a5a1b414b5374508a4d4efd21ce4c5b"></a>

### 平台签约方围绕领域章节标的向签约作者发出第1章的《章节交稿申请》，交稿窗口7天。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-362be0c2820c53f5b0cba8623b546770dcb26d1282afa95cd62952382fbeffdb) · [前端对接](tasks.md#implementation-task-5bb65853f4f9a965eaf19e93853c13d965fdd449639a49ae1f318d8e2596b051) · [HTTP 验收](tasks.md#implementation-task-1605d3dbb858f16ec36cb148e3a1419d6536369d2474ea3e3aaa3edbc06d63ed)
- **输入责任** `chapter_id` · `user` · `id` · 必填
- **输入责任** `chapter_index` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8e037162-f67a-523a-bef6-583816db1dea` · `8e037162-f67a-523a-bef6-583816db1dea.id` · `8e037162-f67a-523a-bef6-583816db1dea.started_at` · `8e037162-f67a-523a-bef6-583816db1dea.expired_at` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_id` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_index`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-10f266122c3be57a37fff211db17edc30a5a1b414b5374508a4d4efd21ce4c5b--6edaaf3f33c523e9cbef711a7605e67948f3a90d0625182875d85be1413e6069"></a>

#### `author-breach-penalty` / `author-contract-onboarding#request-ch1`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `author-contract-onboarding#request-ch1#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **资源绑定** `contractId` 来自 `capture_8_0`
- **请求示例** `chapter_id` = `"chapter-sd-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-14T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["started_at"]` = `"2026-08-07T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-10f266122c3be57a37fff211db17edc30a5a1b414b5374508a4d4efd21ce4c5b--0f6eca78f115a680bd377f150a129e106099ecb1f8fe87b039f2828bb2cb7cf2"></a>

#### `read.context-author-creation-e9e119e0688f` / `author-contract-onboarding#request-ch1`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `author-contract-onboarding#request-ch1#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **资源绑定** `contractId` 来自 `author-breach-penalty_capture_8_0`
- **请求示例** `chapter_id` = `"chapter-sd-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-14T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["started_at"]` = `"2026-08-07T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-2a398423b5b490d4bf7c154bef2db9ce57f879f0ae0ba22406d703002fe1ea73"></a>

### 平台签约方围绕领域章节标的向签约作者发出第1章的《章节交稿申请》，交稿窗口7天。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-362be0c2820c53f5b0cba8623b546770dcb26d1282afa95cd62952382fbeffdb) · [前端对接](tasks.md#implementation-task-5bb65853f4f9a965eaf19e93853c13d965fdd449639a49ae1f318d8e2596b051) · [HTTP 验收](tasks.md#implementation-task-1605d3dbb858f16ec36cb148e3a1419d6536369d2474ea3e3aaa3edbc06d63ed)
- **输入责任** `chapter_id` · `user` · `id` · 必填
- **输入责任** `chapter_index` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8e037162-f67a-523a-bef6-583816db1dea` · `8e037162-f67a-523a-bef6-583816db1dea.id` · `8e037162-f67a-523a-bef6-583816db1dea.started_at` · `8e037162-f67a-523a-bef6-583816db1dea.expired_at` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_id` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_index`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-2a398423b5b490d4bf7c154bef2db9ce57f879f0ae0ba22406d703002fe1ea73--f673c2a55b0a1802683b15311f0f4f0ce336c1078b5356c26b3c12f20e7fb87d"></a>

#### `author-contract-onboarding#request-ch1`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `author-contract-onboarding#request-ch1#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **资源绑定** `contractId` 来自 `capture_8_0`
- **请求示例** `chapter_id` = `"chapter-sd-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-14T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["started_at"]` = `"2026-08-07T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-2a398423b5b490d4bf7c154bef2db9ce57f879f0ae0ba22406d703002fe1ea73--8d99dd556a1084125912d2855c6cf35fc6c3b88da12c09b655bbac7404d684fd"></a>

#### `read.context-author-creation-24691ca224a3` / `author-contract-onboarding#request-ch1`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `author-contract-onboarding#request-ch1#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **资源绑定** `contractId` 来自 `author-contract-onboarding_capture_8_0`
- **请求示例** `chapter_id` = `"chapter-sd-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-14T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["started_at"]` = `"2026-08-07T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-2a398423b5b490d4bf7c154bef2db9ce57f879f0ae0ba22406d703002fe1ea73--c74f29ddbb9b3d706e77de3301559126919e98472b3cfe816f624e1ada7ccaf1"></a>

#### `read.context-column-proposal-24691ca224a3` / `author-contract-onboarding#request-ch1`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `author-contract-onboarding#request-ch1#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **资源绑定** `contractId` 来自 `author-contract-onboarding_capture_8_0`
- **请求示例** `chapter_id` = `"chapter-sd-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-14T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["started_at"]` = `"2026-08-07T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-7e275166cc96ff86ca3e8c60ba92b39a8b71df3d2fc3e073ff392f941a8d44c4"></a>

### 平台签约方向签约作者发出第2章《章节交稿申请》。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `editorial-manuscript-delivery#sign-author` · `editorial-manuscript-delivery#register-chapter-02` · `editorial-manuscript-delivery#deliver-ch2-req#discover`
- **关联任务** [服务端](tasks.md#implementation-task-362be0c2820c53f5b0cba8623b546770dcb26d1282afa95cd62952382fbeffdb) · [前端对接](tasks.md#implementation-task-5bb65853f4f9a965eaf19e93853c13d965fdd449639a49ae1f318d8e2596b051) · [HTTP 验收](tasks.md#implementation-task-1605d3dbb858f16ec36cb148e3a1419d6536369d2474ea3e3aaa3edbc06d63ed)
- **输入责任** `chapter_id` · `user` · `id` · 必填
- **输入责任** `chapter_index` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8e037162-f67a-523a-bef6-583816db1dea` · `8e037162-f67a-523a-bef6-583816db1dea.id` · `8e037162-f67a-523a-bef6-583816db1dea.started_at` · `8e037162-f67a-523a-bef6-583816db1dea.expired_at` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_id` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_index`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-7e275166cc96ff86ca3e8c60ba92b39a8b71df3d2fc3e073ff392f941a8d44c4--01472772f1bab9a8a8513bbe2851c953267a69b5a939ca21376e04b93db67b13"></a>

#### `editor-goal-and-weekly-review` / `editorial-manuscript-delivery#deliver-ch2-req`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch2-req#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#sign-author` · `editorial-manuscript-delivery#register-chapter-02` · `editorial-manuscript-delivery#deliver-ch2-req#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **请求示例** `chapter_id` = `"chapter-cn-02"` · `chapter_index` = `2`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-02"` · `$["chapter_index"]` = `2` · `$["expired_at"]` = `"2026-08-15T09:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch2-req"` · `$["started_at"]` = `"2026-08-08T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-7e275166cc96ff86ca3e8c60ba92b39a8b71df3d2fc3e073ff392f941a8d44c4--3bc1c3fd9dce92c436cc10ceefc1060ea9c8acdf9ee451364094ebd8c6d7daba"></a>

#### `read.context-editor-performance-8f69828a9eba` / `editorial-manuscript-delivery#deliver-ch2-req`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch2-req#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#sign-author` · `editorial-manuscript-delivery#register-chapter-02` · `editorial-manuscript-delivery#deliver-ch2-req#discover`
- **资源绑定** `contractId` 来自 `editor-goal-and-weekly-review_capture_5_0`
- **请求示例** `chapter_id` = `"chapter-cn-02"` · `chapter_index` = `2`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-02"` · `$["chapter_index"]` = `2` · `$["expired_at"]` = `"2026-08-15T09:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch2-req"` · `$["started_at"]` = `"2026-08-08T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-7f7c4334d0e19cb945f69caf685ef19b43c3e2db8f2c816e6c008ccaa9341586"></a>

### 平台签约方围绕领域章节标的向签约作者发出第1章的《章节交稿申请》，交稿窗口7天。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-362be0c2820c53f5b0cba8623b546770dcb26d1282afa95cd62952382fbeffdb) · [前端对接](tasks.md#implementation-task-5bb65853f4f9a965eaf19e93853c13d965fdd449639a49ae1f318d8e2596b051) · [HTTP 验收](tasks.md#implementation-task-1605d3dbb858f16ec36cb148e3a1419d6536369d2474ea3e3aaa3edbc06d63ed)
- **输入责任** `chapter_id` · `user` · `id` · 必填
- **输入责任** `chapter_index` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8e037162-f67a-523a-bef6-583816db1dea` · `8e037162-f67a-523a-bef6-583816db1dea.id` · `8e037162-f67a-523a-bef6-583816db1dea.started_at` · `8e037162-f67a-523a-bef6-583816db1dea.expired_at` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_id` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_index`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-7f7c4334d0e19cb945f69caf685ef19b43c3e2db8f2c816e6c008ccaa9341586--cfdde737080eeafe6db2102222c4043b7976df5adeb3425abd4afade475796f0"></a>

#### `journey-monthly-royalty` / `author-contract-onboarding#request-ch1`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `author-contract-onboarding#request-ch1#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **资源绑定** `contractId` 来自 `capture_40_0`
- **请求示例** `chapter_id` = `"chapter-sd-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-14T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["started_at"]` = `"2026-08-07T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-7f7c4334d0e19cb945f69caf685ef19b43c3e2db8f2c816e6c008ccaa9341586--f82da6a7d5ac0490314946c4f51a980810fa4cbe3562585f0f05c90c0a160d65"></a>

#### `read.context-author-creation-0ad5b1432534` / `author-contract-onboarding#request-ch1`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `author-contract-onboarding#request-ch1#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-proposal-channel#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_40_0`
- **请求示例** `chapter_id` = `"chapter-sd-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-14T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["started_at"]` = `"2026-08-07T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-86114e472289ae8c65d0c06f048dff18f4ae126109eed808f0529bca5852196d"></a>

### 平台签约方向签约作者发出第1章《章节交稿申请》。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `editorial-manuscript-delivery#sign-author` · `editorial-manuscript-delivery#register-chapter-01` · `editorial-manuscript-delivery#deliver-ch1-req#discover`
- **关联任务** [服务端](tasks.md#implementation-task-362be0c2820c53f5b0cba8623b546770dcb26d1282afa95cd62952382fbeffdb) · [前端对接](tasks.md#implementation-task-5bb65853f4f9a965eaf19e93853c13d965fdd449639a49ae1f318d8e2596b051) · [HTTP 验收](tasks.md#implementation-task-1605d3dbb858f16ec36cb148e3a1419d6536369d2474ea3e3aaa3edbc06d63ed)
- **输入责任** `chapter_id` · `user` · `id` · 必填
- **输入责任** `chapter_index` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8e037162-f67a-523a-bef6-583816db1dea` · `8e037162-f67a-523a-bef6-583816db1dea.id` · `8e037162-f67a-523a-bef6-583816db1dea.started_at` · `8e037162-f67a-523a-bef6-583816db1dea.expired_at` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_id` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_index`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-86114e472289ae8c65d0c06f048dff18f4ae126109eed808f0529bca5852196d--44af7c8267d64b6f2bf490b51415938f5be2bcd96512ccffa02f8831fe130f31"></a>

#### `editor-goal-and-weekly-review` / `editorial-manuscript-delivery#deliver-ch1-req`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch1-req#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#sign-author` · `editorial-manuscript-delivery#register-chapter-01` · `editorial-manuscript-delivery#deliver-ch1-req#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **请求示例** `chapter_id` = `"chapter-cn-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch1-req"` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-86114e472289ae8c65d0c06f048dff18f4ae126109eed808f0529bca5852196d--857617c2d9b170a74bca47ec4db93d48393a0d647d3c8d42e5bb946b13739040"></a>

#### `read.context-editor-performance-8f69828a9eba` / `editorial-manuscript-delivery#deliver-ch1-req`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch1-req#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#sign-author` · `editorial-manuscript-delivery#register-chapter-01` · `editorial-manuscript-delivery#deliver-ch1-req#discover`
- **资源绑定** `contractId` 来自 `editor-goal-and-weekly-review_capture_5_0`
- **请求示例** `chapter_id` = `"chapter-cn-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch1-req"` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-a21f420f406766aa51134831e8f032844e42ac27f67197cf3cc573da261a1b7d"></a>

### 平台签约方向签约作者发出第1章《章节交稿申请》。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `editorial-manuscript-delivery#sign-author` · `editorial-manuscript-delivery#register-chapter-01` · `editorial-manuscript-delivery#deliver-ch1-req#discover`
- **关联任务** [服务端](tasks.md#implementation-task-362be0c2820c53f5b0cba8623b546770dcb26d1282afa95cd62952382fbeffdb) · [前端对接](tasks.md#implementation-task-5bb65853f4f9a965eaf19e93853c13d965fdd449639a49ae1f318d8e2596b051) · [HTTP 验收](tasks.md#implementation-task-1605d3dbb858f16ec36cb148e3a1419d6536369d2474ea3e3aaa3edbc06d63ed)
- **输入责任** `chapter_id` · `user` · `id` · 必填
- **输入责任** `chapter_index` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8e037162-f67a-523a-bef6-583816db1dea` · `8e037162-f67a-523a-bef6-583816db1dea.id` · `8e037162-f67a-523a-bef6-583816db1dea.started_at` · `8e037162-f67a-523a-bef6-583816db1dea.expired_at` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_id` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_index`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/chapter_id` · 停止当前操作

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-a21f420f406766aa51134831e8f032844e42ac27f67197cf3cc573da261a1b7d--d4811576b1d425bc38481043bcaebc039d5c72bc530812373ec64e2906f6ebc1"></a>

#### `editorial-manuscript-delivery#deliver-ch1-req`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch1-req#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#sign-author` · `editorial-manuscript-delivery#register-chapter-01` · `editorial-manuscript-delivery#deliver-ch1-req#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **请求示例** `chapter_id` = `"chapter-cn-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch1-req"` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/chapter_id`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-a21f420f406766aa51134831e8f032844e42ac27f67197cf3cc573da261a1b7d--0e998c9380edc0adace01658e500c3822c8e745aecc836ef6ca04143e057a644"></a>

#### `read.context-author-creation-4b3b04265360` / `editorial-manuscript-delivery#deliver-ch1-req`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch1-req#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#sign-author` · `editorial-manuscript-delivery#register-chapter-01` · `editorial-manuscript-delivery#deliver-ch1-req#discover`
- **资源绑定** `contractId` 来自 `editorial-manuscript-delivery_capture_5_0`
- **请求示例** `chapter_id` = `"chapter-cn-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-10T09:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch1-req"` · `$["started_at"]` = `"2026-08-03T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-c741149bc960d25b6ab384202566ad6040b98a8e09a52cfc20b6649a56a5091f"></a>

### 平台签约方围绕领域章节标的向签约作者发出第1章的《章节交稿申请》，交稿窗口7天。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `author-contract-onboarding#sign-author` · `subscribe-core#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **关联任务** [服务端](tasks.md#implementation-task-362be0c2820c53f5b0cba8623b546770dcb26d1282afa95cd62952382fbeffdb) · [前端对接](tasks.md#implementation-task-5bb65853f4f9a965eaf19e93853c13d965fdd449639a49ae1f318d8e2596b051) · [HTTP 验收](tasks.md#implementation-task-1605d3dbb858f16ec36cb148e3a1419d6536369d2474ea3e3aaa3edbc06d63ed)
- **输入责任** `chapter_id` · `user` · `id` · 必填
- **输入责任** `chapter_index` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8e037162-f67a-523a-bef6-583816db1dea` · `8e037162-f67a-523a-bef6-583816db1dea.id` · `8e037162-f67a-523a-bef6-583816db1dea.started_at` · `8e037162-f67a-523a-bef6-583816db1dea.expired_at` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_id` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_index`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-c741149bc960d25b6ab384202566ad6040b98a8e09a52cfc20b6649a56a5091f--d590e8640c3252599ad401f98a83c8db83fd8e4c5db85060508446306cf85b1b"></a>

#### `journey-discontinued-refund` / `author-contract-onboarding#request-ch1`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `author-contract-onboarding#request-ch1#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `subscribe-core#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **资源绑定** `contractId` 来自 `capture_24_0`
- **请求示例** `chapter_id` = `"chapter-sd-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-14T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["started_at"]` = `"2026-08-07T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-c741149bc960d25b6ab384202566ad6040b98a8e09a52cfc20b6649a56a5091f--befe3b8715c1efe70f83dd49437951ab0ba5bbee8c39faba2dfb6c9a36a6845f"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `author-contract-onboarding#request-ch1`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `author-contract-onboarding#request-ch1#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `subscribe-core#register-chapter` · `author-contract-onboarding#request-ch1#discover`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_24_0`
- **请求示例** `chapter_id` = `"chapter-sd-01"` · `chapter_index` = `1`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-sd-01"` · `$["chapter_index"]` = `1` · `$["expired_at"]` = `"2026-08-14T09:00:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-ch1"` · `$["started_at"]` = `"2026-08-07T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-c920e5fab4fb3d404741386955db4d71dd9c815ae007441df60b5bea158c4a46"></a>

### 平台签约方向签约作者发出第2章《章节交稿申请》。

- **角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **业务前置** `editorial-manuscript-delivery#sign-author` · `editorial-manuscript-delivery#register-chapter-02` · `editorial-manuscript-delivery#deliver-ch2-req#discover`
- **关联任务** [服务端](tasks.md#implementation-task-362be0c2820c53f5b0cba8623b546770dcb26d1282afa95cd62952382fbeffdb) · [前端对接](tasks.md#implementation-task-5bb65853f4f9a965eaf19e93853c13d965fdd449639a49ae1f318d8e2596b051) · [HTTP 验收](tasks.md#implementation-task-1605d3dbb858f16ec36cb148e3a1419d6536369d2474ea3e3aaa3edbc06d63ed)
- **输入责任** `chapter_id` · `user` · `id` · 必填
- **输入责任** `chapter_index` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `8e037162-f67a-523a-bef6-583816db1dea` · `8e037162-f67a-523a-bef6-583816db1dea.id` · `8e037162-f67a-523a-bef6-583816db1dea.started_at` · `8e037162-f67a-523a-bef6-583816db1dea.expired_at` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_id` · `8e037162-f67a-523a-bef6-583816db1dea.chapter_index`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-c920e5fab4fb3d404741386955db4d71dd9c815ae007441df60b5bea158c4a46--071836afa24652f7ca2592dedbb2236217637fd2aba39aea7c3037812ebce12d"></a>

#### `editorial-manuscript-delivery#deliver-ch2-req`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch2-req#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#sign-author` · `editorial-manuscript-delivery#register-chapter-02` · `editorial-manuscript-delivery#deliver-ch2-req#discover`
- **资源绑定** `contractId` 来自 `capture_5_0`
- **请求示例** `chapter_id` = `"chapter-cn-02"` · `chapter_index` = `2`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-02"` · `$["chapter_index"]` = `2` · `$["expired_at"]` = `"2026-08-15T09:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch2-req"` · `$["started_at"]` = `"2026-08-08T09:00:00Z"`

<a id="cap-write-route-request-8e037162-f67a-523a-b-e833f10020823870a6a871d077643a20a35ae34037b0465ee02c8b4b9b8a008d--interaction-c920e5fab4fb3d404741386955db4d71dd9c815ae007441df60b5bea158c4a46--352c7e4a1b2c99effae3a0a781cca3504cb9bde215742fda8934ef64568cd136"></a>

#### `read.context-author-creation-4b3b04265360` / `editorial-manuscript-delivery#deliver-ch2-req`

- **执行角色** `11f5265c-d1c6-566f-a963-c40e60f64626`
- **入口操作** `requestRequestManuscriptDelivery` · `POST /author-creations/{contractId}/manuscript-deliveries`
- **入口资格** 从 `editorial-manuscript-delivery#deliver-ch2-req#discover` 提供的当前关系 `ev:request-manuscript-delivery` 进入
- **场景前置** `editorial-manuscript-delivery#sign-author` · `editorial-manuscript-delivery#register-chapter-02` · `editorial-manuscript-delivery#deliver-ch2-req#discover`
- **资源绑定** `contractId` 来自 `editorial-manuscript-delivery_capture_5_0`
- **请求示例** `chapter_id` = `"chapter-cn-02"` · `chapter_index` = `2`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:compensate-author-breach-penalty` · `ev:confirm-manuscript-delivery`
- **详情读取** `GET /manuscript-delivery-requests/{manuscriptDeliveryRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.manuscript-delivery-breach` · `open` → `completed` · `on_emit` · `rule.manuscript-delivery-completed`
- **可读取的响应事实** `$["chapter_id"]` = `"chapter-cn-02"` · `$["chapter_index"]` = `2` · `$["expired_at"]` = `"2026-08-15T09:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-deliver-ch2-req"` · `$["started_at"]` = `"2026-08-08T09:00:00Z"`

<a id="cap-write-route-request-925f4273-ef12-5261-a-bfefe708b83bf0662829ef9053b920edbe9b04f7bf469163183913f2e7d7d827"></a>

## [发起专栏开通申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-925f4273-ef12-5261-a-bfefe708b83bf0662829ef9053b920edbe9b04f7bf469163183913f2e7d7d827.json)

<a id="cap-write-route-request-925f4273-ef12-5261-a-bfefe708b83bf0662829ef9053b920edbe9b04f7bf469163183913f2e7d7d827--interaction-13f4a13669625873ca352abcc455089ab23cc0d50839c0a22ed48a58fdcd21c4"></a>

### 提交

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#paid-1`
- **关联任务** [服务端](tasks.md#implementation-task-c819c5c07d0de2ff66017e19ff6a85cd41c5f1ac4d6ea751b93554db72106f6f) · [前端对接](tasks.md#implementation-task-da4020df52c389643d90000ff50fab9688ad359b7b0395dd92a0bd0fd68a190d) · [HTTP 验收](tasks.md#implementation-task-e244957b468b382b93031771feef0fd218628cbe88d53df83096b37dc54b4101)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `925f4273-ef12-5261-ae8c-54d5c612ce49` · `925f4273-ef12-5261-ae8c-54d5c612ce49.id` · `925f4273-ef12-5261-ae8c-54d5c612ce49.started_at` · `925f4273-ef12-5261-ae8c-54d5c612ce49.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-925f4273-ef12-5261-a-bfefe708b83bf0662829ef9053b920edbe9b04f7bf469163183913f2e7d7d827--interaction-13f4a13669625873ca352abcc455089ab23cc0d50839c0a22ed48a58fdcd21c4--29eec2bbb8416a73e37f84d6fe3025d39c03b5c66fcf7261a2f7417339cfa03f"></a>

#### `journey-subscribe-prepaid` / `subscribe-core#open`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `requestRequestAccess` · `POST /subscriptions/{contractId}/access`
- **入口资格** 从 `subscribe-core#paid-1` 提供的当前关系 `ev:request-access` 进入
- **场景前置** `subscribe-core#paid-1`
- **资源绑定** `contractId` 来自 `capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-access`
- **详情读取** `GET /access-requests/{accessRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-11T12:00:00Z"` · `$["id"]` = `"subscribe-and-open-open"` · `$["started_at"]` = `"2026-08-10T12:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-925f4273-ef12-5261-a-bfefe708b83bf0662829ef9053b920edbe9b04f7bf469163183913f2e7d7d827--interaction-13f4a13669625873ca352abcc455089ab23cc0d50839c0a22ed48a58fdcd21c4--d3ab7830089c3d90a8d276c143e6a454408bba1ed286e82b9e3afc5acf80c287"></a>

#### `read.context-content-subscription-7a9541634335` / `subscribe-core#open`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `requestRequestAccess` · `POST /subscriptions/{contractId}/access`
- **入口资格** 从 `subscribe-core#paid-1` 提供的当前关系 `ev:request-access` 进入
- **场景前置** `subscribe-core#paid-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-access`
- **详情读取** `GET /access-requests/{accessRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-11T12:00:00Z"` · `$["id"]` = `"subscribe-and-open-open"` · `$["started_at"]` = `"2026-08-10T12:00:00Z"`

<a id="cap-write-route-request-925f4273-ef12-5261-a-bfefe708b83bf0662829ef9053b920edbe9b04f7bf469163183913f2e7d7d827--interaction-13f4a13669625873ca352abcc455089ab23cc0d50839c0a22ed48a58fdcd21c4--fe42fa570c676a4787344650c8b88cfb06cf679b23e6e37805495873d7d8c606"></a>

#### `read.context-prepaid-account-7a9541634335` / `subscribe-core#open`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `requestRequestAccess` · `POST /subscriptions/{contractId}/access`
- **入口资格** 从 `subscribe-core#paid-1` 提供的当前关系 `ev:request-access` 进入
- **场景前置** `subscribe-core#paid-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-access`
- **详情读取** `GET /access-requests/{accessRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-11T12:00:00Z"` · `$["id"]` = `"subscribe-and-open-open"` · `$["started_at"]` = `"2026-08-10T12:00:00Z"`

<a id="cap-write-route-request-925f4273-ef12-5261-a-bfefe708b83bf0662829ef9053b920edbe9b04f7bf469163183913f2e7d7d827--interaction-ce8413ec001a785c1a2ccf768c79c6384eae8f4f134b9f15045cd965694f48bf"></a>

### 提交

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#paid-1`
- **关联任务** [服务端](tasks.md#implementation-task-c819c5c07d0de2ff66017e19ff6a85cd41c5f1ac4d6ea751b93554db72106f6f) · [前端对接](tasks.md#implementation-task-da4020df52c389643d90000ff50fab9688ad359b7b0395dd92a0bd0fd68a190d) · [HTTP 验收](tasks.md#implementation-task-e244957b468b382b93031771feef0fd218628cbe88d53df83096b37dc54b4101)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `925f4273-ef12-5261-ae8c-54d5c612ce49` · `925f4273-ef12-5261-ae8c-54d5c612ce49.id` · `925f4273-ef12-5261-ae8c-54d5c612ce49.started_at` · `925f4273-ef12-5261-ae8c-54d5c612ce49.expired_at`

<a id="cap-write-route-request-925f4273-ef12-5261-a-bfefe708b83bf0662829ef9053b920edbe9b04f7bf469163183913f2e7d7d827--interaction-ce8413ec001a785c1a2ccf768c79c6384eae8f4f134b9f15045cd965694f48bf--3c456de8a37850022b1caa79f427afb2baa8396b75cefe5168926b2c9ef0f1a7"></a>

#### `journey-subscribe-third-party` / `subscribe-core#open`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `requestRequestAccess` · `POST /subscriptions/{contractId}/access`
- **入口资格** 从 `subscribe-core#paid-1` 提供的当前关系 `ev:request-access` 进入
- **场景前置** `subscribe-core#paid-1`
- **资源绑定** `contractId` 来自 `capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-access`
- **详情读取** `GET /access-requests/{accessRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-11T12:00:00Z"` · `$["id"]` = `"subscribe-and-open-open"` · `$["started_at"]` = `"2026-08-10T12:00:00Z"`

<a id="cap-write-route-request-925f4273-ef12-5261-a-bfefe708b83bf0662829ef9053b920edbe9b04f7bf469163183913f2e7d7d827--interaction-ce8413ec001a785c1a2ccf768c79c6384eae8f4f134b9f15045cd965694f48bf--72dd4cdf75d5db089e294665c03a8a917f97a0826c71e2929c7a50f60cc9a535"></a>

#### `read.context-third-party-payment-193227ea7f82` / `subscribe-core#open`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `requestRequestAccess` · `POST /subscriptions/{contractId}/access`
- **入口资格** 从 `subscribe-core#paid-1` 提供的当前关系 `ev:request-access` 进入
- **场景前置** `subscribe-core#paid-1`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_4_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-access`
- **详情读取** `GET /access-requests/{accessRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-11T12:00:00Z"` · `$["id"]` = `"subscribe-and-open-open"` · `$["started_at"]` = `"2026-08-10T12:00:00Z"`

<a id="cap-write-route-request-a83ba6bc-3131-57dd-a-59052346d0759c2ed154c3dff12eb1da0b385873a225001039ffc33e1db21ae4"></a>

## [发起专栏分成结算申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-a83ba6bc-3131-57dd-a-59052346d0759c2ed154c3dff12eb1da0b385873a225001039ffc33e1db21ae4.json)

<a id="cap-write-route-request-a83ba6bc-3131-57dd-a-59052346d0759c2ed154c3dff12eb1da0b385873a225001039ffc33e1db21ae4--interaction-fa46bc65525213cbb90138b4c80f0c1286398ed44704b42c752579c14833e07c"></a>

### 签约作者汇总8月两笔共计78元的《订阅款到账确认》并关联已付15元预付稿费凭证，提交《专栏分成结算申请》。系统按30%分成率自动核算毛分成23.40元，先抵扣15元预付款后得出盈余实付8.40元。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#pay-advance` · `sub1#paid-1` · `sub2#paid-1` · `monthly-author-royalty#request-royalty#discover`
- **关联任务** [服务端](tasks.md#implementation-task-3833bc80bdc613fc064d42b41642ec6fa223ddf35c8b02af20b28441ede1ffef) · [前端对接](tasks.md#implementation-task-a3aadbc718374de8d23a88d13b152931eea6a15b6aacead98d45d78721808d49) · [HTTP 验收](tasks.md#implementation-task-5255df614a86c6bed58ca376ff20e7d46d5595a7a90a897eb039151581aca5d6)
- **输入责任** `period_start` · `user` · `timestamp` · 必填
- **输入责任** `period_end` · `user` · `timestamp` · 必填
- **输入责任** `gross_subscription_minor` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `gross_royalty_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `advance_offset_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `net_payout_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `a83ba6bc-3131-57dd-af71-9413845ad3dd` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.id` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.started_at` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.expired_at` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.period_start` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.period_end` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.gross_subscription_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.gross_royalty_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.advance_offset_minor` · `a83ba6bc-3131-57dd-af71-9413845ad3dd.net_payout_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/gross_subscription_minor` · 停止当前操作

<a id="cap-write-route-request-a83ba6bc-3131-57dd-a-59052346d0759c2ed154c3dff12eb1da0b385873a225001039ffc33e1db21ae4--interaction-fa46bc65525213cbb90138b4c80f0c1286398ed44704b42c752579c14833e07c--75b999eb6d36b97ff147cf769bdab3cba0669f99e094d463bc283767f17345dd"></a>

#### `journey-monthly-royalty` / `monthly-author-royalty#request-royalty`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `requestRequestRoyaltySettlement` · `POST /author-creations/{contractId}/royalty-settlements`
- **入口资格** 从 `monthly-author-royalty#request-royalty#discover` 提供的当前关系 `ev:request-royalty-settlement` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#pay-advance` · `sub1#paid-1` · `sub2#paid-1` · `monthly-author-royalty#request-royalty#discover`
- **资源绑定** `contractId` 来自 `capture_40_0`
- **请求示例** `gross_subscription_minor` = `7800` · `period_end` = `"2026-08-31T23:59:59Z"` · `period_start` = `"2026-08-01T00:00:00Z"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-royalty-settlement`
- **详情读取** `GET /royalty-settlement-requests/{royaltySettlementRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.royalty-settlement-completed`
- **可读取的响应事实** `$["advance_offset_minor"]` = `1500` · `$["expired_at"]` = `"2026-09-08T09:00:00Z"` · `$["gross_royalty_minor"]` = `2340` · `$["gross_subscription_minor"]` = `7800` · `$["id"]` = `"author-onboarding-and-royalty-request-royalty"` · `$["net_payout_minor"]` = `840` · `$["period_end"]` = `"2026-08-31T23:59:59Z"` · `$["period_start"]` = `"2026-08-01T00:00:00Z"` · `$["started_at"]` = `"2026-09-01T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/gross_subscription_minor`

<a id="cap-write-route-request-a83ba6bc-3131-57dd-a-59052346d0759c2ed154c3dff12eb1da0b385873a225001039ffc33e1db21ae4--interaction-fa46bc65525213cbb90138b4c80f0c1286398ed44704b42c752579c14833e07c--129f3202be50d6a0e9b875df109225fb4ffbe72854161cfadb5379fd0287dfe8"></a>

#### `read.context-author-creation-0ad5b1432534` / `monthly-author-royalty#request-royalty`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `requestRequestRoyaltySettlement` · `POST /author-creations/{contractId}/royalty-settlements`
- **入口资格** 从 `monthly-author-royalty#request-royalty#discover` 提供的当前关系 `ev:request-royalty-settlement` 进入
- **场景前置** `author-contract-onboarding#sign-author` · `author-contract-onboarding#pay-advance` · `sub1#paid-1` · `sub2#paid-1` · `monthly-author-royalty#request-royalty#discover`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_40_0`
- **请求示例** `gross_subscription_minor` = `7800` · `period_end` = `"2026-08-31T23:59:59Z"` · `period_start` = `"2026-08-01T00:00:00Z"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-royalty-settlement`
- **详情读取** `GET /royalty-settlement-requests/{royaltySettlementRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.royalty-settlement-completed`
- **可读取的响应事实** `$["advance_offset_minor"]` = `1500` · `$["expired_at"]` = `"2026-09-08T09:00:00Z"` · `$["gross_royalty_minor"]` = `2340` · `$["gross_subscription_minor"]` = `7800` · `$["id"]` = `"author-onboarding-and-royalty-request-royalty"` · `$["net_payout_minor"]` = `840` · `$["period_end"]` = `"2026-08-31T23:59:59Z"` · `$["period_start"]` = `"2026-08-01T00:00:00Z"` · `$["started_at"]` = `"2026-09-01T09:00:00Z"`

<a id="cap-write-route-request-d2fdd125-dc52-5365-a-d21aefe6f313cf3b56b72f43b9e8485f395eaa1017121795205b14c41b67b09f"></a>

## [发起代付指令，开启一个有截止时间的履约窗口](slices/cap-write-route-request-d2fdd125-dc52-5365-a-d21aefe6f313cf3b56b72f43b9e8485f395eaa1017121795205b14c41b67b09f.json)

<a id="cap-write-route-request-d2fdd125-dc52-5365-a-d21aefe6f313cf3b56b72f43b9e8485f395eaa1017121795205b14c41b67b09f--interaction-234f0f1d29969ccca246d45dce6d037cbbc27e970c72774f914faa325d606631"></a>

### 发出

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize`
- **关联任务** [服务端](tasks.md#implementation-task-bb0f40f1dce834159629aefc0513756e881fe1b88ee981441fd715be2390db63) · [前端对接](tasks.md#implementation-task-42aa3d75209519da0b052ec2acc6dce495798ae550f5d398c1320700ede80829) · [HTTP 验收](tasks.md#implementation-task-a58b71027615029a3cb39a199775d2f74ae5b2f3c77543adecb7fe551d241dc8)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `d2fdd125-dc52-5365-ac87-3d09eee11e88` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.id` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.started_at` · `d2fdd125-dc52-5365-ac87-3d09eee11e88.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-d2fdd125-dc52-5365-a-d21aefe6f313cf3b56b72f43b9e8485f395eaa1017121795205b14c41b67b09f--interaction-234f0f1d29969ccca246d45dce6d037cbbc27e970c72774f914faa325d606631--ea4eade8a10c94bbc66236b45e953989d2b6b404404d9dfa10201860f2d88f9e"></a>

#### `journey-subscribe-third-party` / `subscribe-core/@payment-proof-slot/third-party-pay#instruct`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `requestRequestTransfer` · `POST /payment-mandates/{contractId}/transfer`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/third-party-pay#authorize` 提供的当前关系 `ev:request-transfer` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize`
- **资源绑定** `contractId` 来自 `capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-transfer`
- **详情读取** `GET /transfer-requests/{transferRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-11T10:00:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-74-68-69-72-64-2d-70-61-72-74-79-2d-70-61-79-23-69-6e-73-74-72-75-63-74"` · `$["started_at"]` = `"2026-08-10T10:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-d2fdd125-dc52-5365-a-d21aefe6f313cf3b56b72f43b9e8485f395eaa1017121795205b14c41b67b09f--interaction-234f0f1d29969ccca246d45dce6d037cbbc27e970c72774f914faa325d606631--72a106ca32da88bc1c3459f2d00be73bc2b6054f13555d8613326ec4da970841"></a>

#### `read.context-third-party-payment-193227ea7f82` / `subscribe-core/@payment-proof-slot/third-party-pay#instruct`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `requestRequestTransfer` · `POST /payment-mandates/{contractId}/transfer`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/third-party-pay#authorize` 提供的当前关系 `ev:request-transfer` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#authorize`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-transfer`
- **详情读取** `GET /transfer-requests/{transferRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-11T10:00:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-74-68-69-72-64-2d-70-61-72-74-79-2d-70-61-79-23-69-6e-73-74-72-75-63-74"` · `$["started_at"]` = `"2026-08-10T10:00:00Z"`

<a id="cap-write-route-request-e7363222-73e0-58e5-9-49ddaf311c5068d0a6c621e042df887b44d28711d231a531eb856cc815f93a4d"></a>

## [发起扣款授权申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-e7363222-73e0-58e5-9-49ddaf311c5068d0a6c621e042df887b44d28711d231a531eb856cc815f93a4d.json)

<a id="cap-write-route-request-e7363222-73e0-58e5-9-49ddaf311c5068d0a6c621e042df887b44d28711d231a531eb856cc815f93a4d--interaction-b31a1c8afb8356c8e0e284f9b6ac90744f0a2e425b5dfab786add75dfc3db628"></a>

### 提交

- **角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **业务前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate` · `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit#discover`
- **关联任务** [服务端](tasks.md#implementation-task-6054c84c0f2a88fde5d9cfd7694afa2033f3805b8550d593652ea94739098f71) · [前端对接](tasks.md#implementation-task-8676495d3981f3ea8c91275768f6bd34e00f799f877440896fdd67315bd0a37e) · [HTTP 验收](tasks.md#implementation-task-ea8171cb8683835be52f061cade59931786cf5f31b988abbd01d82d17fe86996)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `e7363222-73e0-58e5-9a8b-cb67942e1925` · `e7363222-73e0-58e5-9a8b-cb67942e1925.id` · `e7363222-73e0-58e5-9a8b-cb67942e1925.started_at` · `e7363222-73e0-58e5-9a8b-cb67942e1925.expired_at`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-e7363222-73e0-58e5-9-49ddaf311c5068d0a6c621e042df887b44d28711d231a531eb856cc815f93a4d--interaction-b31a1c8afb8356c8e0e284f9b6ac90744f0a2e425b5dfab786add75dfc3db628--8eef3dd37931171784bdff6bd1772b18d3e285f0834b1cf138e7359a4b962113"></a>

#### `journey-subscribe-third-party` / `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `requestRequestAuthorization` · `POST /payment-mandates/{contractId}/authorization`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit#discover` 提供的当前关系 `ev:request-authorization` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate` · `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit#discover`
- **资源绑定** `contractId` 来自 `capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-authorization`
- **详情读取** `GET /authorization-requests/{authorizationRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-11T10:00:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-74-68-69-72-64-2d-70-61-72-74-79-2d-70-61-79-23-61-75-74-68-6f-72-69-7a-65-2d-64-65-62-69-74"` · `$["started_at"]` = `"2026-08-10T10:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-e7363222-73e0-58e5-9-49ddaf311c5068d0a6c621e042df887b44d28711d231a531eb856cc815f93a4d--interaction-b31a1c8afb8356c8e0e284f9b6ac90744f0a2e425b5dfab786add75dfc3db628--3ed0912e67bab3c2d54c28cf63c62a764dd9bc5a6a36f0d708b06aab5306c8a0"></a>

#### `read.context-third-party-payment-193227ea7f82` / `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit`

- **执行角色** `2ab3eaa8-9965-5541-b1a1-bab842905ab8`
- **入口操作** `requestRequestAuthorization` · `POST /payment-mandates/{contractId}/authorization`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit#discover` 提供的当前关系 `ev:request-authorization` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/third-party-pay#mandate` · `subscribe-core/@payment-proof-slot/third-party-pay#authorize-debit#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-third-party_capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-authorization`
- **详情读取** `GET /authorization-requests/{authorizationRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **可读取的响应事实** `$["expired_at"]` = `"2026-08-11T10:00:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-74-68-69-72-64-2d-70-61-72-74-79-2d-70-61-79-23-61-75-74-68-6f-72-69-7a-65-2d-64-65-62-69-74"` · `$["started_at"]` = `"2026-08-10T10:00:00Z"`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b"></a>

## [发起预付账户缴存申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b.json)

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-18cecc7691ee9fc8958456b6ba47e4493cab6117581010826c2771ac8823b557"></a>

### 预付账户发行方发出100元的《预付账户缴存申请》。

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `fund-prepaid-account#open-account` · `fund-prepaid-account#request-funding#discover`
- **关联任务** [服务端](tasks.md#implementation-task-16b945d0476ea49ed2141c585d72e5dfd21955aa664247a2d319bf59a5e78b13) · [前端对接](tasks.md#implementation-task-d0dde233501628e5522c96d3c83c3956572ccfe02557e91859b15b63da866048) · [HTTP 验收](tasks.md#implementation-task-42c77e245abac2a46a705a61150e9e5a70b0fc756dff2d78b0280b8f12079148)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f02c5b12-b7f2-5803-b37d-199765e738eb` · `f02c5b12-b7f2-5803-b37d-199765e738eb.id` · `f02c5b12-b7f2-5803-b37d-199765e738eb.started_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.expired_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.amount_due_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-18cecc7691ee9fc8958456b6ba47e4493cab6117581010826c2771ac8823b557--f8da0c6f007fc8e200deaa4e92692777d0a9e21c61c26f4daeb55e6831a7cfba"></a>

#### `fund-prepaid-account#request-funding`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `requestRequestPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding`
- **入口资格** 从 `fund-prepaid-account#request-funding#discover` 提供的当前关系 `ev:request-prepaid-funding` 进入
- **场景前置** `fund-prepaid-account#open-account` · `fund-prepaid-account#request-funding#discover`
- **资源绑定** `contractId` 来自 `capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-funding`
- **详情读取** `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `10000` · `$["expired_at"]` = `"2026-08-11T08:30:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-funding"` · `$["started_at"]` = `"2026-08-10T08:30:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-18cecc7691ee9fc8958456b6ba47e4493cab6117581010826c2771ac8823b557--6261feefefcfb04ee35fa43b7a8da95c118f803c3708011b8750fc6ec9dfc2eb"></a>

#### `read.context-prepaid-account-8c94e6206e4b` / `fund-prepaid-account#request-funding`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `requestRequestPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding`
- **入口资格** 从 `fund-prepaid-account#request-funding#discover` 提供的当前关系 `ev:request-prepaid-funding` 进入
- **场景前置** `fund-prepaid-account#open-account` · `fund-prepaid-account#request-funding#discover`
- **资源绑定** `contractId` 来自 `fund-prepaid-account_capture_1_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-funding`
- **详情读取** `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `10000` · `$["expired_at"]` = `"2026-08-11T08:30:00Z"` · `$["id"]` = `"author-onboarding-and-royalty-request-funding"` · `$["started_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-482f1f2af5870f464fd231e5ff21c974f72b2ed66a2a510d0173bbb60c645949"></a>

### 预付账户发行方发出100元的《预付账户缴存申请》。

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **关联任务** [服务端](tasks.md#implementation-task-16b945d0476ea49ed2141c585d72e5dfd21955aa664247a2d319bf59a5e78b13) · [前端对接](tasks.md#implementation-task-d0dde233501628e5522c96d3c83c3956572ccfe02557e91859b15b63da866048) · [HTTP 验收](tasks.md#implementation-task-42c77e245abac2a46a705a61150e9e5a70b0fc756dff2d78b0280b8f12079148)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f02c5b12-b7f2-5803-b37d-199765e738eb` · `f02c5b12-b7f2-5803-b37d-199765e738eb.id` · `f02c5b12-b7f2-5803-b37d-199765e738eb.started_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.expired_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.amount_due_minor`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-482f1f2af5870f464fd231e5ff21c974f72b2ed66a2a510d0173bbb60c645949--69e29d29b3f6074db12dc2a70371d39844fdbb8e77a946cdc515335f5530b1f2"></a>

#### `journey-discontinued-refund` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `requestRequestPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding#discover` 提供的当前关系 `ev:request-prepaid-funding` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **资源绑定** `contractId` 来自 `capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-funding`
- **详情读取** `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `10000` · `$["expired_at"]` = `"2026-08-11T08:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-72-65-71-75-65-73-74-2d-66-75-6e-64-69-6e-67"` · `$["started_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-482f1f2af5870f464fd231e5ff21c974f72b2ed66a2a510d0173bbb60c645949--31b7ad6a3c8b2b21390ea0ead4001d17856df2b453528675243fc34b46adab9e"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `requestRequestPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding#discover` 提供的当前关系 `ev:request-prepaid-funding` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-funding`
- **详情读取** `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `10000` · `$["expired_at"]` = `"2026-08-11T08:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-72-65-71-75-65-73-74-2d-66-75-6e-64-69-6e-67"` · `$["started_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-622d19f27cb0173a48ee498a044867fd7f03914e216d1dbd26cec2b730e68372"></a>

### 预付账户发行方发出100元的《预付账户缴存申请》。

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `sub2/@payment-proof-slot/fund-prepaid-account#open-account` · `sub2/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **关联任务** [服务端](tasks.md#implementation-task-16b945d0476ea49ed2141c585d72e5dfd21955aa664247a2d319bf59a5e78b13) · [前端对接](tasks.md#implementation-task-d0dde233501628e5522c96d3c83c3956572ccfe02557e91859b15b63da866048) · [HTTP 验收](tasks.md#implementation-task-42c77e245abac2a46a705a61150e9e5a70b0fc756dff2d78b0280b8f12079148)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f02c5b12-b7f2-5803-b37d-199765e738eb` · `f02c5b12-b7f2-5803-b37d-199765e738eb.id` · `f02c5b12-b7f2-5803-b37d-199765e738eb.started_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.expired_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.amount_due_minor`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-622d19f27cb0173a48ee498a044867fd7f03914e216d1dbd26cec2b730e68372--23d39ae7f0e78e6907092e23dc6030864abc4e1193c64a4c5084b39fc2f19504"></a>

#### `journey-monthly-royalty` / `sub2/@payment-proof-slot/fund-prepaid-account#request-funding`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `requestRequestPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding`
- **入口资格** 从 `sub2/@payment-proof-slot/fund-prepaid-account#request-funding#discover` 提供的当前关系 `ev:request-prepaid-funding` 进入
- **场景前置** `sub2/@payment-proof-slot/fund-prepaid-account#open-account` · `sub2/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **资源绑定** `contractId` 来自 `capture_26_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-funding`
- **详情读取** `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `10000` · `$["expired_at"]` = `"2026-08-11T08:30:00Z"` · `$["id"]` = `"story-73-75-62-32-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-72-65-71-75-65-73-74-2d-66-75-6e-64-69-6e-67"` · `$["started_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-622d19f27cb0173a48ee498a044867fd7f03914e216d1dbd26cec2b730e68372--806008d8872d4c76495923827f1b13b7ee45a0dcba9b842cfa970f7dcc033e6f"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub2/@payment-proof-slot/fund-prepaid-account#request-funding`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `requestRequestPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding`
- **入口资格** 从 `sub2/@payment-proof-slot/fund-prepaid-account#request-funding#discover` 提供的当前关系 `ev:request-prepaid-funding` 进入
- **场景前置** `sub2/@payment-proof-slot/fund-prepaid-account#open-account` · `sub2/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_26_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-funding`
- **详情读取** `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `10000` · `$["expired_at"]` = `"2026-08-11T08:30:00Z"` · `$["id"]` = `"story-73-75-62-32-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-72-65-71-75-65-73-74-2d-66-75-6e-64-69-6e-67"` · `$["started_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-c61c873550bf9068d0fa048633febbd3d92c7199ff295a2bcefa114ae0a3c415"></a>

### 预付账户发行方发出100元的《预付账户缴存申请》。

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **关联任务** [服务端](tasks.md#implementation-task-16b945d0476ea49ed2141c585d72e5dfd21955aa664247a2d319bf59a5e78b13) · [前端对接](tasks.md#implementation-task-d0dde233501628e5522c96d3c83c3956572ccfe02557e91859b15b63da866048) · [HTTP 验收](tasks.md#implementation-task-42c77e245abac2a46a705a61150e9e5a70b0fc756dff2d78b0280b8f12079148)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f02c5b12-b7f2-5803-b37d-199765e738eb` · `f02c5b12-b7f2-5803-b37d-199765e738eb.id` · `f02c5b12-b7f2-5803-b37d-199765e738eb.started_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.expired_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.amount_due_minor`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-c61c873550bf9068d0fa048633febbd3d92c7199ff295a2bcefa114ae0a3c415--437011cdfce9f4e41a041f783ddf085621197ed2bc950550331c0f5ad0a61a85"></a>

#### `journey-subscribe-prepaid` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `requestRequestPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding#discover` 提供的当前关系 `ev:request-prepaid-funding` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **资源绑定** `contractId` 来自 `capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-funding`
- **详情读取** `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `10000` · `$["expired_at"]` = `"2026-08-11T08:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-72-65-71-75-65-73-74-2d-66-75-6e-64-69-6e-67"` · `$["started_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-c61c873550bf9068d0fa048633febbd3d92c7199ff295a2bcefa114ae0a3c415--271e2f06951a617caaf8e7ae690d4e48fce45eccd0e5a7d84d98c061d13b1578"></a>

#### `read.context-content-subscription-7a9541634335` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `requestRequestPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding#discover` 提供的当前关系 `ev:request-prepaid-funding` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-funding`
- **详情读取** `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `10000` · `$["expired_at"]` = `"2026-08-11T08:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-72-65-71-75-65-73-74-2d-66-75-6e-64-69-6e-67"` · `$["started_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-c61c873550bf9068d0fa048633febbd3d92c7199ff295a2bcefa114ae0a3c415--8d08c1e6c3b6bdd66b76db578f6d7fe3167912260826b657c6f6a7ee2a4b3b29"></a>

#### `read.context-prepaid-account-7a9541634335` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `requestRequestPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding`
- **入口资格** 从 `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding#discover` 提供的当前关系 `ev:request-prepaid-funding` 进入
- **场景前置** `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account` · `subscribe-core/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **资源绑定** `contractId` 来自 `journey-subscribe-prepaid_capture_7_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-funding`
- **详情读取** `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `10000` · `$["expired_at"]` = `"2026-08-11T08:30:00Z"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-72-65-71-75-65-73-74-2d-66-75-6e-64-69-6e-67"` · `$["started_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-e45c9c2232dcaa4fdc14a5d7b920aa597be3af8ba3f2e7a4ded1a051f0e9644e"></a>

### 预付账户发行方发出100元的《预付账户缴存申请》。

- **角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **业务前置** `sub1/@payment-proof-slot/fund-prepaid-account#open-account` · `sub1/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **关联任务** [服务端](tasks.md#implementation-task-16b945d0476ea49ed2141c585d72e5dfd21955aa664247a2d319bf59a5e78b13) · [前端对接](tasks.md#implementation-task-d0dde233501628e5522c96d3c83c3956572ccfe02557e91859b15b63da866048) · [HTTP 验收](tasks.md#implementation-task-42c77e245abac2a46a705a61150e9e5a70b0fc756dff2d78b0280b8f12079148)
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `amount_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f02c5b12-b7f2-5803-b37d-199765e738eb` · `f02c5b12-b7f2-5803-b37d-199765e738eb.id` · `f02c5b12-b7f2-5803-b37d-199765e738eb.started_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.expired_at` · `f02c5b12-b7f2-5803-b37d-199765e738eb.amount_due_minor`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-e45c9c2232dcaa4fdc14a5d7b920aa597be3af8ba3f2e7a4ded1a051f0e9644e--93ab77fac903563db75a56ec3aa5faf34294c93b788a9ecff13863a7205fcb31"></a>

#### `journey-monthly-royalty` / `sub1/@payment-proof-slot/fund-prepaid-account#request-funding`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `requestRequestPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding`
- **入口资格** 从 `sub1/@payment-proof-slot/fund-prepaid-account#request-funding#discover` 提供的当前关系 `ev:request-prepaid-funding` 进入
- **场景前置** `sub1/@payment-proof-slot/fund-prepaid-account#open-account` · `sub1/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **资源绑定** `contractId` 来自 `capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-funding`
- **详情读取** `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `10000` · `$["expired_at"]` = `"2026-08-11T08:30:00Z"` · `$["id"]` = `"story-73-75-62-31-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-72-65-71-75-65-73-74-2d-66-75-6e-64-69-6e-67"` · `$["started_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-route-request-f02c5b12-b7f2-5803-b-3c660be88d6e4522cfa46dfa27083c70edd3891c1faaa14ad4352c374865fd2b--interaction-e45c9c2232dcaa4fdc14a5d7b920aa597be3af8ba3f2e7a4ded1a051f0e9644e--56896c0d10aedbd0a45620a2c24b96a12ce2a0661694ebb4a49acf4d14c186d3"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub1/@payment-proof-slot/fund-prepaid-account#request-funding`

- **执行角色** `b6dce689-1812-5587-91fb-5e8f6539b7e1`
- **入口操作** `requestRequestPrepaidFunding` · `POST /prepaid-accounts/{contractId}/prepaid-funding`
- **入口资格** 从 `sub1/@payment-proof-slot/fund-prepaid-account#request-funding#discover` 提供的当前关系 `ev:request-prepaid-funding` 进入
- **场景前置** `sub1/@payment-proof-slot/fund-prepaid-account#open-account` · `sub1/@payment-proof-slot/fund-prepaid-account#request-funding#discover`
- **资源绑定** `contractId` 来自 `journey-monthly-royalty_capture_10_0`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-prepaid-funding`
- **详情读取** `GET /prepaid-funding-requests/{prepaidFundingRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.prepaid-funding-completed`
- **可读取的响应事实** `$["amount_due_minor"]` = `10000` · `$["expired_at"]` = `"2026-08-11T08:30:00Z"` · `$["id"]` = `"story-73-75-62-31-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-72-65-71-75-65-73-74-2d-66-75-6e-64-69-6e-67"` · `$["started_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-route-request-f7a25ae1-f192-5c1d-8-414dbbc7f513ef608192286c11a7e1c3b9c6d48b7c312cca5075361819026d9b"></a>

## [发起编辑季度目标申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-f7a25ae1-f192-5c1d-8-414dbbc7f513ef608192286c11a7e1c3b9c6d48b7c312cca5075361819026d9b.json)

<a id="cap-write-route-request-f7a25ae1-f192-5c1d-8-414dbbc7f513ef608192286c11a7e1c3b9c6d48b7c312cca5075361819026d9b--interaction-8b3d44318bd84269de7bc4820269cad17c0ea61ec272a7ef5b6912f0ff841eb4"></a>

### 负责专栏编辑参考《专栏立项评审凭证》调整计划，向内容主编重新提交《编辑季度目标申请》。修订后的季度目标为上线12章。

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#agree-performance` · `editorial-manuscript-delivery#register-column`
- **关联任务** [服务端](tasks.md#implementation-task-1b2a58790140d9650c9f960fdd6b14c82d316d763f8949872b7ae55d64a0490f) · [前端对接](tasks.md#implementation-task-eb7c9e39c12e9b68892ead104b5cf2611156a5f320d96b63f0c2cd46c6399ab5) · [HTTP 验收](tasks.md#implementation-task-9d3806cf5ba32f2f71bd273dedb99cca38dfb83a76bc739ff082b70df6d17425)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `target_launched_chapters` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f7a25ae1-f192-5c1d-8968-8a2cde8b8131` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.id` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.started_at` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.expired_at` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.column_id` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.target_launched_chapters`

<a id="cap-write-route-request-f7a25ae1-f192-5c1d-8-414dbbc7f513ef608192286c11a7e1c3b9c6d48b7c312cca5075361819026d9b--interaction-8b3d44318bd84269de7bc4820269cad17c0ea61ec272a7ef5b6912f0ff841eb4--48fa5d6938c070d0d9f7fccae6d386f363ac86eecb0fd40a96b14145ffc94b04"></a>

#### `editor-goal-and-weekly-review#goal-2`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `requestRequestEditorialGoal` · `POST /editor-performances/{contractId}/editorial-goals`
- **入口资格** 从 `editor-goal-and-weekly-review#agree-performance` 提供的当前关系 `ev:request-editorial-goal` 进入
- **场景前置** `editor-goal-and-weekly-review#agree-performance` · `editorial-manuscript-delivery#register-column`
- **资源绑定** `contractId` 来自 `capture_16_0`
- **请求示例** `column_id` = `"column-cloud-native"` · `target_launched_chapters` = `12`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-editorial-goal`
- **详情读取** `GET /editorial-goal-requests/{editorialGoalRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.editorial-goal-approved`
- **可读取的响应事实** `$["column_id"]` = `"column-cloud-native"` · `$["expired_at"]` = `"2026-08-04T15:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-goal-2"` · `$["started_at"]` = `"2026-08-01T15:00:00Z"` · `$["target_launched_chapters"]` = `12`

<a id="cap-write-route-request-f7a25ae1-f192-5c1d-8-414dbbc7f513ef608192286c11a7e1c3b9c6d48b7c312cca5075361819026d9b--interaction-8b3d44318bd84269de7bc4820269cad17c0ea61ec272a7ef5b6912f0ff841eb4--32cb30b061bc698fc0da80785631e24daab41c2c3e507bd6467196dddf1d093e"></a>

#### `read.context-editor-performance-8f69828a9eba` / `editor-goal-and-weekly-review#goal-2`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `requestRequestEditorialGoal` · `POST /editor-performances/{contractId}/editorial-goals`
- **入口资格** 从 `editor-goal-and-weekly-review#agree-performance` 提供的当前关系 `ev:request-editorial-goal` 进入
- **场景前置** `editor-goal-and-weekly-review#agree-performance` · `editorial-manuscript-delivery#register-column`
- **资源绑定** `contractId` 来自 `editor-goal-and-weekly-review_capture_16_0`
- **请求示例** `column_id` = `"column-cloud-native"` · `target_launched_chapters` = `12`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-editorial-goal`
- **详情读取** `GET /editorial-goal-requests/{editorialGoalRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.editorial-goal-approved`
- **可读取的响应事实** `$["column_id"]` = `"column-cloud-native"` · `$["expired_at"]` = `"2026-08-04T15:00:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-goal-2"` · `$["started_at"]` = `"2026-08-01T15:00:00Z"` · `$["target_launched_chapters"]` = `12`

<a id="cap-write-route-request-f7a25ae1-f192-5c1d-8-414dbbc7f513ef608192286c11a7e1c3b9c6d48b7c312cca5075361819026d9b--interaction-b7565acbfa9685acbd04160159915bcfc2fa1b9d63c365bee63a195f6d32592a"></a>

### 负责专栏编辑参考《专栏立项评审凭证》，向内容主编提交首份《编辑季度目标申请》。申请列明云原生工程实践专栏本季度上线24章的目标。

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **业务前置** `editor-goal-and-weekly-review#agree-performance` · `editorial-manuscript-delivery#register-column`
- **关联任务** [服务端](tasks.md#implementation-task-1b2a58790140d9650c9f960fdd6b14c82d316d763f8949872b7ae55d64a0490f) · [前端对接](tasks.md#implementation-task-eb7c9e39c12e9b68892ead104b5cf2611156a5f320d96b63f0c2cd46c6399ab5) · [HTTP 验收](tasks.md#implementation-task-9d3806cf5ba32f2f71bd273dedb99cca38dfb83a76bc739ff082b70df6d17425)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `target_launched_chapters` · `user` · `int` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `f7a25ae1-f192-5c1d-8968-8a2cde8b8131` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.id` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.started_at` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.expired_at` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.column_id` · `f7a25ae1-f192-5c1d-8968-8a2cde8b8131.target_launched_chapters`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/column_id` · 停止当前操作

<a id="cap-write-route-request-f7a25ae1-f192-5c1d-8-414dbbc7f513ef608192286c11a7e1c3b9c6d48b7c312cca5075361819026d9b--interaction-b7565acbfa9685acbd04160159915bcfc2fa1b9d63c365bee63a195f6d32592a--053413858b65fda702d87befd40247fae03a7f54636dd5584c69a0ee064fbc6b"></a>

#### `editor-goal-and-weekly-review#goal-1`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `requestRequestEditorialGoal` · `POST /editor-performances/{contractId}/editorial-goals`
- **入口资格** 从 `editor-goal-and-weekly-review#agree-performance` 提供的当前关系 `ev:request-editorial-goal` 进入
- **场景前置** `editor-goal-and-weekly-review#agree-performance` · `editorial-manuscript-delivery#register-column`
- **资源绑定** `contractId` 来自 `capture_16_0`
- **请求示例** `column_id` = `"column-cloud-native"` · `target_launched_chapters` = `24`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-editorial-goal`
- **详情读取** `GET /editorial-goal-requests/{editorialGoalRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.editorial-goal-approved`
- **可读取的响应事实** `$["column_id"]` = `"column-cloud-native"` · `$["expired_at"]` = `"2026-08-04T10:30:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-goal-1"` · `$["started_at"]` = `"2026-08-01T10:30:00Z"` · `$["target_launched_chapters"]` = `24`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/column_id`

<a id="cap-write-route-request-f7a25ae1-f192-5c1d-8-414dbbc7f513ef608192286c11a7e1c3b9c6d48b7c312cca5075361819026d9b--interaction-b7565acbfa9685acbd04160159915bcfc2fa1b9d63c365bee63a195f6d32592a--74a88b662d89584088906a2b4d52e8ac15d2c345dce9960f336997d6da9d009e"></a>

#### `read.context-editor-performance-8f69828a9eba` / `editor-goal-and-weekly-review#goal-1`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `requestRequestEditorialGoal` · `POST /editor-performances/{contractId}/editorial-goals`
- **入口资格** 从 `editor-goal-and-weekly-review#agree-performance` 提供的当前关系 `ev:request-editorial-goal` 进入
- **场景前置** `editor-goal-and-weekly-review#agree-performance` · `editorial-manuscript-delivery#register-column`
- **资源绑定** `contractId` 来自 `editor-goal-and-weekly-review_capture_16_0`
- **请求示例** `column_id` = `"column-cloud-native"` · `target_launched_chapters` = `24`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract` · `ev:subject`
- **响应中不可用的关系** `ev:confirm-editorial-goal`
- **详情读取** `GET /editorial-goal-requests/{editorialGoalRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `completed` · `on_emit` · `rule.editorial-goal-approved`
- **可读取的响应事实** `$["column_id"]` = `"column-cloud-native"` · `$["expired_at"]` = `"2026-08-04T10:30:00Z"` · `$["id"]` = `"editor-goal-and-weekly-review-goal-1"` · `$["started_at"]` = `"2026-08-01T10:30:00Z"` · `$["target_launched_chapters"]` = `24`

<a id="cap-write-route-request-fb07aa2d-a591-5520-b-03bc7d367b7ba7c708969f0d75f452bf0d6196c21614bdda51a63d22d9ac0afa"></a>

## [发起专栏断更退款申请，开启一个有截止时间的履约窗口](slices/cap-write-route-request-fb07aa2d-a591-5520-b-03bc7d367b7ba7c708969f0d75f452bf0d6196c21614bdda51a63d22d9ac0afa.json)

<a id="cap-write-route-request-fb07aa2d-a591-5520-b-03bc7d367b7ba7c708969f0d75f452bf0d6196c21614bdda51a63d22d9ac0afa--interaction-0f7efa81f897f526b36fe6c7554c4b282928d3a8eb3e8139e761e8ae9a731110"></a>

### 专栏因断更下架后，订阅方向内容提供方提交《专栏断更退款申请》，依据原《订阅款到账确认》请求全额退还39元。退款申请自发起起7天内有效。

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#subscribe-1` · `subscribe-core#paid-1` · `author-breach-penalty#breach-penalty-paid`
- **关联任务** [服务端](tasks.md#implementation-task-8ca21429d164650bf49129c008805605eab5c323527456ffa3761bfe801674c9) · [前端对接](tasks.md#implementation-task-aabf33829e1790635311a168d34b53f8147a8801da1183768c3b9290c531ae51) · [HTTP 验收](tasks.md#implementation-task-988e3c88a0c1f9525c23e7ea3a3da8529d616be79777f31062d17f079f359417)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `payment_confirmation_id` · `user` · `id` · 必填
- **输入责任** `reason` · `user` · `string` · 必填
- **输入责任** `expired_at` · `service` · `timestamp` · 禁填 · derived
- **输入责任** `refund_due_minor` · `service` · `int` · 禁填 · derived
- **输入责任** `started_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `fb07aa2d-a591-5520-b192-6e3d8ecc04ef` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.started_at` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.expired_at` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.column_id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.payment_confirmation_id` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.refund_due_minor` · `fb07aa2d-a591-5520-b192-6e3d8ecc04ef.reason`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/column_id` · 停止当前操作
- **失败与恢复** state.duplicate\_singleton · 停止当前操作

<a id="cap-write-route-request-fb07aa2d-a591-5520-b-03bc7d367b7ba7c708969f0d75f452bf0d6196c21614bdda51a63d22d9ac0afa--interaction-0f7efa81f897f526b36fe6c7554c4b282928d3a8eb3e8139e761e8ae9a731110--8bf15e9ccb3a8f9db20d2efea085564a88c9ce7aabc2b7fb44297001d67be792"></a>

#### `journey-discontinued-refund` / `reader-discontinued-refund#request-refund`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `requestRequestDiscontinuationRefund` · `POST /subscriptions/{contractId}/discontinuation-refund`
- **入口资格** 从 `subscribe-core#subscribe-1` 提供的当前关系 `ev:request-discontinuation-refund` 进入
- **场景前置** `subscribe-core#subscribe-1` · `subscribe-core#paid-1` · `author-breach-penalty#breach-penalty-paid`
- **资源绑定** `contractId` 来自 `capture_4_0`
- **请求示例** `column_id` = `"column-system-design"` · `payment_confirmation_id` = `"author-onboarding-and-royalty-paid-1"` · `reason` = `"作者交稿超期触发专栏断更下架"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-discontinuation-refund`
- **详情读取** `GET /discontinuation-refund-requests/{discontinuationRefundRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.discontinuation-refund-breach` · `open` → `completed` · `on_emit` · `rule.discontinuation-refund-completed`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["expired_at"]` = `"2026-09-05T10:00:00Z"` · `$["id"]` = `"column-discontinued-refund-request-refund"` · `$["payment_confirmation_id"]` = `"author-onboarding-and-royalty-paid-1"` · `$["reason"]` = `"作者交稿超期触发专栏断更下架"` · `$["refund_due_minor"]` = `3900` · `$["started_at"]` = `"2026-08-29T10:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/expired_at` · `HTTP 422` `input.invalid` `/column_id` · `HTTP 409` `state.conflict`

<a id="cap-write-route-request-fb07aa2d-a591-5520-b-03bc7d367b7ba7c708969f0d75f452bf0d6196c21614bdda51a63d22d9ac0afa--interaction-0f7efa81f897f526b36fe6c7554c4b282928d3a8eb3e8139e761e8ae9a731110--9b43a2829e9b2e8d9f5332fa5427ce5a9ff795f1888341c47222ae89726a1afd"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `reader-discontinued-refund#request-refund`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `requestRequestDiscontinuationRefund` · `POST /subscriptions/{contractId}/discontinuation-refund`
- **入口资格** 从 `subscribe-core#subscribe-1` 提供的当前关系 `ev:request-discontinuation-refund` 进入
- **场景前置** `subscribe-core#subscribe-1` · `subscribe-core#paid-1` · `author-breach-penalty#breach-penalty-paid`
- **资源绑定** `contractId` 来自 `journey-discontinued-refund_capture_4_0`
- **请求示例** `column_id` = `"column-system-design"` · `payment_confirmation_id` = `"author-onboarding-and-royalty-paid-1"` · `reason` = `"作者交稿超期触发专栏断更下架"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `ev:contract`
- **响应中不可用的关系** `ev:confirm-discontinuation-refund`
- **详情读取** `GET /discontinuation-refund-requests/{discontinuationRefundRequestId}`
- **初始及终止状态** `requestState` · `open` · `completed` · `breached`
- **状态变化** `open` → `breached` · `on_deadline` · `rule.discontinuation-refund-breach` · `open` → `completed` · `on_emit` · `rule.discontinuation-refund-completed`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["expired_at"]` = `"2026-09-05T10:00:00Z"` · `$["id"]` = `"column-discontinued-refund-request-refund"` · `$["payment_confirmation_id"]` = `"author-onboarding-and-royalty-paid-1"` · `$["reason"]` = `"作者交稿超期触发专栏断更下架"` · `$["refund_due_minor"]` = `3900` · `$["started_at"]` = `"2026-08-29T10:00:00Z"`

<a id="cap-write-route-update-0e43e05e-5301-50e7-b5-dc4acf005edba03cf2d6594766b717e6317be9f56012976f2579b90bcbf4330a"></a>

## [更新专栏](slices/cap-write-route-update-0e43e05e-5301-50e7-b5-dc4acf005edba03cf2d6594766b717e6317be9f56012976f2579b90bcbf4330a.json)

<a id="cap-write-route-update-0e43e05e-5301-50e7-b5-dc4acf005edba03cf2d6594766b717e6317be9f56012976f2579b90bcbf4330a--interaction-f7471cbbb8f39aa279e1452dcef047860c04af45bc71607420912546984211c7"></a>

### 更新专栏

- **角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **业务前置** `column-lifecycle#draft` · `column-lifecycle#delete-chapter` · `column-lifecycle#publish-discover`
- **关联任务** [服务端](tasks.md#implementation-task-8e3833ad4c20a78cf333a8c89b0baa261d2904a4ec1eb1e118667df43440fbe4) · [前端对接](tasks.md#implementation-task-0bdc5f26479defb6601c327a14f85e7e048cc2bc9fdd389042acb49a132c4b2c) · [HTTP 验收](tasks.md#implementation-task-237c82435c7ba45ac2ea11995348b5562b9550c722b06104ce6c1b10b36150c9)
- **输入责任** `title` · `user` · `string` · 选填
- **输入责任** `planned_chapters` · `user` · `int` · 选填
- **输入责任** `status` · `user` · `string` · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `0e43e05e-5301-50e7-b5d0-71023d7ae18a` · `0e43e05e-5301-50e7-b5d0-71023d7ae18a.id` · `0e43e05e-5301-50e7-b5d0-71023d7ae18a.title` · `0e43e05e-5301-50e7-b5d0-71023d7ae18a.planned_chapters` · `0e43e05e-5301-50e7-b5d0-71023d7ae18a.status`
- **失败与恢复** domain.before\_write · 停止当前操作
- **失败与恢复** domain.on\_write · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-update-0e43e05e-5301-50e7-b5-dc4acf005edba03cf2d6594766b717e6317be9f56012976f2579b90bcbf4330a--interaction-f7471cbbb8f39aa279e1452dcef047860c04af45bc71607420912546984211c7--5a6bb1b09997920dfaf1982949af492614f0ad01ca9835d1446859eb54e654a4"></a>

#### `column-lifecycle#publish`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `updateThingColumn` · `PATCH /publishers/{publisherId}/columns/{columnId}`
- **入口资格** 从 `column-lifecycle#publish-discover` 提供的当前关系 `ev:update-column` 进入
- **场景前置** `column-lifecycle#draft` · `column-lifecycle#delete-chapter` · `column-lifecycle#publish-discover`
- **资源绑定** `columnId` 来自 `domain_column-lifecycle#draft` · `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#publish-discover` 的当前版本
- **请求示例** `status` = `"published"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}`
- **可读取的响应事实** `$["id"]` = `"thing.column-2"` · `$["planned_chapters"]` = `30` · `$["status"]` = `"published"` · `$["title"]` = `"系统设计内功"`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 409` `guard.rejected` · `HTTP 409` `invariant.violated` · `HTTP 422` `input.forbiddenField` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-update-0e43e05e-5301-50e7-b5-dc4acf005edba03cf2d6594766b717e6317be9f56012976f2579b90bcbf4330a--interaction-f7471cbbb8f39aa279e1452dcef047860c04af45bc71607420912546984211c7--1a4e5522029aa241b4a1b45aef6fc6cd6f9b9ef4d315a43777b93ed3dca5f61a"></a>

#### `journey-subscribe-third-party` / `column-lifecycle#publish`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `updateThingColumn` · `PATCH /publishers/{publisherId}/columns/{columnId}`
- **入口资格** 从 `column-lifecycle#publish-discover` 提供的当前关系 `ev:update-column` 进入
- **场景前置** `column-lifecycle#draft` · `column-lifecycle#delete-chapter` · `column-lifecycle#publish-discover`
- **资源绑定** `columnId` 来自 `domain_column-lifecycle#draft` · `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#publish-discover` 的当前版本
- **请求示例** `status` = `"published"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}`
- **可读取的响应事实** `$["id"]` = `"column-system-design"` · `$["planned_chapters"]` = `30` · `$["status"]` = `"published"` · `$["title"]` = `"系统设计内功"`

<a id="cap-write-route-update-0e43e05e-5301-50e7-b5-dc4acf005edba03cf2d6594766b717e6317be9f56012976f2579b90bcbf4330a--interaction-f7471cbbb8f39aa279e1452dcef047860c04af45bc71607420912546984211c7--ce383a27ed91ac0e239140b17f4f06239ce74b582708cf8d8ddee7150ee352e9"></a>

#### `read.context-third-party-payment-193227ea7f82` / `column-lifecycle#publish`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `updateThingColumn` · `PATCH /publishers/{publisherId}/columns/{columnId}`
- **入口资格** 从 `column-lifecycle#publish-discover` 提供的当前关系 `ev:update-column` 进入
- **场景前置** `column-lifecycle#draft` · `column-lifecycle#delete-chapter` · `column-lifecycle#publish-discover`
- **资源绑定** `columnId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#draft` · `publisherId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#publish-discover` 的当前版本
- **请求示例** `status` = `"published"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}`
- **可读取的响应事实** `$["id"]` = `"column-system-design"` · `$["planned_chapters"]` = `30` · `$["status"]` = `"published"` · `$["title"]` = `"系统设计内功"`

<a id="cap-write-route-update-1cf8db91-ce91-5b3e-99-ed60eea5995a01f08157c1458ab2ca4b8350908a1f51d878d4a2008e7fa1a50b"></a>

## [更新章节](slices/cap-write-route-update-1cf8db91-ce91-5b3e-99-ed60eea5995a01f08157c1458ab2ca4b8350908a1f51d878d4a2008e7fa1a50b.json)

<a id="cap-write-route-update-1cf8db91-ce91-5b3e-99-ed60eea5995a01f08157c1458ab2ca4b8350908a1f51d878d4a2008e7fa1a50b--interaction-38b8c4e0342ed71e282a42d133a686a3f55aa8553c8eb69075ad3575e371f780"></a>

### 更新章节

- **角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **业务前置** `column-lifecycle#chapter` · `column-lifecycle#chapter-temp` · `column-lifecycle#update-chapter-discover`
- **关联任务** [服务端](tasks.md#implementation-task-4aadda7f15dfbb8d36676733ba3cad4bd79cf02b3c7f03e81b4b65e2c08a3fcd) · [前端对接](tasks.md#implementation-task-773eeb9ef1ece80f7c671708becbe6b875acb4085fa279b43807b03752bc98d5) · [HTTP 验收](tasks.md#implementation-task-5b6b80859610ac40b0d67b0f5c53d9025bdee3e48496f11b434f506701b15331)
- **输入责任** `title` · `user` · `string` · 选填
- **输入责任** `summary` · `user` · `string` · 选填
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **输入责任** `chapter_code` · `service` · `string` · 禁填 · service-value
- **成功结果** `1cf8db91-ce91-5b3e-9972-f491fb8b9e31` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.id` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.title` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.chapter_code` · `1cf8db91-ce91-5b3e-9972-f491fb8b9e31.summary`
- **失败与恢复** domain.before\_write · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** request.preconditionFailed · 停止当前操作
- **失败与恢复** auth.unauthenticated · 停止当前操作

<a id="cap-write-route-update-1cf8db91-ce91-5b3e-99-ed60eea5995a01f08157c1458ab2ca4b8350908a1f51d878d4a2008e7fa1a50b--interaction-38b8c4e0342ed71e282a42d133a686a3f55aa8553c8eb69075ad3575e371f780--75b5987bce9603160b1ef23c18cc7853a630e70fab984ccf9a0f5c892cd82a34"></a>

#### `column-lifecycle#update-chapter`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `updateThingChapter` · `PATCH /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **入口资格** 从 `column-lifecycle#update-chapter-discover` 提供的当前关系 `ev:update-chapter` 进入
- **场景前置** `column-lifecycle#chapter` · `column-lifecycle#chapter-temp` · `column-lifecycle#update-chapter-discover`
- **资源绑定** `chapterId` 来自 `domain_column-lifecycle#chapter` · `columnId` 来自 `domain_column-lifecycle#draft` · `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#update-chapter-discover` 的当前版本
- **请求示例** `summary` = `"已复核提纲"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **可读取的响应事实** `$["chapter_code"]` = `"SD-01"` · `$["id"]` = `"thing.chapter-3"` · `$["summary"]` = `"已复核提纲"` · `$["title"]` = `"第 1 讲：业务建模起点"`
- **拒绝条件** `HTTP 403` `role.forbidden` · `HTTP 404` `resource.missing` · `HTTP 409` `guard.rejected` · `HTTP 422` `input.forbiddenField` · `HTTP 412` `request.preconditionFailed` · `HTTP 401` `auth.unauthenticated`

<a id="cap-write-route-update-1cf8db91-ce91-5b3e-99-ed60eea5995a01f08157c1458ab2ca4b8350908a1f51d878d4a2008e7fa1a50b--interaction-38b8c4e0342ed71e282a42d133a686a3f55aa8553c8eb69075ad3575e371f780--3e57a4888d700e5b9cf0707fbe0dce2dfbab24e7b7d38cc1102cc3a151d0b473"></a>

#### `journey-subscribe-third-party` / `column-lifecycle#update-chapter`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `updateThingChapter` · `PATCH /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **入口资格** 从 `column-lifecycle#update-chapter-discover` 提供的当前关系 `ev:update-chapter` 进入
- **场景前置** `column-lifecycle#chapter` · `column-lifecycle#chapter-temp` · `column-lifecycle#update-chapter-discover`
- **资源绑定** `chapterId` 来自 `domain_column-lifecycle#chapter` · `columnId` 来自 `domain_column-lifecycle#draft` · `publisherId` 来自 `domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#update-chapter-discover` 的当前版本
- **请求示例** `summary` = `"已复核提纲"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **可读取的响应事实** `$["chapter_code"]` = `"SD-01"` · `$["id"]` = `"chapter-sd-01"` · `$["summary"]` = `"已复核提纲"` · `$["title"]` = `"第 1 讲：业务建模起点"`

<a id="cap-write-route-update-1cf8db91-ce91-5b3e-99-ed60eea5995a01f08157c1458ab2ca4b8350908a1f51d878d4a2008e7fa1a50b--interaction-38b8c4e0342ed71e282a42d133a686a3f55aa8553c8eb69075ad3575e371f780--06cb3663c53091df48e16f7493f92aca601f1439047e36124e8ddfc1003c2db2"></a>

#### `read.context-third-party-payment-193227ea7f82` / `column-lifecycle#update-chapter`

- **执行角色** `1bf0e138-6298-5481-a350-8c56514e66da`
- **入口操作** `updateThingChapter` · `PATCH /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **入口资格** 从 `column-lifecycle#update-chapter-discover` 提供的当前关系 `ev:update-chapter` 进入
- **场景前置** `column-lifecycle#chapter` · `column-lifecycle#chapter-temp` · `column-lifecycle#update-chapter-discover`
- **资源绑定** `chapterId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#chapter` · `columnId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#draft` · `publisherId` 来自 `journey-subscribe-third-party_domain_column-lifecycle#publisher`
- **实例版本** 使用 `column-lifecycle#update-chapter-discover` 的当前版本
- **请求示例** `summary` = `"已复核提纲"`
- **响应状态** `200`
- **响应提供的关系** `self`
- **详情读取** `GET /publishers/{publisherId}/columns/{columnId}/chapters/{chapterId}`
- **可读取的响应事实** `$["chapter_code"]` = `"SD-01"` · `$["id"]` = `"chapter-sd-01"` · `$["summary"]` = `"已复核提纲"` · `$["title"]` = `"第 1 讲：业务建模起点"`

<a id="cap-write-sign-33aba223-16cb-5551-95e3-9a765-b08946e8bfe3f845928d46e0007fc3b85966876e3b163d7bd22073158b3ce256"></a>

## [签署代付委托书，双方权责自此成立](slices/cap-write-sign-33aba223-16cb-5551-95e3-9a765-b08946e8bfe3f845928d46e0007fc3b85966876e3b163d7bd22073158b3ce256.json)

<a id="cap-write-sign-33aba223-16cb-5551-95e3-9a765-b08946e8bfe3f845928d46e0007fc3b85966876e3b163d7bd22073158b3ce256--interaction-2c55b1a4b0faf49918ea440bbc28783589da8c15afe15e89e508717d5c0e93c1"></a>

### 签署

- **角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **业务前置** `subscribe-core#bill-1`
- **关联任务** [服务端](tasks.md#implementation-task-6f3f121860400dd9da6bcbe1aa1151b5a5f7321b8b5891d0bd3ca1ee6b1e4ade) · [前端对接](tasks.md#implementation-task-380b92655c4c5b29a099a9dd77c974853063f47b578915d9948694a2dd067fb3) · [HTTP 验收](tasks.md#implementation-task-cd5dd9ccc8d00c1c5e88c7a6357855cd79ab07b7e8cb8d7799e586a179ca423b)
- **输入责任** `bill_id` · `user` · `id` · 必填
- **输入责任** `amount_minor` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `33aba223-16cb-5551-95e3-9a7657fe9036` · `33aba223-16cb-5551-95e3-9a7657fe9036.id` · `33aba223-16cb-5551-95e3-9a7657fe9036.signed_at` · `33aba223-16cb-5551-95e3-9a7657fe9036.bill_id` · `33aba223-16cb-5551-95e3-9a7657fe9036.amount_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/amount_minor` · 停止当前操作

<a id="cap-write-sign-33aba223-16cb-5551-95e3-9a765-b08946e8bfe3f845928d46e0007fc3b85966876e3b163d7bd22073158b3ce256--interaction-2c55b1a4b0faf49918ea440bbc28783589da8c15afe15e89e508717d5c0e93c1--e18c72c825d098a1bec15dcc2d97fe4b1bbf7c47568b629922b41efbc115731a"></a>

#### `journey-subscribe-third-party` / `subscribe-core/@payment-proof-slot/third-party-pay#mandate`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `signContractPaymentMandate` · `POST /payment-mandates`
- **场景前置** `subscribe-core#bill-1`
- **请求示例** `amount_minor` = `3900` · `bill_id` = `"author-onboarding-and-royalty-bill-1"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:request-transfer`
- **响应中不可用的关系** `ev:request-authorization`
- **详情读取** `GET /payment-mandates/{contractId}`
- **可读取的响应事实** `$["amount_minor"]` = `3900` · `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-74-68-69-72-64-2d-70-61-72-74-79-2d-70-61-79-23-6d-61-6e-64-61-74-65"` · `$["signed_at"]` = `"2026-08-10T10:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/signed_at` · `HTTP 422` `input.invalid` `/amount_minor`

<a id="cap-write-sign-33aba223-16cb-5551-95e3-9a765-b08946e8bfe3f845928d46e0007fc3b85966876e3b163d7bd22073158b3ce256--interaction-2c55b1a4b0faf49918ea440bbc28783589da8c15afe15e89e508717d5c0e93c1--bb22a6579552b47f122318c90c86f366118cecbf53d3cde76b0d1f245f3aa398"></a>

#### `read.context-third-party-payment-193227ea7f82` / `subscribe-core/@payment-proof-slot/third-party-pay#mandate`

- **执行角色** `b1c1650b-95cb-5b0b-9baf-cec6c8bb1215`
- **入口操作** `signContractPaymentMandate` · `POST /payment-mandates`
- **场景前置** `subscribe-core#bill-1`
- **请求示例** `amount_minor` = `3900` · `bill_id` = `"author-onboarding-and-royalty-bill-1"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:request-transfer`
- **响应中不可用的关系** `ev:request-authorization`
- **详情读取** `GET /payment-mandates/{contractId}`
- **可读取的响应事实** `$["amount_minor"]` = `3900` · `$["bill_id"]` = `"author-onboarding-and-royalty-bill-1"` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-74-68-69-72-64-2d-70-61-72-74-79-2d-70-61-79-23-6d-61-6e-64-61-74-65"` · `$["signed_at"]` = `"2026-08-10T10:00:00Z"`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840"></a>

## [签署预付费账户协议书，双方权责自此成立](slices/cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840.json)

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-3fb30a6cd22dcbad20059ad9a35c14a1ee604f77733948743c473a4e5fb33eea"></a>

### 预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **关联任务** [服务端](tasks.md#implementation-task-521da9b8814e56e6e379dc155be36e583ffcef015f8fc9957b52bb78725884a7) · [前端对接](tasks.md#implementation-task-2a22bd6474b6397597a394746cae32e64c81a9b283c3e47aa46bb7ee1addf5a2) · [HTTP 验收](tasks.md#implementation-task-8e6a57ba60f9ca7bdd42c6180a9c75d34526c929671220d1a04fb324a3e39141)
- **输入责任** `balance_minor` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `6984198f-a156-5ee1-ac26-b777257264b9` · `6984198f-a156-5ee1-ac26-b777257264b9.id` · `6984198f-a156-5ee1-ac26-b777257264b9.signed_at` · `6984198f-a156-5ee1-ac26-b777257264b9.balance_minor`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-3fb30a6cd22dcbad20059ad9a35c14a1ee604f77733948743c473a4e5fb33eea--783bab511580eb56cc132c1e6ae4a5acc832c2fc18b2b80f5d305ffc0e1b5027"></a>

#### `journey-subscribe-prepaid` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `signContractPrepaidAccount` · `POST /prepaid-accounts`
- **请求示例** `balance_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-prepaid-deductions` · `ev:request-prepaid-deduction`
- **响应中不可用的关系** `ev:request-prepaid-funding`
- **详情读取** `GET /prepaid-accounts/{contractId}`
- **可读取的响应事实** `$["balance_minor"]` = `10000` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-6f-70-65-6e-2d-61-63-63-6f-75-6e-74"` · `$["signed_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-3fb30a6cd22dcbad20059ad9a35c14a1ee604f77733948743c473a4e5fb33eea--30c815838570fac686c1283c8f7c6340988f228f11dfa2b4642967a4b997677f"></a>

#### `read.context-content-subscription-7a9541634335` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `signContractPrepaidAccount` · `POST /prepaid-accounts`
- **请求示例** `balance_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-prepaid-deductions` · `ev:request-prepaid-deduction`
- **响应中不可用的关系** `ev:request-prepaid-funding`
- **详情读取** `GET /prepaid-accounts/{contractId}`
- **可读取的响应事实** `$["balance_minor"]` = `10000` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-6f-70-65-6e-2d-61-63-63-6f-75-6e-74"` · `$["signed_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-3fb30a6cd22dcbad20059ad9a35c14a1ee604f77733948743c473a4e5fb33eea--cdec8ae0decccb6da34474206f544cd94670d620ff1e6fe4c30de0d21910d67d"></a>

#### `read.context-prepaid-account-7a9541634335` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `signContractPrepaidAccount` · `POST /prepaid-accounts`
- **请求示例** `balance_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-prepaid-deductions` · `ev:request-prepaid-deduction`
- **响应中不可用的关系** `ev:request-prepaid-funding`
- **详情读取** `GET /prepaid-accounts/{contractId}`
- **可读取的响应事实** `$["balance_minor"]` = `10000` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-6f-70-65-6e-2d-61-63-63-6f-75-6e-74"` · `$["signed_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-6cca1fb98190f042441bec8c9906ab2c6b28b7dfaa09f9ff8ff3ab38fd8fb3cb"></a>

### 预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **关联任务** [服务端](tasks.md#implementation-task-521da9b8814e56e6e379dc155be36e583ffcef015f8fc9957b52bb78725884a7) · [前端对接](tasks.md#implementation-task-2a22bd6474b6397597a394746cae32e64c81a9b283c3e47aa46bb7ee1addf5a2) · [HTTP 验收](tasks.md#implementation-task-8e6a57ba60f9ca7bdd42c6180a9c75d34526c929671220d1a04fb324a3e39141)
- **输入责任** `balance_minor` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `6984198f-a156-5ee1-ac26-b777257264b9` · `6984198f-a156-5ee1-ac26-b777257264b9.id` · `6984198f-a156-5ee1-ac26-b777257264b9.signed_at` · `6984198f-a156-5ee1-ac26-b777257264b9.balance_minor`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-6cca1fb98190f042441bec8c9906ab2c6b28b7dfaa09f9ff8ff3ab38fd8fb3cb--83c56c28d3f1402df991987fb7d2dabbbf06f87a16f0054fd54793b854911c20"></a>

#### `journey-monthly-royalty` / `sub1/@payment-proof-slot/fund-prepaid-account#open-account`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `signContractPrepaidAccount` · `POST /prepaid-accounts`
- **请求示例** `balance_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-prepaid-deductions` · `ev:request-prepaid-deduction`
- **响应中不可用的关系** `ev:request-prepaid-funding`
- **详情读取** `GET /prepaid-accounts/{contractId}`
- **可读取的响应事实** `$["balance_minor"]` = `10000` · `$["id"]` = `"story-73-75-62-31-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-6f-70-65-6e-2d-61-63-63-6f-75-6e-74"` · `$["signed_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-6cca1fb98190f042441bec8c9906ab2c6b28b7dfaa09f9ff8ff3ab38fd8fb3cb--0950faf4a5403d565b9210dbdea47e09ef78a5dee9b08d0fa4e51d323fdff785"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub1/@payment-proof-slot/fund-prepaid-account#open-account`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `signContractPrepaidAccount` · `POST /prepaid-accounts`
- **请求示例** `balance_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-prepaid-deductions` · `ev:request-prepaid-deduction`
- **响应中不可用的关系** `ev:request-prepaid-funding`
- **详情读取** `GET /prepaid-accounts/{contractId}`
- **可读取的响应事实** `$["balance_minor"]` = `10000` · `$["id"]` = `"story-73-75-62-31-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-6f-70-65-6e-2d-61-63-63-6f-75-6e-74"` · `$["signed_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-6f22e4ddaa7b1d78f3723e6e16dd5c884e2ff7fb7bb209406f12a82b7c66b99d"></a>

### 预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **关联任务** [服务端](tasks.md#implementation-task-521da9b8814e56e6e379dc155be36e583ffcef015f8fc9957b52bb78725884a7) · [前端对接](tasks.md#implementation-task-2a22bd6474b6397597a394746cae32e64c81a9b283c3e47aa46bb7ee1addf5a2) · [HTTP 验收](tasks.md#implementation-task-8e6a57ba60f9ca7bdd42c6180a9c75d34526c929671220d1a04fb324a3e39141)
- **输入责任** `balance_minor` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `6984198f-a156-5ee1-ac26-b777257264b9` · `6984198f-a156-5ee1-ac26-b777257264b9.id` · `6984198f-a156-5ee1-ac26-b777257264b9.signed_at` · `6984198f-a156-5ee1-ac26-b777257264b9.balance_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/balance_minor` · 停止当前操作

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-6f22e4ddaa7b1d78f3723e6e16dd5c884e2ff7fb7bb209406f12a82b7c66b99d--0ec94baff9ea345079011328f083936a3a11646decf1408a330676737241902c"></a>

#### `fund-prepaid-account#open-account`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `signContractPrepaidAccount` · `POST /prepaid-accounts`
- **请求示例** `balance_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-prepaid-deductions` · `ev:request-prepaid-deduction`
- **响应中不可用的关系** `ev:request-prepaid-funding`
- **详情读取** `GET /prepaid-accounts/{contractId}`
- **可读取的响应事实** `$["balance_minor"]` = `10000` · `$["id"]` = `"author-onboarding-and-royalty-open-account"` · `$["signed_at"]` = `"2026-08-10T08:30:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/signed_at` · `HTTP 422` `input.invalid` `/balance_minor`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-6f22e4ddaa7b1d78f3723e6e16dd5c884e2ff7fb7bb209406f12a82b7c66b99d--835eb40aba00aa2fce18a24f196323da0ba183e2a843cd9628edc0cfda658878"></a>

#### `read.context-prepaid-account-8c94e6206e4b` / `fund-prepaid-account#open-account`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `signContractPrepaidAccount` · `POST /prepaid-accounts`
- **请求示例** `balance_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-prepaid-deductions` · `ev:request-prepaid-deduction`
- **响应中不可用的关系** `ev:request-prepaid-funding`
- **详情读取** `GET /prepaid-accounts/{contractId}`
- **可读取的响应事实** `$["balance_minor"]` = `10000` · `$["id"]` = `"author-onboarding-and-royalty-open-account"` · `$["signed_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-a741c3cba9e28f854ea66ae223b870d256ea4f3a5542e59d80519cafe42b0f7a"></a>

### 预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **关联任务** [服务端](tasks.md#implementation-task-521da9b8814e56e6e379dc155be36e583ffcef015f8fc9957b52bb78725884a7) · [前端对接](tasks.md#implementation-task-2a22bd6474b6397597a394746cae32e64c81a9b283c3e47aa46bb7ee1addf5a2) · [HTTP 验收](tasks.md#implementation-task-8e6a57ba60f9ca7bdd42c6180a9c75d34526c929671220d1a04fb324a3e39141)
- **输入责任** `balance_minor` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `6984198f-a156-5ee1-ac26-b777257264b9` · `6984198f-a156-5ee1-ac26-b777257264b9.id` · `6984198f-a156-5ee1-ac26-b777257264b9.signed_at` · `6984198f-a156-5ee1-ac26-b777257264b9.balance_minor`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-a741c3cba9e28f854ea66ae223b870d256ea4f3a5542e59d80519cafe42b0f7a--3965c9c8f883c97bd5d7b0a45d0c003163e3472840e2ab914f897e6130e8e122"></a>

#### `journey-monthly-royalty` / `sub2/@payment-proof-slot/fund-prepaid-account#open-account`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `signContractPrepaidAccount` · `POST /prepaid-accounts`
- **请求示例** `balance_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-prepaid-deductions` · `ev:request-prepaid-deduction`
- **响应中不可用的关系** `ev:request-prepaid-funding`
- **详情读取** `GET /prepaid-accounts/{contractId}`
- **可读取的响应事实** `$["balance_minor"]` = `10000` · `$["id"]` = `"story-73-75-62-32-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-6f-70-65-6e-2d-61-63-63-6f-75-6e-74"` · `$["signed_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-a741c3cba9e28f854ea66ae223b870d256ea4f3a5542e59d80519cafe42b0f7a--d4c2b1e80d7e1d8a77817b69c125c160f6d0884a33c393d5d9f9df93243bb5b4"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub2/@payment-proof-slot/fund-prepaid-account#open-account`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `signContractPrepaidAccount` · `POST /prepaid-accounts`
- **请求示例** `balance_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-prepaid-deductions` · `ev:request-prepaid-deduction`
- **响应中不可用的关系** `ev:request-prepaid-funding`
- **详情读取** `GET /prepaid-accounts/{contractId}`
- **可读取的响应事实** `$["balance_minor"]` = `10000` · `$["id"]` = `"story-73-75-62-32-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-6f-70-65-6e-2d-61-63-63-6f-75-6e-74"` · `$["signed_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-cd1099066a78e10c49e04799708525fc7f60504c7854cb29395214c5b7f33b1a"></a>

### 预付账户持有人（订阅用户）与预付账户发行方签署100元额度的《预付费账户协议书》，用于多笔专栏订阅付款。

- **角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **关联任务** [服务端](tasks.md#implementation-task-521da9b8814e56e6e379dc155be36e583ffcef015f8fc9957b52bb78725884a7) · [前端对接](tasks.md#implementation-task-2a22bd6474b6397597a394746cae32e64c81a9b283c3e47aa46bb7ee1addf5a2) · [HTTP 验收](tasks.md#implementation-task-8e6a57ba60f9ca7bdd42c6180a9c75d34526c929671220d1a04fb324a3e39141)
- **输入责任** `balance_minor` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `6984198f-a156-5ee1-ac26-b777257264b9` · `6984198f-a156-5ee1-ac26-b777257264b9.id` · `6984198f-a156-5ee1-ac26-b777257264b9.signed_at` · `6984198f-a156-5ee1-ac26-b777257264b9.balance_minor`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-cd1099066a78e10c49e04799708525fc7f60504c7854cb29395214c5b7f33b1a--a18a2436beb3ba17001cbd62be0d52c52c0e2d3e351dbca41bec92b163ee5c32"></a>

#### `journey-discontinued-refund` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `signContractPrepaidAccount` · `POST /prepaid-accounts`
- **请求示例** `balance_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-prepaid-deductions` · `ev:request-prepaid-deduction`
- **响应中不可用的关系** `ev:request-prepaid-funding`
- **详情读取** `GET /prepaid-accounts/{contractId}`
- **可读取的响应事实** `$["balance_minor"]` = `10000` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-6f-70-65-6e-2d-61-63-63-6f-75-6e-74"` · `$["signed_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-sign-6984198f-a156-5ee1-ac26-b7772-2608d72ac61b1d63ae7c96a8b8a2bd5025017ce43d24ddab901cb4d19cb54840--interaction-cd1099066a78e10c49e04799708525fc7f60504c7854cb29395214c5b7f33b1a--c4d58b4d1f66b37097662ab5d42ed013f9854fd430365f3a9c9b8857034f1884"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `subscribe-core/@payment-proof-slot/fund-prepaid-account#open-account`

- **执行角色** `460a00e3-220a-54de-92eb-b71ef5a84d48`
- **入口操作** `signContractPrepaidAccount` · `POST /prepaid-accounts`
- **请求示例** `balance_minor` = `10000`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-prepaid-deductions` · `ev:request-prepaid-deduction`
- **响应中不可用的关系** `ev:request-prepaid-funding`
- **详情读取** `GET /prepaid-accounts/{contractId}`
- **可读取的响应事实** `$["balance_minor"]` = `10000` · `$["id"]` = `"story-73-75-62-73-63-72-69-62-65-2d-63-6f-72-65-2f-40-70-61-79-6d-65-6e-74-2d-70-72-6f-6f-66-2d-73-6c-6f-74-2f-66-75-6e-64-2d-70-72-65-70-61-69-64-2d-61-63-63-6f-75-6e-74-23-6f-70-65-6e-2d-61-63-63-6f-75-6e-74"` · `$["signed_at"]` = `"2026-08-10T08:30:00Z"`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385"></a>

## [签署专栏订阅合同，双方权责自此成立](slices/cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385.json)

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-1eaf2e85a165dfad84a03064708dd0c8622bf164a6d2016159d69e93d70d12df"></a>

### 订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#register-column`
- **关联任务** [服务端](tasks.md#implementation-task-e45b00780ece393e9cbf04736d8f13341675516cdffde598830cefd685b5910b) · [前端对接](tasks.md#implementation-task-72bd077d2a397a3e4fb95ac9f1a74190afda003cfd157ca3c900cb1f269d5b2d) · [HTTP 验收](tasks.md#implementation-task-45e3a6d94ec3d6149e213eac6ea98ccc526336470704392a5bde46a711b8043d)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `price_minor` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `84ada3a1-7c62-58ac-b6a7-ac699c065298` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.signed_at` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.column_id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.price_minor`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/column_id` · 停止当前操作

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-1eaf2e85a165dfad84a03064708dd0c8622bf164a6d2016159d69e93d70d12df--833fc30366bd238fc4e6d01d01faa92377daf380ab2de9534121dad10fb5e498"></a>

#### `journey-subscribe-prepaid` / `subscribe-core#subscribe-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `signContractSubscription` · `POST /subscriptions`
- **场景前置** `subscribe-core#register-column`
- **请求示例** `column_id` = `"column-system-design"` · `price_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:party` · `ev:subject` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-subscription-payment`
- **详情读取** `GET /subscriptions/{contractId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-subscribe-1"` · `$["price_minor"]` = `3900` · `$["signed_at"]` = `"2026-08-10T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/signed_at` · `HTTP 422` `input.invalid` `/column_id`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-1eaf2e85a165dfad84a03064708dd0c8622bf164a6d2016159d69e93d70d12df--2ed1b854619f90d5463a66594c1527b55a49e06a73247fc0c5607990ef10fc5a"></a>

#### `read.context-content-subscription-7a9541634335` / `subscribe-core#subscribe-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `signContractSubscription` · `POST /subscriptions`
- **场景前置** `subscribe-core#register-column`
- **请求示例** `column_id` = `"column-system-design"` · `price_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:party` · `ev:subject` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-subscription-payment`
- **详情读取** `GET /subscriptions/{contractId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-subscribe-1"` · `$["price_minor"]` = `3900` · `$["signed_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-1eaf2e85a165dfad84a03064708dd0c8622bf164a6d2016159d69e93d70d12df--700569706126b7553381edf37e6000c47e124fa814ed2c20b26d8d832c791b3b"></a>

#### `read.context-prepaid-account-7a9541634335` / `subscribe-core#subscribe-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `signContractSubscription` · `POST /subscriptions`
- **场景前置** `subscribe-core#register-column`
- **请求示例** `column_id` = `"column-system-design"` · `price_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:party` · `ev:subject` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-subscription-payment`
- **详情读取** `GET /subscriptions/{contractId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-subscribe-1"` · `$["price_minor"]` = `3900` · `$["signed_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-2d8ac7ddc5efae05efa6ffd4bf359ed753fe90cd45b346fd8f580bf4cdf4968a"></a>

### 订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `author-proposal-channel#register-column`
- **关联任务** [服务端](tasks.md#implementation-task-e45b00780ece393e9cbf04736d8f13341675516cdffde598830cefd685b5910b) · [前端对接](tasks.md#implementation-task-72bd077d2a397a3e4fb95ac9f1a74190afda003cfd157ca3c900cb1f269d5b2d) · [HTTP 验收](tasks.md#implementation-task-45e3a6d94ec3d6149e213eac6ea98ccc526336470704392a5bde46a711b8043d)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `price_minor` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `84ada3a1-7c62-58ac-b6a7-ac699c065298` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.signed_at` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.column_id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.price_minor`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-2d8ac7ddc5efae05efa6ffd4bf359ed753fe90cd45b346fd8f580bf4cdf4968a--a77e1acfed2bb052a43031f2ae463c7dc8cb78e6876d6bda9d913346e0ab8e90"></a>

#### `journey-monthly-royalty` / `sub1#subscribe-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `signContractSubscription` · `POST /subscriptions`
- **场景前置** `author-proposal-channel#register-column`
- **请求示例** `column_id` = `"column-system-design"` · `price_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:party` · `ev:subject` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-subscription-payment`
- **详情读取** `GET /subscriptions/{contractId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"story-73-75-62-31-23-73-75-62-73-63-72-69-62-65-2d-31"` · `$["price_minor"]` = `3900` · `$["signed_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-2d8ac7ddc5efae05efa6ffd4bf359ed753fe90cd45b346fd8f580bf4cdf4968a--6356864d9f3082dc64a37b7a27a3335d5a208cab6028bc7ecfb9d1713803bd98"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub1#subscribe-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `signContractSubscription` · `POST /subscriptions`
- **场景前置** `author-proposal-channel#register-column`
- **请求示例** `column_id` = `"column-system-design"` · `price_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:party` · `ev:subject` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-subscription-payment`
- **详情读取** `GET /subscriptions/{contractId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"story-73-75-62-31-23-73-75-62-73-63-72-69-62-65-2d-31"` · `$["price_minor"]` = `3900` · `$["signed_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-6ea5ed8efae771de99b51ad844c7f433403d92fb7a9c74118eef0faeaff5d7bb"></a>

### 订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#register-column`
- **关联任务** [服务端](tasks.md#implementation-task-e45b00780ece393e9cbf04736d8f13341675516cdffde598830cefd685b5910b) · [前端对接](tasks.md#implementation-task-72bd077d2a397a3e4fb95ac9f1a74190afda003cfd157ca3c900cb1f269d5b2d) · [HTTP 验收](tasks.md#implementation-task-45e3a6d94ec3d6149e213eac6ea98ccc526336470704392a5bde46a711b8043d)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `price_minor` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `84ada3a1-7c62-58ac-b6a7-ac699c065298` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.signed_at` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.column_id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.price_minor`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-6ea5ed8efae771de99b51ad844c7f433403d92fb7a9c74118eef0faeaff5d7bb--a07cc2d41cf7099c0aada7fbd3e2de8d71990272c70b0b46249aa107a060de33"></a>

#### `journey-discontinued-refund` / `subscribe-core#subscribe-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `signContractSubscription` · `POST /subscriptions`
- **场景前置** `subscribe-core#register-column`
- **请求示例** `column_id` = `"column-system-design"` · `price_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:party` · `ev:subject` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-subscription-payment`
- **详情读取** `GET /subscriptions/{contractId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-subscribe-1"` · `$["price_minor"]` = `3900` · `$["signed_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-6ea5ed8efae771de99b51ad844c7f433403d92fb7a9c74118eef0faeaff5d7bb--9b47cda74f919a8bb710a37811a536078f6b50b943ba24950c53e24a0c282b8a"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `subscribe-core#subscribe-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `signContractSubscription` · `POST /subscriptions`
- **场景前置** `subscribe-core#register-column`
- **请求示例** `column_id` = `"column-system-design"` · `price_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:party` · `ev:subject` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-subscription-payment`
- **详情读取** `GET /subscriptions/{contractId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-subscribe-1"` · `$["price_minor"]` = `3900` · `$["signed_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-7c55a5f05a1d994a448f16741660682f8c6eeda49a306afb8544252b3685b30f"></a>

### 订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `subscribe-core#register-column`
- **关联任务** [服务端](tasks.md#implementation-task-e45b00780ece393e9cbf04736d8f13341675516cdffde598830cefd685b5910b) · [前端对接](tasks.md#implementation-task-72bd077d2a397a3e4fb95ac9f1a74190afda003cfd157ca3c900cb1f269d5b2d) · [HTTP 验收](tasks.md#implementation-task-45e3a6d94ec3d6149e213eac6ea98ccc526336470704392a5bde46a711b8043d)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `price_minor` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `84ada3a1-7c62-58ac-b6a7-ac699c065298` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.signed_at` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.column_id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.price_minor`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-7c55a5f05a1d994a448f16741660682f8c6eeda49a306afb8544252b3685b30f--4ee397eea24b8edf71b2fe7e5f9197b2de755ffe86f2fe2b8fead8d88567b720"></a>

#### `journey-subscribe-third-party` / `subscribe-core#subscribe-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `signContractSubscription` · `POST /subscriptions`
- **场景前置** `subscribe-core#register-column`
- **请求示例** `column_id` = `"column-system-design"` · `price_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:party` · `ev:subject` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-subscription-payment`
- **详情读取** `GET /subscriptions/{contractId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-subscribe-1"` · `$["price_minor"]` = `3900` · `$["signed_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-7c55a5f05a1d994a448f16741660682f8c6eeda49a306afb8544252b3685b30f--2508cb253e0a320cf55131d1af850c101af72ae8b68e5de17a1f0100880da3e7"></a>

#### `read.context-third-party-payment-193227ea7f82` / `subscribe-core#subscribe-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `signContractSubscription` · `POST /subscriptions`
- **场景前置** `subscribe-core#register-column`
- **请求示例** `column_id` = `"column-system-design"` · `price_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:party` · `ev:subject` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-subscription-payment`
- **详情读取** `GET /subscriptions/{contractId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-subscribe-1"` · `$["price_minor"]` = `3900` · `$["signed_at"]` = `"2026-08-10T09:00:00Z"`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-b4c579cf1d11d5178cba380eca6fdd10c1bb6f3c038940ccf891f90ff3e31283"></a>

### 订阅方签署《专栏订阅合同》，订阅系统设计内功专栏，标价39元。

- **角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **业务前置** `author-proposal-channel#register-column`
- **关联任务** [服务端](tasks.md#implementation-task-e45b00780ece393e9cbf04736d8f13341675516cdffde598830cefd685b5910b) · [前端对接](tasks.md#implementation-task-72bd077d2a397a3e4fb95ac9f1a74190afda003cfd157ca3c900cb1f269d5b2d) · [HTTP 验收](tasks.md#implementation-task-45e3a6d94ec3d6149e213eac6ea98ccc526336470704392a5bde46a711b8043d)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `price_minor` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `84ada3a1-7c62-58ac-b6a7-ac699c065298` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.signed_at` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.column_id` · `84ada3a1-7c62-58ac-b6a7-ac699c065298.price_minor`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-b4c579cf1d11d5178cba380eca6fdd10c1bb6f3c038940ccf891f90ff3e31283--debead95649e8155e157008e55355e6e1be40fe4c66949120939b179e276c17e"></a>

#### `journey-monthly-royalty` / `sub2#subscribe-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `signContractSubscription` · `POST /subscriptions`
- **场景前置** `author-proposal-channel#register-column`
- **请求示例** `column_id` = `"column-system-design"` · `price_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:party` · `ev:subject` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-subscription-payment`
- **详情读取** `GET /subscriptions/{contractId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"story-73-75-62-32-23-73-75-62-73-63-72-69-62-65-2d-31"` · `$["price_minor"]` = `3900` · `$["signed_at"]` = `"2026-08-12T09:00:00Z"`

<a id="cap-write-sign-84ada3a1-7c62-58ac-b6a7-ac699-5ef0b73a6768fef1a22fdfbf3aea50c7242ce2f2e464754359a0f4764f348385--interaction-b4c579cf1d11d5178cba380eca6fdd10c1bb6f3c038940ccf891f90ff3e31283--5f844aadce0416267867feb82f4e946ebe02a3094db219fdb3bcf25d930a3699"></a>

#### `read.context-author-creation-0ad5b1432534` / `sub2#subscribe-1`

- **执行角色** `ad265ca1-91b0-5b37-8a39-5c6107f27dd3`
- **入口操作** `signContractSubscription` · `POST /subscriptions`
- **场景前置** `author-proposal-channel#register-column`
- **请求示例** `column_id` = `"column-system-design"` · `price_minor` = `3900`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:party` · `ev:subject` · `ev:request-access` · `ev:request-discontinuation-refund`
- **响应中不可用的关系** `ev:request-subscription-payment`
- **详情读取** `GET /subscriptions/{contractId}`
- **可读取的响应事实** `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"story-73-75-62-32-23-73-75-62-73-63-72-69-62-65-2d-31"` · `$["price_minor"]` = `3900` · `$["signed_at"]` = `"2026-08-12T09:00:00Z"`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203"></a>

## [签署作者创作协议书，双方权责自此成立](slices/cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203.json)

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-1896ec3335c0e4d2e48ee66b614ff668647d69e36423ce39304c0e36e8d2d762"></a>

### 签约作者与平台签约方签署《作者创作协议书》。双方就云原生工程实践专栏约定了创作交付。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `editorial-manuscript-delivery#register-column`
- **关联任务** [服务端](tasks.md#implementation-task-771599d975703f82cb3f14657f9506c8ef322ca1dcbd506ec6961f8e0e859f04) · [前端对接](tasks.md#implementation-task-2a226de990ae6bdc49c8bc287bce94d945ec8b5632ab3d6d6f80e7c677f3f529) · [HTTP 验收](tasks.md#implementation-task-551bd3eea2353775611b0e65c1c9e1dba014826f116525a7bad9c3a94fdd2f03)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `planned_chapters` · `user` · `int` · 必填
- **输入责任** `advance_minor` · `user` · `int` · 必填
- **输入责任** `royalty_rate_bps` · `user` · `int` · 必填
- **输入责任** `breach_penalty_minor` · `user` · `int` · 必填
- **输入责任** `settlement_cycle_days` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9caeefc3-5421-5800-936a-9f5a1b8db802` · `9caeefc3-5421-5800-936a-9f5a1b8db802.id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.signed_at` · `9caeefc3-5421-5800-936a-9f5a1b8db802.column_id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.planned_chapters` · `9caeefc3-5421-5800-936a-9f5a1b8db802.advance_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.royalty_rate_bps` · `9caeefc3-5421-5800-936a-9f5a1b8db802.breach_penalty_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.settlement_cycle_days`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-1896ec3335c0e4d2e48ee66b614ff668647d69e36423ce39304c0e36e8d2d762--df9cf97c6de53cfb15c613de20ce4a4de6c565778f938aad87703f9a43bf87e9"></a>

#### `editor-goal-and-weekly-review` / `editorial-manuscript-delivery#sign-author`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `signContractAuthorCreation` · `POST /author-creations`
- **场景前置** `editorial-manuscript-delivery#register-column`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-cloud-native"` · `planned_chapters` = `24` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:subject` · `ev:request-advance-payment` · `ev:request-royalty-settlement`
- **响应中不可用的关系** `ev:request-manuscript-delivery`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-cloud-native"` · `$["id"]` = `"editor-goal-and-weekly-review-sign-author"` · `$["planned_chapters"]` = `24` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-02T09:00:00Z"`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-1896ec3335c0e4d2e48ee66b614ff668647d69e36423ce39304c0e36e8d2d762--711486072ade159b5ea394a6badf9d29c1c6339ccb0e57d73342c47980c5920b"></a>

#### `read.context-editor-performance-8f69828a9eba` / `editorial-manuscript-delivery#sign-author`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `signContractAuthorCreation` · `POST /author-creations`
- **场景前置** `editorial-manuscript-delivery#register-column`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-cloud-native"` · `planned_chapters` = `24` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:subject` · `ev:request-advance-payment` · `ev:request-royalty-settlement`
- **响应中不可用的关系** `ev:request-manuscript-delivery`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-cloud-native"` · `$["id"]` = `"editor-goal-and-weekly-review-sign-author"` · `$["planned_chapters"]` = `24` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-02T09:00:00Z"`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-1e7ab6f48fa99893a5892f5aa3de4f64e8a882c44c9a138afc6cee5269a9a3e5"></a>

### 立项策划编辑接受选题提案作者提交的第2版《试写大纲与样稿》，签署《作者创作协议书》。双方约定预付稿费15元、分成比例30%、断更违约金100元。

- **角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **业务前置** `author-proposal-channel#sample-approved` · `author-proposal-channel#register-column` · `author-contract-onboarding#sign-author#discover`
- **关联任务** [服务端](tasks.md#implementation-task-771599d975703f82cb3f14657f9506c8ef322ca1dcbd506ec6961f8e0e859f04) · [前端对接](tasks.md#implementation-task-2a226de990ae6bdc49c8bc287bce94d945ec8b5632ab3d6d6f80e7c677f3f529) · [HTTP 验收](tasks.md#implementation-task-551bd3eea2353775611b0e65c1c9e1dba014826f116525a7bad9c3a94fdd2f03)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `planned_chapters` · `user` · `int` · 必填
- **输入责任** `advance_minor` · `user` · `int` · 必填
- **输入责任** `royalty_rate_bps` · `user` · `int` · 必填
- **输入责任** `breach_penalty_minor` · `user` · `int` · 必填
- **输入责任** `settlement_cycle_days` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9caeefc3-5421-5800-936a-9f5a1b8db802` · `9caeefc3-5421-5800-936a-9f5a1b8db802.id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.signed_at` · `9caeefc3-5421-5800-936a-9f5a1b8db802.column_id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.planned_chapters` · `9caeefc3-5421-5800-936a-9f5a1b8db802.advance_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.royalty_rate_bps` · `9caeefc3-5421-5800-936a-9f5a1b8db802.breach_penalty_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.settlement_cycle_days`
- **失败与恢复** rule.sample-count-threshold · 停止当前操作

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-1e7ab6f48fa99893a5892f5aa3de4f64e8a882c44c9a138afc6cee5269a9a3e5--6b1c7997fa43d5dfdcc8bfdf90c9b214ca266249718529c65ce93847e5fd84d1"></a>

#### `author-contract-onboarding#sign-author`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `sign-from-proposal.sample-manuscriptContractAuthorCreation` · `POST /sample-manuscripts/{sampleManuscriptId}/author-creations`
- **入口资格** 从 `author-contract-onboarding#sign-author#discover` 提供的当前关系 `ev:sign-author-creation` 进入
- **场景前置** `author-proposal-channel#sample-approved` · `author-proposal-channel#register-column` · `author-contract-onboarding#sign-author#discover`
- **资源绑定** `sampleManuscriptId` 来自 `capture_6_0`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-system-design"` · `planned_chapters` = `30` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-advance-payment` · `ev:request-manuscript-delivery` · `ev:request-royalty-settlement`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-sign-author"` · `$["planned_chapters"]` = `30` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-06T09:00:00Z"`
- **拒绝条件** `HTTP 422` `guard.rejected`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-1e7ab6f48fa99893a5892f5aa3de4f64e8a882c44c9a138afc6cee5269a9a3e5--f6ab41c41c92253a828f36221108881e37ab1d152d6e9ff6175bd8493144976b"></a>

#### `read.context-author-creation-24691ca224a3` / `author-contract-onboarding#sign-author`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `sign-from-proposal.sample-manuscriptContractAuthorCreation` · `POST /sample-manuscripts/{sampleManuscriptId}/author-creations`
- **入口资格** 从 `author-contract-onboarding#sign-author#discover` 提供的当前关系 `ev:sign-author-creation` 进入
- **场景前置** `author-proposal-channel#sample-approved` · `author-proposal-channel#register-column` · `author-contract-onboarding#sign-author#discover`
- **资源绑定** `sampleManuscriptId` 来自 `author-contract-onboarding_capture_6_0`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-system-design"` · `planned_chapters` = `30` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-advance-payment` · `ev:request-manuscript-delivery` · `ev:request-royalty-settlement`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-sign-author"` · `$["planned_chapters"]` = `30` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-06T09:00:00Z"`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-1e7ab6f48fa99893a5892f5aa3de4f64e8a882c44c9a138afc6cee5269a9a3e5--48ccfce658d9349c722f04b62edbe5592166c24ee2d49a93737d8a6a15b443c5"></a>

#### `read.context-column-proposal-24691ca224a3` / `author-contract-onboarding#sign-author`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `sign-from-proposal.sample-manuscriptContractAuthorCreation` · `POST /sample-manuscripts/{sampleManuscriptId}/author-creations`
- **入口资格** 从 `author-contract-onboarding#sign-author#discover` 提供的当前关系 `ev:sign-author-creation` 进入
- **场景前置** `author-proposal-channel#sample-approved` · `author-proposal-channel#register-column` · `author-contract-onboarding#sign-author#discover`
- **资源绑定** `sampleManuscriptId` 来自 `author-contract-onboarding_capture_6_0`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-system-design"` · `planned_chapters` = `30` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-advance-payment` · `ev:request-manuscript-delivery` · `ev:request-royalty-settlement`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-sign-author"` · `$["planned_chapters"]` = `30` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-06T09:00:00Z"`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-4386a9c7bf51e6d4b0ef2d7bfca45858fcfb01d5711de23a8eab0672ff6ced62"></a>

### 签约作者与平台签约方签署《作者创作协议书》。双方就云原生工程实践专栏约定了创作交付。

- **角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **业务前置** `editorial-manuscript-delivery#register-column`
- **关联任务** [服务端](tasks.md#implementation-task-771599d975703f82cb3f14657f9506c8ef322ca1dcbd506ec6961f8e0e859f04) · [前端对接](tasks.md#implementation-task-2a226de990ae6bdc49c8bc287bce94d945ec8b5632ab3d6d6f80e7c677f3f529) · [HTTP 验收](tasks.md#implementation-task-551bd3eea2353775611b0e65c1c9e1dba014826f116525a7bad9c3a94fdd2f03)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `planned_chapters` · `user` · `int` · 必填
- **输入责任** `advance_minor` · `user` · `int` · 必填
- **输入责任** `royalty_rate_bps` · `user` · `int` · 必填
- **输入责任** `breach_penalty_minor` · `user` · `int` · 必填
- **输入责任** `settlement_cycle_days` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9caeefc3-5421-5800-936a-9f5a1b8db802` · `9caeefc3-5421-5800-936a-9f5a1b8db802.id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.signed_at` · `9caeefc3-5421-5800-936a-9f5a1b8db802.column_id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.planned_chapters` · `9caeefc3-5421-5800-936a-9f5a1b8db802.advance_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.royalty_rate_bps` · `9caeefc3-5421-5800-936a-9f5a1b8db802.breach_penalty_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.settlement_cycle_days`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/advance_minor` · 停止当前操作

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-4386a9c7bf51e6d4b0ef2d7bfca45858fcfb01d5711de23a8eab0672ff6ced62--0be818da4c3f9873e57ef51d7ef566315c5a1a8ef619debe3c70ae5104db2272"></a>

#### `editorial-manuscript-delivery#sign-author`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `signContractAuthorCreation` · `POST /author-creations`
- **场景前置** `editorial-manuscript-delivery#register-column`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-cloud-native"` · `planned_chapters` = `24` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:subject` · `ev:request-advance-payment` · `ev:request-royalty-settlement`
- **响应中不可用的关系** `ev:request-manuscript-delivery`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-cloud-native"` · `$["id"]` = `"editor-goal-and-weekly-review-sign-author"` · `$["planned_chapters"]` = `24` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-02T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/signed_at` · `HTTP 422` `input.invalid` `/advance_minor`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-4386a9c7bf51e6d4b0ef2d7bfca45858fcfb01d5711de23a8eab0672ff6ced62--d339aa689d7d09cd51fb4dd2877d4f6a04b5502616b819485d9ec6a65667a020"></a>

#### `read.context-author-creation-4b3b04265360` / `editorial-manuscript-delivery#sign-author`

- **执行角色** `0a3d30d1-8b0d-5947-827e-087e487c0003`
- **入口操作** `signContractAuthorCreation` · `POST /author-creations`
- **场景前置** `editorial-manuscript-delivery#register-column`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-cloud-native"` · `planned_chapters` = `24` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:subject` · `ev:request-advance-payment` · `ev:request-royalty-settlement`
- **响应中不可用的关系** `ev:request-manuscript-delivery`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-cloud-native"` · `$["id"]` = `"editor-goal-and-weekly-review-sign-author"` · `$["planned_chapters"]` = `24` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-02T09:00:00Z"`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-d8b798cc5e9ef723cf9471d8fab79649369c05914961eb18fef185fc88735cbd"></a>

### 立项策划编辑接受选题提案作者提交的第2版《试写大纲与样稿》，签署《作者创作协议书》。双方约定预付稿费15元、分成比例30%、断更违约金100元。

- **角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **业务前置** `author-proposal-channel#sample-approved` · `subscribe-core#register-column` · `author-contract-onboarding#sign-author#discover`
- **关联任务** [服务端](tasks.md#implementation-task-771599d975703f82cb3f14657f9506c8ef322ca1dcbd506ec6961f8e0e859f04) · [前端对接](tasks.md#implementation-task-2a226de990ae6bdc49c8bc287bce94d945ec8b5632ab3d6d6f80e7c677f3f529) · [HTTP 验收](tasks.md#implementation-task-551bd3eea2353775611b0e65c1c9e1dba014826f116525a7bad9c3a94fdd2f03)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `planned_chapters` · `user` · `int` · 必填
- **输入责任** `advance_minor` · `user` · `int` · 必填
- **输入责任** `royalty_rate_bps` · `user` · `int` · 必填
- **输入责任** `breach_penalty_minor` · `user` · `int` · 必填
- **输入责任** `settlement_cycle_days` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9caeefc3-5421-5800-936a-9f5a1b8db802` · `9caeefc3-5421-5800-936a-9f5a1b8db802.id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.signed_at` · `9caeefc3-5421-5800-936a-9f5a1b8db802.column_id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.planned_chapters` · `9caeefc3-5421-5800-936a-9f5a1b8db802.advance_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.royalty_rate_bps` · `9caeefc3-5421-5800-936a-9f5a1b8db802.breach_penalty_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.settlement_cycle_days`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/advance_minor` · 停止当前操作

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-d8b798cc5e9ef723cf9471d8fab79649369c05914961eb18fef185fc88735cbd--305da0569b37993d13b1d9a3ec264c780bb064f42887c964c7a186a4101bf286"></a>

#### `journey-discontinued-refund` / `author-contract-onboarding#sign-author`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `sign-from-proposal.sample-manuscriptContractAuthorCreation` · `POST /sample-manuscripts/{sampleManuscriptId}/author-creations`
- **入口资格** 从 `author-contract-onboarding#sign-author#discover` 提供的当前关系 `ev:sign-author-creation` 进入
- **场景前置** `author-proposal-channel#sample-approved` · `subscribe-core#register-column` · `author-contract-onboarding#sign-author#discover`
- **资源绑定** `sampleManuscriptId` 来自 `capture_22_0`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-system-design"` · `planned_chapters` = `30` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-advance-payment` · `ev:request-manuscript-delivery` · `ev:request-royalty-settlement`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-sign-author"` · `$["planned_chapters"]` = `30` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-06T09:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/signed_at` · `HTTP 422` `input.invalid` `/advance_minor`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-d8b798cc5e9ef723cf9471d8fab79649369c05914961eb18fef185fc88735cbd--a7a459493c017f1744e789c71e9c4b7df5e676098966e61059fd0dd4bf47d065"></a>

#### `read.context-content-subscription-1a9d32ba3c97` / `author-contract-onboarding#sign-author`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `sign-from-proposal.sample-manuscriptContractAuthorCreation` · `POST /sample-manuscripts/{sampleManuscriptId}/author-creations`
- **入口资格** 从 `author-contract-onboarding#sign-author#discover` 提供的当前关系 `ev:sign-author-creation` 进入
- **场景前置** `author-proposal-channel#sample-approved` · `subscribe-core#register-column` · `author-contract-onboarding#sign-author#discover`
- **资源绑定** `sampleManuscriptId` 来自 `journey-discontinued-refund_capture_22_0`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-system-design"` · `planned_chapters` = `30` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-advance-payment` · `ev:request-manuscript-delivery` · `ev:request-royalty-settlement`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-sign-author"` · `$["planned_chapters"]` = `30` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-06T09:00:00Z"`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-e8cce28c17ea7d45e27571c13295a2d346cddb67f993dbe634b3a6603c1c1878"></a>

### 立项策划编辑接受选题提案作者提交的第2版《试写大纲与样稿》，签署《作者创作协议书》。双方约定预付稿费15元、分成比例30%、断更违约金100元。

- **角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **业务前置** `author-proposal-channel#sample-approved` · `author-proposal-channel#register-column` · `author-contract-onboarding#sign-author#discover`
- **关联任务** [服务端](tasks.md#implementation-task-771599d975703f82cb3f14657f9506c8ef322ca1dcbd506ec6961f8e0e859f04) · [前端对接](tasks.md#implementation-task-2a226de990ae6bdc49c8bc287bce94d945ec8b5632ab3d6d6f80e7c677f3f529) · [HTTP 验收](tasks.md#implementation-task-551bd3eea2353775611b0e65c1c9e1dba014826f116525a7bad9c3a94fdd2f03)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `planned_chapters` · `user` · `int` · 必填
- **输入责任** `advance_minor` · `user` · `int` · 必填
- **输入责任** `royalty_rate_bps` · `user` · `int` · 必填
- **输入责任** `breach_penalty_minor` · `user` · `int` · 必填
- **输入责任** `settlement_cycle_days` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9caeefc3-5421-5800-936a-9f5a1b8db802` · `9caeefc3-5421-5800-936a-9f5a1b8db802.id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.signed_at` · `9caeefc3-5421-5800-936a-9f5a1b8db802.column_id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.planned_chapters` · `9caeefc3-5421-5800-936a-9f5a1b8db802.advance_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.royalty_rate_bps` · `9caeefc3-5421-5800-936a-9f5a1b8db802.breach_penalty_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.settlement_cycle_days`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-e8cce28c17ea7d45e27571c13295a2d346cddb67f993dbe634b3a6603c1c1878--6d5e205512dd2ec0c3f89068e81eb3fa47ad6550e0fe2cc4044ef3a030c204c7"></a>

#### `author-breach-penalty` / `author-contract-onboarding#sign-author`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `sign-from-proposal.sample-manuscriptContractAuthorCreation` · `POST /sample-manuscripts/{sampleManuscriptId}/author-creations`
- **入口资格** 从 `author-contract-onboarding#sign-author#discover` 提供的当前关系 `ev:sign-author-creation` 进入
- **场景前置** `author-proposal-channel#sample-approved` · `author-proposal-channel#register-column` · `author-contract-onboarding#sign-author#discover`
- **资源绑定** `sampleManuscriptId` 来自 `capture_6_0`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-system-design"` · `planned_chapters` = `30` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-advance-payment` · `ev:request-manuscript-delivery` · `ev:request-royalty-settlement`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-sign-author"` · `$["planned_chapters"]` = `30` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-06T09:00:00Z"`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-e8cce28c17ea7d45e27571c13295a2d346cddb67f993dbe634b3a6603c1c1878--2d9121786dc95a10e3c4515e7ca01a005469d63b8bc2b32fcf6865db5f865904"></a>

#### `read.context-author-creation-e9e119e0688f` / `author-contract-onboarding#sign-author`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `sign-from-proposal.sample-manuscriptContractAuthorCreation` · `POST /sample-manuscripts/{sampleManuscriptId}/author-creations`
- **入口资格** 从 `author-contract-onboarding#sign-author#discover` 提供的当前关系 `ev:sign-author-creation` 进入
- **场景前置** `author-proposal-channel#sample-approved` · `author-proposal-channel#register-column` · `author-contract-onboarding#sign-author#discover`
- **资源绑定** `sampleManuscriptId` 来自 `author-breach-penalty_capture_6_0`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-system-design"` · `planned_chapters` = `30` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-advance-payment` · `ev:request-manuscript-delivery` · `ev:request-royalty-settlement`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-sign-author"` · `$["planned_chapters"]` = `30` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-06T09:00:00Z"`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-fe962e84b7f5c2f79552ea3a3b5c7a2612caf563984b645313b168b140f9e077"></a>

### 立项策划编辑接受选题提案作者提交的第2版《试写大纲与样稿》，签署《作者创作协议书》。双方约定预付稿费15元、分成比例30%、断更违约金100元。

- **角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **业务前置** `author-proposal-channel#sample-approved` · `author-proposal-channel#register-column` · `author-contract-onboarding#sign-author#discover`
- **关联任务** [服务端](tasks.md#implementation-task-771599d975703f82cb3f14657f9506c8ef322ca1dcbd506ec6961f8e0e859f04) · [前端对接](tasks.md#implementation-task-2a226de990ae6bdc49c8bc287bce94d945ec8b5632ab3d6d6f80e7c677f3f529) · [HTTP 验收](tasks.md#implementation-task-551bd3eea2353775611b0e65c1c9e1dba014826f116525a7bad9c3a94fdd2f03)
- **输入责任** `column_id` · `user` · `id` · 必填
- **输入责任** `planned_chapters` · `user` · `int` · 必填
- **输入责任** `advance_minor` · `user` · `int` · 必填
- **输入责任** `royalty_rate_bps` · `user` · `int` · 必填
- **输入责任** `breach_penalty_minor` · `user` · `int` · 必填
- **输入责任** `settlement_cycle_days` · `user` · `int` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `9caeefc3-5421-5800-936a-9f5a1b8db802` · `9caeefc3-5421-5800-936a-9f5a1b8db802.id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.signed_at` · `9caeefc3-5421-5800-936a-9f5a1b8db802.column_id` · `9caeefc3-5421-5800-936a-9f5a1b8db802.planned_chapters` · `9caeefc3-5421-5800-936a-9f5a1b8db802.advance_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.royalty_rate_bps` · `9caeefc3-5421-5800-936a-9f5a1b8db802.breach_penalty_minor` · `9caeefc3-5421-5800-936a-9f5a1b8db802.settlement_cycle_days`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-fe962e84b7f5c2f79552ea3a3b5c7a2612caf563984b645313b168b140f9e077--ed1b75131bcd83f6c3b7c9cb723a83fbe1971c5e8999673b50234a3c2e36a687"></a>

#### `journey-monthly-royalty` / `author-contract-onboarding#sign-author`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `sign-from-proposal.sample-manuscriptContractAuthorCreation` · `POST /sample-manuscripts/{sampleManuscriptId}/author-creations`
- **入口资格** 从 `author-contract-onboarding#sign-author#discover` 提供的当前关系 `ev:sign-author-creation` 进入
- **场景前置** `author-proposal-channel#sample-approved` · `author-proposal-channel#register-column` · `author-contract-onboarding#sign-author#discover`
- **资源绑定** `sampleManuscriptId` 来自 `capture_6_0`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-system-design"` · `planned_chapters` = `30` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-advance-payment` · `ev:request-manuscript-delivery` · `ev:request-royalty-settlement`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-sign-author"` · `$["planned_chapters"]` = `30` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-06T09:00:00Z"`

<a id="cap-write-sign-9caeefc3-5421-5800-936a-9f5a1-f209b08d66dd1fa92f7cab9035349e229c515501a16ad88d055b998fb7ec8203--interaction-fe962e84b7f5c2f79552ea3a3b5c7a2612caf563984b645313b168b140f9e077--c4a93f7eab1cbebd11cd4fd15944c03857222e13b97021482fee9ba6a986f8d8"></a>

#### `read.context-author-creation-0ad5b1432534` / `author-contract-onboarding#sign-author`

- **执行角色** `02bc0b92-4ba9-5fb9-91ed-0e11a40f9688`
- **入口操作** `sign-from-proposal.sample-manuscriptContractAuthorCreation` · `POST /sample-manuscripts/{sampleManuscriptId}/author-creations`
- **入口资格** 从 `author-contract-onboarding#sign-author#discover` 提供的当前关系 `ev:sign-author-creation` 进入
- **场景前置** `author-proposal-channel#sample-approved` · `author-proposal-channel#register-column` · `author-contract-onboarding#sign-author#discover`
- **资源绑定** `sampleManuscriptId` 来自 `journey-monthly-royalty_capture_6_0`
- **请求示例** `advance_minor` = `1500` · `breach_penalty_minor` = `10000` · `column_id` = `"column-system-design"` · `planned_chapters` = `30` · `royalty_rate_bps` = `3000` · `settlement_cycle_days` = `30`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-manuscript-deliveries` · `ev:child-royalty-settlements` · `ev:proposal` · `ev:subject`
- **响应中不可用的关系** `ev:request-advance-payment` · `ev:request-manuscript-delivery` · `ev:request-royalty-settlement`
- **详情读取** `GET /author-creations/{contractId}`
- **可读取的响应事实** `$["advance_minor"]` = `1500` · `$["breach_penalty_minor"]` = `10000` · `$["column_id"]` = `"column-system-design"` · `$["id"]` = `"author-onboarding-and-royalty-sign-author"` · `$["planned_chapters"]` = `30` · `$["royalty_rate_bps"]` = `3000` · `$["settlement_cycle_days"]` = `30` · `$["signed_at"]` = `"2026-08-06T09:00:00Z"`

<a id="cap-write-sign-dd9aada8-e838-53cb-9a7a-186a5-4adad11d830b4b20b04c07d710d2d880aa831cc57f095546090d1e7eff5f832d"></a>

## [签署编辑绩效约定书，双方权责自此成立](slices/cap-write-sign-dd9aada8-e838-53cb-9a7a-186a5-4adad11d830b4b20b04c07d710d2d880aa831cc57f095546090d1e7eff5f832d.json)

<a id="cap-write-sign-dd9aada8-e838-53cb-9a7a-186a5-4adad11d830b4b20b04c07d710d2d880aa831cc57f095546090d1e7eff5f832d--interaction-ee349e7efe0c7bf439d862025a4c75d2fbb2b6d1bc5033757467aa4d057b4073"></a>

### 负责专栏编辑（专栏编辑）与内容主编（内容平台）签署2026-Q3周期的《编辑绩效约定书》，确立自主申报目标与周度进度核验的权责。

- **角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **关联任务** [服务端](tasks.md#implementation-task-844c432cffdfdbafe311285c73809d1a9b9b15c32dddd38b25e0c728631d0a61) · [前端对接](tasks.md#implementation-task-1b4eacb3c2e4362052f6c239a54f7896aed46d6d664b4a33de625eadd985235c) · [HTTP 验收](tasks.md#implementation-task-dd2e76873d4b9ec9ba07d4b9f49e6979743cdc7c1afe7cc699a55724e26a87fe)
- **输入责任** `cycle_label` · `user` · `string` · 必填
- **输入责任** `signed_at` · `service` · `timestamp` · 禁填 · service-time
- **输入责任** `id` · `service` · `id` · 禁填 · service-id
- **成功结果** `dd9aada8-e838-53cb-9a7a-186a53d34c8f` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.id` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.signed_at` · `dd9aada8-e838-53cb-9a7a-186a53d34c8f.cycle_label`
- **失败与恢复** auth.unauthenticated · 停止当前操作
- **失败与恢复** input.missing\_required · 字段 `/cycle_label` · 停止当前操作

<a id="cap-write-sign-dd9aada8-e838-53cb-9a7a-186a5-4adad11d830b4b20b04c07d710d2d880aa831cc57f095546090d1e7eff5f832d--interaction-ee349e7efe0c7bf439d862025a4c75d2fbb2b6d1bc5033757467aa4d057b4073--8f2aa39b5e3faef815441d69dc9aaf1070e49e77bdce823a293d0b33722b2bac"></a>

#### `editor-goal-and-weekly-review#agree-performance`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `signContractEditorPerformance` · `POST /editor-performances`
- **请求示例** `cycle_label` = `"2026-Q3"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-editorial-goals` · `ev:child-weekly-reviews` · `ev:request-editorial-goal`
- **响应中不可用的关系** `ev:request-weekly-review`
- **详情读取** `GET /editor-performances/{contractId}`
- **可读取的响应事实** `$["cycle_label"]` = `"2026-Q3"` · `$["id"]` = `"editor-goal-and-weekly-review-agree-performance"` · `$["signed_at"]` = `"2026-08-01T10:00:00Z"`
- **拒绝条件** `HTTP 401` `auth.unauthenticated` · `HTTP 403` `role.forbidden` · `HTTP 422` `input.forbiddenField` `/signed_at` · `HTTP 422` `input.invalid` `/cycle_label`

<a id="cap-write-sign-dd9aada8-e838-53cb-9a7a-186a5-4adad11d830b4b20b04c07d710d2d880aa831cc57f095546090d1e7eff5f832d--interaction-ee349e7efe0c7bf439d862025a4c75d2fbb2b6d1bc5033757467aa4d057b4073--b9f18728927072434567a1cedfd41e0396fa442bb12eefa65ee5ea56823409cb"></a>

#### `read.context-editor-performance-8f69828a9eba` / `editor-goal-and-weekly-review#agree-performance`

- **执行角色** `91489615-bde4-5900-a033-1d89eca8a587`
- **入口操作** `signContractEditorPerformance` · `POST /editor-performances`
- **请求示例** `cycle_label` = `"2026-Q3"`
- **响应状态** `201`
- **响应提供的关系** `self` · `curies` · `collection` · `ev:child-editorial-goals` · `ev:child-weekly-reviews` · `ev:request-editorial-goal`
- **响应中不可用的关系** `ev:request-weekly-review`
- **详情读取** `GET /editor-performances/{contractId}`
- **可读取的响应事实** `$["cycle_label"]` = `"2026-Q3"` · `$["id"]` = `"editor-goal-and-weekly-review-agree-performance"` · `$["signed_at"]` = `"2026-08-01T10:00:00Z"`

## 计划缺口

- Story step monthly-author-royalty#topic-proposal is fragment.
- Story step monthly-author-royalty#sample-draft is fragment.
- Story step monthly-author-royalty#sample-approved is fragment.
- Story step monthly-author-royalty#subscribe-1 is fragment.
- Story step monthly-author-royalty#bill-1 is fragment.
- Story step monthly-author-royalty#payment-proof-slot is fragment.
- Story step monthly-author-royalty#paid-1 is fragment.
- Story step monthly-author-royalty#subscribe-1 is fragment.
- Story step monthly-author-royalty#bill-1 is fragment.
- Story step monthly-author-royalty#payment-proof-slot is fragment.
- Story step monthly-author-royalty#paid-1 is fragment.
- Story step monthly-author-royalty#sign-author is fragment.
- Story step monthly-author-royalty#request-advance is fragment.
- Story step monthly-author-royalty#pay-advance is fragment.
- Story step monthly-author-royalty#request-ch1 is fragment.
- Story step monthly-author-royalty#deliver-ch1 is fragment.
- Story step monthly-author-royalty#request-royalty is fragment.
- Story step monthly-author-royalty#settle-royalty is fragment.
- Story step prepaid-deduct#open-account is fragment.
- Story step prepaid-deduct#request-funding is fragment.
- Story step prepaid-deduct#confirm-funding is fragment.
- Story step prepaid-deduct#deduct-1 is fragment.
- Story step prepaid-deduct#deducted-1 is fragment.
- Story step reader-discontinued-refund#subscribe-1 is fragment.
- Story step reader-discontinued-refund#bill-1 is fragment.
- Story step reader-discontinued-refund#payment-proof-slot is fragment.
- Story step reader-discontinued-refund#paid-1 is fragment.
- Story step reader-discontinued-refund#topic-proposal is fragment.
- Story step reader-discontinued-refund#sample-draft is fragment.
- Story step reader-discontinued-refund#sample-approved is fragment.
- Story step reader-discontinued-refund#sign-author is fragment.
- Story step reader-discontinued-refund#request-advance is fragment.
- Story step reader-discontinued-refund#pay-advance is fragment.
- Story step reader-discontinued-refund#request-ch1 is fragment.
- Story step reader-discontinued-refund#breach-penalty is fragment.
- Story step reader-discontinued-refund#breach-penalty-paid is fragment.
- Story step reader-discontinued-refund#request-refund is fragment.
- Story step reader-discontinued-refund#refunded is fragment.
- Story step subscribe-core#subscribe-1 is fragment.
- Story step subscribe-core#bill-1 is fragment.
- Story step subscribe-core#payment-proof-slot is fragment.
- Story step subscribe-core#paid-1 is fragment.
- Story step subscribe-core#open is fragment.
- Story step subscribe-core#grant is fragment.
- Story step third-party-pay#mandate is fragment.
- Story step third-party-pay#authorize-debit is fragment.
- Story step third-party-pay#authorize is fragment.
- Story step third-party-pay#instruct is fragment.
- Story step third-party-pay#transfer is fragment.
- Service discovery has no separate domain implementation.
