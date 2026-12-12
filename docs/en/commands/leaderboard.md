---
title: "maimai DX Song Rankings & Rating Leaderboard"
description: Check maimai DX global and group song rankings, total leaderboards, and rating rankings, and learn how to join, leave, and manage a group leaderboard with McMai.
---

# Leaderboard

McMai's leaderboards rank players on a maimai DX song across all platforms or within your group by achievement or DX score, rank players by the total of all their scores, and show global and group rating rankings. Group members can join or leave the group leaderboard, and group owners and admins can manage its members.

## Global Song Ranking

Query a song's ranking across all players, by achievement rate by default or by DX score.

**Command:** `/rank <song ID or name> [difficulty] [region] [dx] [page]`

**Parameters:**

| Parameter | Description | Default |
|-----------|-------------|---------|
| Song ID or name | Numeric ID or song title/alias | — |
| Difficulty | `green`, `yellow`, `red`, `purple`, `white` | `purple` (Master) |
| Region | `intl`, `jp`, `cn` | All regions |
| Order | `dx`: rank by DX score | Achievement rate |
| Page | 10 players per page, top 100 only; put it last | 1 |

**Examples:**

| Command |
|---------|
| `/rank 11451` |
| `/rank 潘多拉` |
| `/rank 11451 purple` |
| `/rank 11451 white jp` |
| `/rank 11451 purple cn` |
| `/rank 11451 dx` |
| `/rank 11451 2` |

::: tip What the image includes
The chart's score distribution (global or this group).
:::

::: tip Pages
`/rank`, `/grank`, `/toprating`, and `/grating` show 10 players per page, and the image tells you the command for the next page. On platforms that support buttons, tap the button to turn pages. Your own rank and the players around you appear only on page 1. Server-wide boards (`/rank`, `/toprating`) show the top 100 only.
:::

---

## Group Song Ranking

Query the achievement rate ranking for players in the current group.

**Command:** `/grank <song ID or name> [difficulty] [region] [dx] [page]`

Same parameters as `/rank`. Add a page number at the end to see lower ranks. The region parameter also accepts `all`, which lists scores from third-party sources such as [LXNS](/en/commands/account#lxns) and [custom data sources](/en/guide/custom-data-source) alongside the International, Japan, and China Servers: when a player has International, Japan, or China Server scores, those take precedence; only otherwise is the third-party source used, and the source is marked on the board.

**Examples:**

| Command |
|---------|
| `/grank 11451` |
| `/grank 潘多拉 purple` |
| `/grank 11451 white cn` |
| `/grank 11451 all` |
| `/grank 11451 dx` |
| `/grank 11451 2` |

<ShowcaseFigure shot="grank" />

---

## Total Leaderboard {#total}

Write `total` in place of the song in `/rank` or `/grank` to rank players by the sum of achievement rates across all their scores; add `dx` to rank by the sum of DX scores instead. Give a difficulty to count only that difficulty; without one, all difficulties are counted.

**Commands:** `/rank total [difficulty] [region] [dx] [page]`, `/grank total [difficulty] [region] [dx] [page]`

- **Region**: defaults to your current account's server (song rankings default to all regions). `/grank total` also accepts `all` to include third-party sources.
- **Page**: as with song rankings, put it last.

**Examples:**

| Command | Description |
|---------|-------------|
| `/rank total` | Server-wide total achievement ranking |
| `/rank total dx` | Server-wide total DX score ranking |
| `/rank total white` | Re:MASTER scores only |
| `/grank total dx` | Group total DX score ranking |
| `/grank total purple jp 2` | Group total MASTER achievement on the Japan Server, page 2 |

---

## Global Rating Ranking {#global-rating}

Query the Rating ranking of all players on one server, top 100 only.

**Command:** `/toprating [region] [page]`

| Parameter | Description | Default |
|-----------|-------------|---------|
| region | `intl`, `jp`, `cn` (or their Chinese names) | Your current account's server |
| page | 10 players per page | 1 |

**Examples:**

| Command |
|---------|
| `/toprating` |
| `/toprating jp` |
| `/toprating 2` |

As with the [Group Rating Ranking](#group-rating-ranking), only records from the current version count: players who haven't updated since their server's latest major version launched are left out. If you're outside the top 100, page 1 still shows your own rank.

---

## Group Rating Ranking

Query the Rating ranking of players in the current group.

**Command:** `/grating [region] [page]`

| Parameter | Description | Options |
|-----------|-------------|---------|
| region | Filter by region (optional); `all` also counts scores from third-party sources, with the same rules as [Group Song Ranking](#group-song-ranking) | `intl`, `jp`, `cn` (or their Chinese names), `all` |
| page | 10 players per page (optional) | `2` |

**Examples:**

| Command |
|---------|
| `/grating` |
| `/grating jp` |
| `/grating 国服` |
| `/grating all` |
| `/grating jp 2` |

::: tip What the image includes
The group's Rating distribution, plus overview stats such as total players, average, highest, and median.
:::

::: tip Only records from the current version count
Each player on the board shows when they last updated their records. Players who haven't updated since their server's latest major version launched are left out of the ranking, the distribution, and the player count; the image notes how many were left out. If your own records are out of date, update them to get back on the board.
:::

---

## Join Group Leaderboard

You join the current group's leaderboard automatically when you update your data or query B50, B40, AP50, PC50, or a similar score image in the group. Use this command to rejoin after leaving, or to join without running a query.

**Command:** `/gjoin`

---

## Leave Group Leaderboard

Remove yourself from the current group's leaderboard.

**Command:** `/gleave`

---

## Group Leaderboard Management (Owner / Admins)

Group owners or admins can remove a member from this group's leaderboard, or restore them.

::: info QQ platform only
This feature is available only to group owners / admins on the QQ platform.
:::

**Commands:** `/gban <#query ID or #username>`, `/gunban <#query ID or #username>`

**Note:** Copy the target member's `#`-prefixed query ID or username exactly as shown on the group leaderboard. A removed member cannot rejoin on their own; an admin must restore them with `/gunban`.

**Examples:**

| Command | Description |
|---------|-------------|
| `/gban #mc00000` | Remove the member from this group's leaderboard |
| `/gban #Sakura` | Same, using a username |
| `/gunban #mc00000` | Restore the member to this group's leaderboard |
