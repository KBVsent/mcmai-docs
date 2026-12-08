---
title: "maimai DX Plate Progress & Level Completion Tracker"
description: Track maimai DX chart progress and score stats over any scope of level, constant, difficulty, genre, or version with McMai, check version plate progress, and filter your score list by AP/FC, FS/FDX, rank, DX stars, and more.
---

# Progress

With McMai's progress commands you can set any scope by level, constant, difficulty, genre, version, and more, and see how many maimai DX charts in it you've cleared to a target like SSS, FC, AP, or a specific achievement rate. You can also see which songs remain for a version plate (such as circle sss or prism ap), and filter your full score list by difficulty, grade, achievement, version, and more with `/scorelist`.

## Progress

Check target progress or score stats for the charts in a scope, or check version plate progress.

**Command:** `/progress [scope] [target] [filter] [page]`

There are three uses: with a target it shows **chart progress**, without a target it shows **score stats**, and when the first argument is a version it shows **plate progress**. Sending the command with no arguments gives a short guide, and `/progress help` lists every parameter. If a parameter is wrong, the bot replies with the correct form.

You can look up another player by adding `#username` (they must allow progress queries).

### Scope

Combine any of the conditions below. Leave them all out to cover every chart.

| Type | Form | Example |
|------|------|---------|
| Level | `1`–`15`, optionally with `+`; ranges and operators allowed | `13+`, `13-14+`, `>=14` |
| Constant | One decimal place; ranges and operators allowed | `13.7`, `13.5-14.0`, `>=13.5` |
| Difficulty | `bas`, `adv`, `exp`, `mas`, `rem` (or `green` … `white`); several allowed | `mas rem` |
| Chart type | `sd` (standard chart), `dx` (DX chart) | `dx` |
| Genre | `anime`, `niconico`, `touhou`, `game`, `ongeki`, `original`, `utage` | `touhou` |
| New / old | `new` (new version), `old` (old version) | `new` |
| Version | Plate character, English version alias, or China Server version name (or just the year); ranges and operators allowed | `双`, `buddies+`, `舞萌DX2025`, `>=buddies`, `festival-buddies` |

