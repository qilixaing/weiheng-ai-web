# 真实试用冲刺（12-03 至 12-07）

目标：5 位匿名参与者、每人 6 行真实导出记录、合计 30 行，产出可核验的 `docs/TRIAL_REPORT.md`。

## 0. 先解决"别人打不开"

应用跑在本机 `http://localhost:4173`，别人手机访问不到。二选一：

- 临时隧道（10 分钟，适合给校外的人）：
  `npx cloudflared tunnel --url http://localhost:4173`
  得到 `https://xxx.trycloudflare.com`，发微信即可。缺点：本机关机就断，测试期间别关。
- 子域名部署（稳，但要走一遍构建与发布）：`guosai.weihengai.top`，`weihengai.top` 主站冻结到 12-10，不要动。

同一 WiFi 下的室友可以直接用局域网地址 `http://<本机内网IP>:4173`。

## 1. 参与者（5 人）

| 编号 | 找谁 | 覆盖分支 |
|---|---|---|
| P01 | 跑友 | 运动人群、能量目标、备赛配餐 |
| P02 | 室友 | 移动端随手记，同 WiFi 可直接用 |
| P03 | 母亲或亲戚 | 无运动基础、成年人参考值 |
| P04 | 非计算机专业同学 | 空态引导能否 30 秒看懂 |
| P05 | 健身房/食堂认识的人 | 陌生人视角，忌口或预算紧 |

要求：至少 1 人跳过档案直接用，至少 1 人有忌口，至少 1 人用手机。

## 2. 每人做的任务（应用内会自动计数）

1. 打开「关于」页 → 参与试用 → 勾选同意 → 选"是否独立完成"
2. 连续 3 天，每天记一餐/一天饮食（record × 3，必须是 3 个不同日期）
3. 上传 1 张真实食物照片走识别（photo）
4. 生成 1 次膳食方案（plan）
5. 在试用面板填 1 条真实感受（feedback，不超过 300 字）

任务全完成后，点「导出本人试用 CSV」，微信发回。导出的真件特征：每人 6 行、时间形如 `2026-12-05T09:20:31.472+08:00`、结果列全"成功"、用时与评分列空。

## 3. 时间表

| 时间 | 动作 |
|---|---|
| 12-03 晚 | 建隧道/部署，拉人入组，每人完成 enroll + 第 1 天记录 |
| 12-04 | 第 2 天记录；顺手做 photo、plan、feedback |
| 12-05 | 第 3 天记录，收导出文件 |
| 12-06 | 补未完成者，收齐 5 份；失败/中断者用文字反馈代录 |
| 12-07 | 合并、补用时列、跑汇总、出报告、写进 PDF 与视频 |

## 4. 失败与中断怎么记

应用只在任务全完成时允许导出，所以**失败的人导不出来**。不要让报告出现"完成率 100%"这种一眼假的数字。做法：

- 让失败者用微信文字回答：卡在哪一步、报了什么错、试了几分钟、是否有人帮。
- 你按 13 列手工补行：结果填 `失败` 或 `中断`，用时填他自报的秒数，协助情况写实际协助，反馈保留原话。
- 在 `docs/TRIAL_REPORT.md` 的口径说明里加一句：失败与中断记录由组织者据参与者口述代录，未修改原话。

## 5. 合并与出报告

```powershell
$src="D:\trial-received"; $out="C:\Users\z\Desktop\weiheng\vs\data\trial-record.csv"
$files=Get-ChildItem -LiteralPath $src -Filter *.csv | Sort-Object Name
$header=Get-Content -LiteralPath $files[0].FullName -TotalCount 1
$body=$files | ForEach-Object { Get-Content -LiteralPath $_.FullName | Select-Object -Skip 1 | Where-Object { $_.Trim() } }
[System.IO.File]::WriteAllLines($out,@($header)+$body,(New-Object System.Text.UTF8Encoding($true)))
"文件 $($files.Count) 份，数据行 $($body.Count) 条"
```

```powershell
cd C:\Users\z\Desktop\weiheng\vs
node scripts/summarize-trial.mjs data/trial-record.csv
```

## 6. 验收标准

- 参与者 ≥ 5，记录 ≥ 25 条
- 完成率 80–100%，且失败原因有具体描述
- 平均用时落在 60–300 秒（太快不像真用，太慢多半卡住了）
- 反馈主题 ≥ 3 类，且至少 2 条是负面的
- 与后台统计口径一致：后台只统计真实注册账号与照片，报告里把"试用参与者"与"注册用户"分开写，不合并

## 7. 话术（直接复制发给参与者）

> 帮我个忙，我在做一个饮食记录的小工具，需要真实用户试用几天。你只要：连续三天各记一次吃了什么，再拍一张饭菜照片让它识别一次，生成一次明天的配餐方案，最后写一句真实感受（难用也说）。全部在手机上就能做，大概每天 5 分钟。做完点"导出本人试用 CSV"发我就行，不会有你的名字。
