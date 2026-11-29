---
title: "maimai DX Profile Card & Privacy Settings"
description: View your maimai DX profile card in McMai, customize what it displays, and use privacy settings to control who can query your top scores, song records, and progress.
---

# Personal Settings

McMai's settings show your in-game maimai DX profile card (nameplate, name, rating, and other player info), let you customize what it displays, and use privacy settings to control whether others can query your top scores, song records, and progress.

## View Profile Card

View your in-game profile card (the name plate, nickname, Rating, and other in-game player details).

**Command:** `/topboard [region]`

| Parameter | Description |
|-----------|-------------|
| Region | Optional, specify region (`cn`, `jp`, `intl`) |

---

## Profile Display Settings

Customize the fields displayed on your profile card.

**Command:** `/topsetting <action> [field]`

**Actions:**

| Action | Description |
|--------|-------------|
| `status` (or no argument) | View current settings |
| `show` | Show the specified field |
| `hide` | Hide the specified field |
| `reset` | Reset all settings to default |

**Available Fields:**

| Field | Description |
|-------|-------------|
| `nickname` | In-game nickname |
| `playcount` | Total play count |
| `本版本游玩次数` | Play count for the current version |
| `awake` | Total awakenings |
| `mile` | maimai mileage |
| `gift` | Partner gift count |
| `circle` | Circle / group |
| `banner` | Top banner image |
| `all` | Operate on all fields at once |

**Examples:**

| Command | Description |
|---------|-------------|
| `/topsetting` | View current settings |
| `/topsetting show playcount` | Show play count |
| `/topsetting hide nickname` | Hide nickname |
| `/topsetting show banner` | Show top banner |
| `/topsetting hide all` | Hide all fields |
| `/topsetting reset` | Reset to default |

---

## Privacy Settings

Control others' ability to query your data. See also [Account & Server → Privacy Settings](/en/commands/account#privacy-settings).

**Command:** `/privacy <action> [target]`

**Targets:**

| Target | Description |
|--------|-------------|
| `all` / `query` | Master switch — controls all query permissions |
| `b50` | Best 50 and other similar queries, plus PK and Rating improvement queries |
| `score` | Score (info), recent plays, and Rating history queries |
| `progress` | Completion table, progress, genre progress, and score list queries |

**Examples:**

| Command | Description |
|---------|-------------|
| `/privacy show` | View current permission config |
| `/privacy off all` | Block all queries from others |
| `/privacy off score` | Block only score queries from others |
| `/privacy reset` | Reset all query permissions to default |
