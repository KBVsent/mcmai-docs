---
title: "Getting Started: Check maimai DX Scores with Cain"
description: Start using McMai in minutes. Add Cain on QQ, LINE, or Discord, bind your SEGA ID or a China Server data source, and start checking your maimai DX B50 and scores.
---

# Getting started with Cain Bot {#getting-started}

McMai is a maimai DX score tracking and analysis plugin for International, Japan, and China Server players. Add the bot Cain on QQ, Discord, or LINE to check your B50 and song scores, see what makes each chart hard, get personalized Rating targets, and compete with friends and players across every platform and server.

## Add Cain {#add-the-bot}

Cain is available on QQ, Discord, and LINE. **Scan the QR code or tap the button** below to get started:

| QQ | Discord | LINE |
| :---: | :---: | :---: |
| <img src="/QQBot.png" alt="Cain QQ Bot QR Code" width="200" /> | <img src="/Discord.png" alt="Cain Discord Bot QR Code" width="200" /> | <img src="/Line.jpg" alt="Cain LINE Official Account QR Code" width="200" /> |
| Add the bot as a friend<br>or invite it to a group | Invite the bot to your server<br>or install it as a user app | Add the official account<br>or invite it to a group chat |
| [🔗 Add](https://qun.qq.com/qunpro/robot/qunshare?robot_appid=102076996&robot_uin=3889001355) | [🔗 Invite](https://discord.com/oauth2/authorize?client_id=1455121113758830763) | [🔗 Add](https://line.me/R/ti/p/@819jucvv) |

## Join an Official Group

You can also join an official group to **use the bot without installing anything**, and share feedback with the community:

| QQ Group | Official Discord Server | LINE Group |
| :---: | :---: | :---: |
| <img src="/QQ_Group.png" alt="McMai Official QQ Group QR Code" width="200" /> | <img src="/Discord_Guild.png" alt="McMai Official Discord Server QR Code" width="200" /> | <img src="/Line_Group.png" alt="McMai Official LINE Group QR Code" width="200" /> |
| Official group 1006348059 | Join the official server<br>and use it without installing | Join the official group<br>where the bot is already available |
| [🔗 Join](https://qun.qq.com/universal-share/share?ac=1&authKey=a%2B7GQ%2FsIH%2FMzeTpaTR70%2FdDEvTk4%2Firp8W%2FvL1JvLBtM7AuNog3vs9S7uApshxyL&busi_data=eyJncm91cENvZGUiOiIxMDA2MzQ4MDU5IiwidG9rZW4iOiJnRFhqczMxYlZzQTVSNm9SZ1ZkOU1WNjJobTd4QzdyR3lyS1lwb0JOTlZTYmlSeVU1SnNKV2Z1bTVLYjBvR3BJIiwidWluIjoiMTQ4MTYxODMxOSJ9&data=m-7IeXvdz1a8EKGoCkMeid1DwluG3vH6z1sdNVC641CqCINiRQEE7WY-rowa5ZqB2blPVRLHqmPina6U02PZSw&svctype=4&tempid=h5_group_info) | [🔗 Join](https://discord.gg/fvAU8sTcWz) | [🔗 Join](https://line.me/ti/g/EKt3QG4bbX) |

## Bind Your Account & Update Data

You need to bind your account and update data before using personal data queries.

**International / Japan Server Users**

1. Use `/bind` to bind your SEGA ID (International Server users can also submit a [sign-in token](/en/commands/account#intl-token))
2. Submitting the binding page updates your scores right away; after that, use `/update` to update, and querying your own scores also [updates automatically](/en/commands/account#auto-update)

**China Server Users**

Update your data in either of these ways:

- **NET WeChat authorization**: use `/bind` and choose "China" → "NET" on the binding page. See the [China Server NET Update Guide](/en/guide/cn-net-update) for setup
- **MAID**: send your MAID (an 84-character string starting with `SGWCMAID`) directly
- **LXNS**: use `/bind` and choose "China" → "LXNS" on the binding page to authorize. See [LXNS](/en/commands/account#lxns)

::: details How to get your MAID?
1. Open the "舞萌 | 中二" (Maimai | Chunithm) official WeChat account
2. Tap "获取二维码" (Get QR Code)
3. A QR code page will open
4. Long-press the QR code to scan, then copy the `SGWCMAID` string that appears
:::

By default, the binding page also switches McMai's current region. To switch manually, use these commands:

| Command | Description |
|---------|-------------|
| `/switchserver intl` | Switch to International Server |
| `/switchserver jp` | Switch to Japan Server |
| `/switchserver cn` | Switch to China Server (default) |

## Basic Usage

Once set up, try these common commands:

| Command | Description |
|---------|-------------|
| `/help` | View all available commands |
| `/b50` | Generate your Top 50 chart |
| `/maitoday` | View today's fortune & recommended songs |

## Next Steps

- See [Username & Friend System](/en/guide/identity-and-friends) to learn how to set up a username and manage friends
- See [Command Reference](/en/commands/basic) for all available commands
