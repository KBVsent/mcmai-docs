---
title: "はじめに：Cain で maimai DX の成績を確認"
description: 数分で McMai を始めましょう。QQ・LINE・Discord で Cain を追加し、SEGA ID などを連携して maimai DX のデータを更新すれば、B50 や成績を確認できます。
---

# Cain Bot の使い方 {#はじめに}

McMai は、中国版・日本版・インターナショナル版に対応した maimai DX のスコア確認・分析プラグインです。QQ・Discord・LINE で Bot「Cain」を追加すると、B50 や楽曲ごとのスコア確認、譜面の難所の把握、自分に合ったレート上げ目標の確認ができ、フレンドや全プラットフォーム・全サーバーのプレイヤーとランキングで競えます。

## Cain を追加する {#bot-を追加する}

Cain は QQ・Discord・LINE で利用できます。**QR コードをスキャン、またはボタンをタップ**してご利用ください：

| QQ | Discord | LINE |
| :---: | :---: | :---: |
| <img src="/QQBot.png" alt="Cain QQ Bot QR コード" width="200" /> | <img src="/Discord.png" alt="Cain Discord Bot QR コード" width="200" /> | <img src="/Line.jpg" alt="Cain LINE 公式アカウント QR コード" width="200" /> |
| Bot を友達に追加<br>またはグループに招待 | Bot をサーバーに招待<br>または個人インストール | 公式アカウントを友だち追加<br>またはグループに招待 |
| [🔗 追加する](https://qun.qq.com/qunpro/robot/qunshare?robot_appid=102076996&robot_uin=3889001355) | [🔗 招待する](https://discord.com/oauth2/authorize?client_id=1455121113758830763) | [🔗 追加する](https://line.me/R/ti/p/@819jucvv) |

## 公式グループに参加する

公式グループに参加すれば、**インストール不要で Bot をそのまま利用**できます。交流やご意見もお気軽にどうぞ：

| QQ グループ | Discord 公式サーバー | LINE グループ |
| :---: | :---: | :---: |
| <img src="/QQ_Group.png" alt="McMai QQ 公式グループ QR コード" width="200" /> | <img src="/Discord_Guild.png" alt="McMai Discord 公式サーバー QR コード" width="200" /> | <img src="/Line_Group.png" alt="McMai LINE 公式グループ QR コード" width="200" /> |
| 公式交流グループ 1006348059 | 公式サーバーに参加<br>インストール不要ですぐ利用 | 公式グループに参加<br>グループ内の Bot をそのまま利用 |
| [🔗 参加する](https://qun.qq.com/universal-share/share?ac=1&authKey=a%2B7GQ%2FsIH%2FMzeTpaTR70%2FdDEvTk4%2Firp8W%2FvL1JvLBtM7AuNog3vs9S7uApshxyL&busi_data=eyJncm91cENvZGUiOiIxMDA2MzQ4MDU5IiwidG9rZW4iOiJnRFhqczMxYlZzQTVSNm9SZ1ZkOU1WNjJobTd4QzdyR3lyS1lwb0JOTlZTYmlSeVU1SnNKV2Z1bTVLYjBvR3BJIiwidWluIjoiMTQ4MTYxODMxOSJ9&data=m-7IeXvdz1a8EKGoCkMeid1DwluG3vH6z1sdNVC641CqCINiRQEE7WY-rowa5ZqB2blPVRLHqmPina6U02PZSw&svctype=4&tempid=h5_group_info) | [🔗 参加する](https://discord.gg/fvAU8sTcWz) | [🔗 参加する](https://line.me/ti/g/EKt3QG4bbX) |

## アカウント連携 & データ更新

個人データ照会機能を使うには、事前にアカウント連携とデータ更新が必要です。

**日本版 / インターナショナル版 ユーザー**

1. `/連携` を使って SEGA ID を連携する（インターナショナル版は[ログイントークン](/ja/commands/account#intl-token)も登録できます）
2. 連携ページで送信すると、その場でスコアが一度更新されます。以降は `/データ更新` で更新でき、自分のスコアを照会したときにも[自動更新](/ja/commands/account#auto-update)されます

**中国版ユーザー**

次のいずれかの方法でデータを更新できます：

- **NET WeChat 認証**：`/連携` を送り、連携ページで「中国版」→「NET」を選びます。設定手順は[中国版 NET 更新ガイド](/ja/guide/cn-net-update)を参照してください
- **MAID**：MAID（`SGWCMAID` で始まる 84 文字の文字列）を直接送信します
- **LXNS（落雪查分器）**：`/連携` を送り、連携ページで「中国版」→「LXNS」を選んで許可します。詳しくは [LXNS](/ja/commands/account#lxns) を参照してください

::: details MAID の取得方法
1. WeChat で「舞萌 | 中二」公式アカウントを開く
2. 「获取二维码」（QR コード取得）をタップ
3. QR コードページが表示される
4. QR コードを長押しでスキャンし、表示される `SGWCMAID` 文字列をコピーする
:::

連携ページでは、デフォルトで McMai の現在のサーバーも同時に切り替わります。手動で切り替える場合は、次のコマンドを使います：

| コマンド | 説明 |
|---------|------|
| `/鯖変更 jp` | 日本版に切り替え |
| `/鯖変更 intl` | インターナショナル版に切り替え |
| `/鯖変更 cn` | 中国版に切り替え（デフォルト）|

## 基本的な使い方

設定が完了したら、以下のコマンドをお試しください：

| コマンド | 説明 |
|---------|------|
| `/help` | 全コマンド一覧を表示 |
| `/b50` | Top 50 チャートを生成 |
| `/今日のmaimai` | 今日の運勢とおすすめ楽曲を表示 |

## 次のステップ

- [ユーザー名とフレンドシステム](/ja/guide/identity-and-friends) でユーザー名の設定とフレンド管理を確認する
- [コマンド一覧](/ja/commands/basic) ですべての利用可能なコマンドを確認する