::: warning Put the version after another condition
When the first argument is a version, the command runs as [plate progress](#plate-progress). To use a version as a scope, write it after another condition, e.g. `/progress 13 buddies sss` or `/progress sss+ >=buddies`.
:::

::: tip Words shared with versions
`紫`, `白`, and `green` mean difficulties; for those versions write `murasaki` (紫), `milk` (白), or `超` (GreeN). `maimai` means the version; for the genre write `original`.
:::

### Target

Give at most one. It means that tier or better, so `fc` also counts FC+ and AP.

| Type | Values |
|------|--------|
| Grade | `s`, `s+`, `ss`, `ss+`, `sss`, `sss+`, etc. |
| Combo | `fc`, `fc+`, `ap`, `ap+` |
| Sync | `fs`, `fs+`, `fdx`, `fdx+` |
| DX star level | `1star` – `7star` (`7star` is theoretical DXScore 100%) |
| Achievement | Must include `%`, e.g. `100.3%` |

**Grade Reference:**

| Grade | Achievement Rate |
|-------|-----------------|
| `S` | ≥ 97.0000% |
| `S+` | ≥ 98.0000% |
| `SS` | ≥ 99.0000% |
| `SS+` | ≥ 99.5000% |
| `SSS` | ≥ 100.0000% |
| `SSS+` | ≥ 100.5000% |

### Filters and Pages

| Filter | When |
|--------|------|
| `completed`, `unfinished`, `notstarted` | With a target |
| `played`, `unplayed` | Without a target |

Without a filter the result is a single page that shows only part of each group. Add a filter to page through the charts, with the page number last.

### Chart Progress

With a target, see how the charts in the scope stand against it.

**Examples:**

| Command | Description |
|---------|-------------|
| `/progress 13+ sss` | SSS progress on 13+ charts |
| `/progress 14 mas rem fc` | FC progress on level 14 MASTER and Re:MASTER charts |
| `/progress 13.5-14.0 100.3%` | Progress toward 100.3% on charts with constants 13.5–14.0 |
| `/progress touhou ap unfinished` | Touhou charts you haven't AP'd yet |
| `/progress 13 buddies sss` | SSS progress on level 13 charts from BUDDiES |
| `/progress sss+ >=buddies` | SSS+ progress on every chart from BUDDiES onward |
| `/progress 14 ap unfinished 2` | Level 14 charts you haven't AP'd yet, page 2 |

::: tip What the image shows
- A completion ring and a completion matrix, with columns by constant when the scope sits within one level or a narrow constant range, and by level otherwise.
- Unfinished charts show how far they are from the target; when only a few remain, they are listed at the top of the image.
- Once every chart meets the target, the image shows how many already meet the next tier. With 30 or more charts in the scope, an honor board is added, listing the 5 highest scores and the 5 that cleared the target by the narrowest margin.
:::

### Score Stats

Without a target, the command shows score stats for the scope: play coverage and average achievement, grade / combo / sync / DX star distributions (unplayed charts included), and the play count and average achievement for each difficulty × constant. Add `played` or `unplayed` to page through those charts.

**Examples:**

| Command | Description |
|---------|-------------|
| `/progress 13+` | Score stats for 13+ |
| `/progress 14 mas` | Score stats for level 14 MASTER charts |
| `/progress touhou` | Score stats for the Touhou genre |
| `/progress >=14 dx played` | DX charts at level 14 and above that you've played |
| `/progress 13+ unplayed 2` | 13+ charts you haven't played, page 2 |

### Plate Progress {#plate-progress}

Query completion progress for a version plate (e.g. `circle sss`, `prism ap`). The version must be the first argument.

**Format:** `/progress <version> <plate level> [page]`

| Plate Level | Requirement |
|-------------|-------------|
| `fc` | FC all songs |
| `sss` | SSS all songs |
| `ap` | AP all songs |
| `fdx` | FDX all songs |

Use English version name aliases such as `circle`, `prism`, `plus`, `buddies`, `festival`, `universe`, `splash`, and `dx`. Plate characters (such as `丸`, `鏡`) with the Chinese plate levels `极` (FC), `将` (SSS), `神` (AP), and `舞舞` (FDX) also work, e.g. `/progress 丸 将`.

For the 霸者 plate, write `/progress ba`.

**Examples:**

| Command |
|---------|
| `/progress circle sss` |
| `/progress plus fc` |
| `/progress prism ap 2` |

::: tip
A plate character and its plate level can be written together: `/progress 丸将` works the same as `/progress 丸 将`.
:::

<ShowcaseFigure shot="plate" />

---

## Score List

Query your full score list for a specified level or constant, with multi-dimensional filtering and sorting.

**Command:** `/scorelist [level or constant] [filters...] [sort] [page]`

**Level / constant:** a level (e.g. `13`, `13+`) or a constant (e.g. `13.7`), or a range such as `13-14+` or `13.5-14.0`.

**Filters (combine freely):**

| Type | Values |
|------|--------|
| Difficulty | `green`, `yellow`, `red`, `purple`, `white`; several allowed (e.g. `purple white`) |
| Combo | `ap`, `ap+` / `app`, `fc`, `fc+` / `fcp`, `cun` (near miss) |
| Sync | `fs`, `fs+` / `fsp`, `fdx`, `fdx+` / `fdxp` |
| Grade | `sss+`, `sss`, `ss+`, `ss`, `s+`, `s`, `aaa`, `aa`, `a`, `bbb`, `bb`, `b`, etc. |
| Achievement | Must include `%`, e.g. `100.5%`, `100%-100.5%` (the theoretical max is `101%`) |
| Song rating | `ra` with a number, e.g. `ra>=300`, `ra300-310` |
| Chart type | `dx`, `sd` |
| DX star level | `1star` – `7star` (based on DX score; `7star` = theoretical DX score) |
| Genre | `anime`, `niconico`, `touhou`, `game`, `ongeki`, `original` |
| New / old | `new` (new version), `old` (old version) |
| Game version | Plate character (e.g. `双`, `鏡`, `丸`) English version alias (e.g. `buddies`, `prism`; use `deluxe` for the original でらっくす, since bare `dx` means DX charts), or China Server version name (e.g. `舞萌DX2025`, or just the year `2025`); Plus versions end with `+`, e.g. `buddies+` |

::: tip 紫, 白, and green are difficulties
In the score list, `紫`, `白`, and `green` mean difficulties. To filter by those versions, write `murasaki` (紫), `milk` (白), or `超` (GreeN).
:::

**Operators (every filter except difficulty, chart type, genre, and new / old):**

| Form | Meaning |
|------|---------|
| Bare (e.g. `fc`, `sss`) | Combo / Sync include higher tiers (`fc` includes FC+, AP, etc.); everything else is an exact match (`sss` means SSS only, not SSS+) |
| `=` (e.g. `=fc`) | Exact match, e.g. `=fc` shows only charts that are exactly FC (not yet FC+) |
| `>=` / `>` (e.g. `>=s`, `>s`) | Upward; `>=` includes the tier itself, `>` doesn't |
| `<=` / `<` (e.g. `<=s`, `<fc`) | Downward; `<=` includes the tier itself, `<` doesn't |
| `low-high` (e.g. `s-sss`), or both `>=s <sss` | Limits both ends |

Versions compare by release order, so `>=buddies` means BUDDiES and later.

If an argument isn't recognized, the bot tells you which one and suggests what you may have meant. The result image lists the conditions you queried and breaks down the matching scores by grade, combo, sync, and DX stars.

**Sort:** `sort:X` (descending by default), or `sort:X+` (ascending) / `sort:X-` (descending)

Sortable fields: `ra` (Rating contribution), `acc` (achievement rate), `dx` (DX score), `ds` (constant)

**Examples:**

| Command | Description |
|---------|-------------|
| `/scorelist 13+` | List all 13+ scores |
| `/scorelist 14 fc` | Filter FC and above |
| `/scorelist 14 =fc` | Show only exactly FC (not FC+) |
| `/scorelist 14 ap 2` | Filter AP and above, page 2 |
| `/scorelist 13+ purple white =fc` | Exactly-FC MASTER and Re:MASTER charts at 13+ |
| `/scorelist 14 dx sss` | DX charts with exactly SSS (not SSS+) |
| `/scorelist 14 dx >=sss` | DX charts with SSS and above |
| `/scorelist >=s <sss` | Scores from S up to, but not including, SSS (or `s-sss`) |
| `/scorelist 13.5-14.0 touhou` | Touhou songs with constants 13.5–14.0 |
| `/scorelist 14 >=100.4%` | Level 14 scores at 100.4% and above |
| `/scorelist ra>=300` | Scores worth 300 song rating or more |
| `/scorelist 14 sort:ra-` | Sort by Rating contribution descending |
| `/scorelist >=5star` | DX star level 5 and above |
| `/scorelist buddies` | Filter songs from the BUDDiES version |
| `/scorelist >=buddies` | Filter songs from BUDDiES and later |
| `/scorelist deluxe` | Filter songs from the original でらっくす version |
| `/scorelist 舞萌DX2025` | Filter songs from the China Server's 舞萌DX 2025 version |

<ShowcaseFigure shot="scorelist" />
