---
title: "Usernames & Friends: Look Up Friends' maimai DX Scores"
description: Learn how McMai usernames and friend slots let you look up friends' maimai DX scores on QQ, where mentions are unavailable, and compare results with pk50 score PK.
---

# Username & Friend System

## Why Does This System Exist?

On the QQ platform, the Bot has a limitation: **it cannot read @ mention data from messages**. This means you cannot query another player's scores by simply mentioning them, as you might on other platforms.

At the same time, the internal user IDs used by McMai are not visible to regular users and are inconvenient to type manually.

To solve this, McMai introduces a **username** system: once you set a username, others can use `#username` to target you in queries.

However, usernames can be hard to remember or may change over time — that's where the **friend system** comes in. Add frequently queried players as friends, then reference them with `#friend1` at any time, with no need to memorize their username, and updates to their username won't affect you.

---

## Username

### What is a username for?

Once you set a username, you have a recognizable identity in McMai:

- **Others can query your data using `#username`**, e.g. `/b50 #MaiPlayer`
- Others can add you as a friend using your username

::: tip
Username is the primary way for others to find and query you on QQ. If you want groupmates to query you or challenge you to a PK, set a username first.
:::

### How to set a username?

**Command:** `/setname <username>`

**Rules:**
- Up to 10 characters
- May contain Chinese characters, hiragana, katakana, letters, and digits, but cannot be purely numeric
- Half-width katakana and full-width letters or digits are converted automatically; names that look confusingly similar to an existing username can't be used
- Must be globally unique
- After setting, you must wait **3 days** before changing it again — choose carefully

| Command | Description |
|---------|-------------|
| `/setname MaiPlayer` | Set username to MaiPlayer |
| `/setname clear` | Delete current username |
| `/setname` | View current username |

---

## Friend System

### What is the friend system for?

While usernames solve the "how to find someone" problem, they still have drawbacks:

- Usernames may be long or hard to remember
- If someone changes their username, you need to learn the new one

The friend system is designed for exactly this. Save up to **3 players** in friend slots, then:

- **Query friends directly with `#friend1`, `#friend2`, `#friend3`** — no need to remember usernames
- When you look up your own score on a song with `/info <song>`, your friends' scores on that song are listed too
- **If a friend changes their username, your friend reference still works** — the system always tracks the account
- Challenge any friend to a B50 PK comparison at any time

### How to manage friends?

**Command:** `/friend`

| Command | Description |
|---------|-------------|
| `/friend list` | View your 3 friend slots |
| `/friend add #username` | Add a friend by username (auto-fills first empty slot) |
| `/friend add #username 2` | Add a friend to a specific slot (overwrites existing) |
| `/friend del 1` | Remove friend in slot 1 |

### How to use friend slots in queries?

Once friends are added, use `#friendN` in any command that supports a target:

| Example | Description |
|---------|-------------|
| `/b50 #friend1` | View friend 1's Best 50 |
| `/info 潘多拉` | View your and your friends' scores on this song |
| `/pk50 #friend1` | PK against friend 1 |

::: tip Multilingual Support
Friend slots also support localized notation, such as Japanese `#フレンド1`.
:::

---

## Score PK (pk50)

`/pk50` pits you against another player on the charts you've both played: the two of you take turns picking your own highest-RA charts to build a chart set (up to 35 old-version + 15 new-version charts), and whoever has the higher Rating on that set wins. See [PK B50](/en/commands/b50#pk-b50) for the full rules.

**Command:** `/pk50 [target]`

| Example | Description |
|---------|-------------|
| `/pk50 #MaiPlayer` | PK against a player by username |
| `/pk50 #friend1` | PK against friend 1 |
| `/pk50` | Random opponent with a similar Rating on the same server |

::: warning Note
Before starting a PK, both players must have updated their B50 data (`/update`), the opponent's B50 privacy must be public, and the two of you must share at least 10 charts.
:::

---

## Specifying a Query Target

Most McMai commands support an optional target at the end to query a specific player instead of yourself:

| Syntax | Description |
|--------|-------------|
| (empty) | Query yourself (default) |
| `#username` | Query by username |
| `#query ID` | Query by the `#mc`-prefixed query ID |
| `#friend1` / `#friend2` / `#friend3` | Query the player in the corresponding friend slot |

Resolution priority: `#friendN` > `#query ID` > `#username` > default (self)
