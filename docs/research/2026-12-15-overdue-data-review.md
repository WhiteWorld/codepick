# 三条过期资料的文档复核 — 2026-12-15（Asia/Shanghai）

`content:check -- --strict` 与基线自 2026-11-25 / 2026-12-03 起一直只因三条 `next_review_due` 过期失败：

- `data/tools/yap.yaml`（next_review_due 2026-11-25）
- `data/apis/ark-coding-plan.yaml`（next_review_due 2026-12-03）
- `data/apis/zhipu-coding-plan.yaml`（next_review_due 2026-12-03）

这使任何 PR 的 CI 都无法通过，包括每日新文 Draft PR #174。本次按官方公开页面做文档复核后，才把三条的 `last_full_review` 改为 2026-12-15、`next_review_due` 改为 2027-01-14（保持 30 天周期）。没有改基线文件，没有放宽检查。评分保持原值，没有安装、登录、购买或查看账单。

这三条与今日新文放在同一个 PR 里，是为了让新文能通过既有基线检查；它们是单独说明的资料维护，不算当日新文。

原始抓取在 `/workspace/codepick-daily-2026-12-15/evidence/overdue/`。公开 GET 于 2026-12-15 10:12–10:18（Asia/Shanghai），均 HTTP 200。智谱订阅页是前端渲染，静态 HTML 不含价格，价格由浏览器只读查看，截图 `zhipu-glm-coding-quarterly.png`、`zhipu-glm-coding-annual.png`，查看时间约 10:17。

## Yap

- 定价页仍写月付 $6.90、年付 $69；另列一次性一年 $69（不续订）、Setapp 版、团队价 3 人起每人每年 $55.20。
- 下载页仍写邮箱账号 3 天、不要银行卡，之后银行卡 10 天试用。
- GitHub 发布：最新 Windows 安装包 v0.7.89（2026-12-07），最新 Android 包 v0.7.90（2026-12-13）。`current_version` 从 0.7.50 改为 0.7.89（最新 Windows 包）。Mac 包仍未印版本号。
- v0.7.89 发布说明新增 Words 自定义词表；Windows 页写 Words 可用于 Mac、Windows 和 iPhone，Android 随后支持。原 cons「没有自定义词表」已改正。
- 隐私政策仍写订阅检查会带上当天完成的听写条数。Windows 直接安装包仍写尚未代码签名。

## 火山方舟 Coding Plan

- 折扣规则页（最近更新 2026.11.19 15:45:52）仍列 Lite 原价 40 元、Pro 原价 200 元，并写「当前活动已结束」。两档 `limits` 从「活动至 2026-11-08」改为原价并注明活动已结束。
- 套餐概览（更新时间 2026-12-10）模型表有 glm-5.4；模型上线公告写 glm-5.4 于 11.25 发布。已加入 `supported_models`。
- kimi-k3：套餐概览仍标「即将下线」；下线公告写 2026-11-25 14:00:00（UTC+8）停止服务；「已下线模型」表没有列 kimi-k3。保留 kimi-k3，并在备注记录这处不一致。
- 未登录控制台，未购买。

## 智谱 GLM Coding Plan

- 订阅页：连续包月 Lite/Pro/Max ¥118/¥538/¥1078 每月；连续包季 8 折 ¥94.4/¥430.4/¥862.4 每月（划线原价）；连续包年 7 折 ¥82.6/¥376.6/¥754.6 每月（划线原价）。季付、年付都按 /月 显示，没有每季或每年总价。
- 套餐概览：所有套餐均支持 GLM-5.4、GLM-5.3、GLM-5.3-Flash。GLM-5.4 已加入 `supported_models`，`current_version` 改为「GLM-5.4 / GLM-5.3 / GLM-5.3-Flash」。
- 积分额度仍为 Lite 2,000/5h、10,000/周；Pro 12,000/60,000；Max 28,000/140,000。
- 页面写 11 月 24 日至 12 月 24 日 GLM-5.3-Flash 按原抵扣系数 50% 结算。
- 未购买，未查看账单。
