---
title: "快速开始：添加该隐 Bot 查询 maimai 成绩"
description: 几分钟上手 McMai：在 QQ、LINE 或 Discord 添加该隐 Bot，绑定 SEGA ID，或用国服 NET、MAID、落雪查分器更新 maimai 数据，开始查询 B50 与成绩。
---

# 该隐 Bot 使用指南 {#快速开始}

McMai 是提供 maimai DX 查分与分析功能的插件，支持国服、日本服和国际服。在 QQ、Discord 或 LINE 上添加 Bot「该隐」，即可查询 B50 与单曲成绩、了解谱面难点、获取个性化上分推荐，并与好友及全平台、全区服的玩家比拼排名。

## 添加该隐 Bot {#添加-bot}

该隐可在 QQ、Discord 和 LINE 使用，**扫描下方二维码，或点击按钮**即可使用：

| QQ | Discord | LINE |
| :---: | :---: | :---: |
| <img src="/QQBot.png" alt="该隐 QQ Bot 二维码" width="200" /> | <img src="/Discord.png" alt="该隐 Discord Bot 二维码" width="200" /> | <img src="/Line.jpg" alt="该隐 LINE 官方账号二维码" width="200" /> |
| 添加机器人好友<br>或将其拉入群聊使用 | 邀请 Bot 加入你的服务器<br>或者作为个人安装 | 添加官方账号好友<br>或将其邀请进群聊使用 |
| [🔗 点击添加](https://qun.qq.com/qunpro/robot/qunshare?robot_appid=102076996&robot_uin=3889001355) | [🔗 点击邀请](https://discord.com/oauth2/authorize?client_id=1455121113758830763) | [🔗 点击添加](https://line.me/R/ti/p/@819jucvv) |

## 加入官方群组

也可以直接加入官方群组，**无需安装即可使用 Bot**，同时欢迎在群内交流与反馈意见：

| QQ 群 | Discord 官方服务器 | LINE 群组 |
| :---: | :---: | :---: |
| <img src="/QQ_Group.png" alt="McMai QQ 官方群二维码" width="200" /> | <img src="/Discord_Guild.png" alt="McMai Discord 官方服务器二维码" width="200" /> | <img src="/Line_Group.png" alt="McMai LINE 官方群组二维码" width="200" /> |
| 官方交流群 1006348059 | 加入官方服务器<br>无需安装直接使用 | 加入官方群组<br>群内已有 Bot 可直接使用 |
| [🔗 点击加入](https://qun.qq.com/universal-share/share?ac=1&authKey=a%2B7GQ%2FsIH%2FMzeTpaTR70%2FdDEvTk4%2Firp8W%2FvL1JvLBtM7AuNog3vs9S7uApshxyL&busi_data=eyJncm91cENvZGUiOiIxMDA2MzQ4MDU5IiwidG9rZW4iOiJnRFhqczMxYlZzQTVSNm9SZ1ZkOU1WNjJobTd4QzdyR3lyS1lwb0JOTlZTYmlSeVU1SnNKV2Z1bTVLYjBvR3BJIiwidWluIjoiMTQ4MTYxODMxOSJ9&data=m-7IeXvdz1a8EKGoCkMeid1DwluG3vH6z1sdNVC641CqCINiRQEE7WY-rowa5ZqB2blPVRLHqmPina6U02PZSw&svctype=4&tempid=h5_group_info) | [🔗 点击加入](https://discord.gg/fvAU8sTcWz) | [🔗 点击加入](https://line.me/ti/g/EKt3QG4bbX) |

::: tip QQ Bot 使用小提示
在 QQ 中可以输入 `/` 快速触发指令菜单，还可以使用 `/c` 通用前缀直接发送指令，无需手动 @ Bot。详见 [QQ Bot 使用小提示](/guide/qqbot-tips)。
:::

## 绑定账号 & 更新数据

使用 Bot 进行个人数据查询前，需要先完成账号绑定并更新数据。

**国服用户**

可选择以下任一方式更新数据：

- **NET 微信授权**：使用 `/绑定` 指令，在绑定页选择「国服」→「NET」，设置步骤见[国服 NET 更新教程](/guide/cn-net-update)
- **MAID**：直接发送 MAID（`SGWCMAID` 开头的 84 位字符串）
- **落雪查分器**：使用 `/绑定` 指令，在绑定页选择「国服」→「落雪」完成授权，见[落雪查分器](/commands/account#lxns)

::: details 如何获取 MAID？
1. 进入「舞萌 | 中二」公众号
2. 点击「获取二维码」
3. 打开二维码界面
4. 长按扫描，复制出现的 `SGWCMAID` 开头字符串
:::

**日本服 / 国际服用户**

1. 使用 `/绑定` 指令绑定 SEGA ID（国际服也可以提交[登录令牌](/commands/account#intl-token)）
2. 绑定页提交后会立即更新一次成绩；之后可使用 `/更新记录` 更新，查询自己的成绩时也会[自动更新](/commands/account#auto-update)

绑定页默认会同时切换 McMai 的当前区服。需要手动切换时，使用以下指令：

| 指令 | 说明 |
|------|------|
| `/切换服务器 cn` | 切换到国服（默认）|
| `/切换服务器 jp` | 切换到日本服 |
| `/切换服务器 intl` | 切换到国际服 |

## 基本使用

完成绑定后，可以尝试以下常用指令：

| 指令 | 说明 |
|------|------|
| `/帮助` | 查看所有可用指令 |
| `/b50` | 查询你的 Best 50 成绩 |
| `/今日舞萌` | 查看今日运势 |

## 下一步

- 查看 [用户名与好友系统](/guide/identity-and-friends) 了解如何设置用户名和管理好友
- 查看 [指令参考](/commands/basic) 了解所有可用指令
