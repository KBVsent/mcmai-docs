---
title: "maimai DX Plate Progress & Level Completion Tracker"
description: Track maimai DX level progress, version plate progress, and genre progress with McMai, and filter your score list by AP/FC, FS/FDX, rank, DX stars, and more.
---

# Progress

With McMai's progress commands you can check how many maimai DX charts at a level (such as 13+) you've cleared to a target like SSS, FC, or AP, see which songs remain for a version plate (such as circle sss or prism ap), track progress by genre, and filter your full score list by difficulty, grade, achievement, version, and more with `/scorelist`.

## Level Progress / Plate Progress

Query achievement progress or score stats for a specified level or version plate, with filters and paging.

**Command:** `/progress <level or plate> [target] [filter] [page]`

There are three modes: a level plus a target gives **level progress**, a level alone gives **level stats**, and a plate character plus a plate type gives **plate progress**.

### Level Mode

| Parameter | Description | Example |
|-----------|-------------|---------|
| Level | `1`–`15`, optionally with `+` | `13+` |
| Target | Grade name, FC / sync target, or DX star level | `SSS`, `fc`, `5star` |
| Completed/unfinished/unplayed | Optional, filter by status | `completed`, `unfinished`, `unplayed` |
| Page | Optional, default page 1 | `2` |

**Grade Reference:**

| Grade | Achievement Rate |
|-------|-----------------|
| `S` | ≥ 97.0000% |
| `S+` | ≥ 98.0000% |
| `SS` | ≥ 99.0000% |
| `SS+` | ≥ 99.5000% |
| `SSS` | ≥ 100.0000% |
| `SSS+` | ≥ 100.5000% |

**Sync/FC keywords:** `fc`, `fc+`, `ap`, `ap+`, `fs`, `fs+`, `fdx`, `fdx+`

**DX star target:** `1star` – `7star` (e.g. `5star` means DX star ≥ 5; `7star` is theoretical DXScore 100%)

**Examples:**

| Command |
|---------|
| `/progress 13+ SSS` |
| `/progress 14 fc` |
| `/progress 14 5star` |
| `/progress 13+ SS completed` |
| `/progress 14 ap unfinished 2` |

::: tip What the image shows
A completion ring and a difficulty × constant completion matrix; unfinished charts show how far they are from the target.
:::

### Level Stats Mode

Leave out the target to see score stats for that level.

**Format:** `/progress <level> [played/unplayed] [page]`

The stats cover play coverage and average achievement, grade / combo / sync / DX star distributions (unplayed charts included), and the play count and average achievement for each difficulty × constant. Add `played` or `unplayed` to page through those charts.

**Examples:**

| Command | Description |
|---------|-------------|
| `/progress 13+` | Score stats for 13+ |
| `/progress 13+ played` | 13+ charts you've played |
| `/progress 13+ unplayed 2` | 13+ charts you haven't played, page 2 |

### Plate Mode

Query completion progress for a version plate (e.g. `circle sss`, `prism ap`).

**Format:** `/progress <version> <plate level>`

| Plate Level | Requirement |
|-------------|-------------|
| `fc` | FC all songs |
| `sss` | SSS all songs |
| `ap` | AP all songs |
| `fdx` | FDX all songs |

Use English version name aliases such as `circle`, `prism`, `plus`, `buddies`, `festival`, `universe`, `splash`, and `dx`. Plate characters (such as `丸`, `鏡`) with the Chinese plate levels `极` (FC), `将` (SSS), `神` (AP), and `舞舞` (FDX) also work, e.g. `/progress 丸 将`.

For the 霸者 plate, write `/progress 霸者`.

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

## Genre Progress

Query progress or score stats by song genre.

**Command:** `/genreprog <genre> [target] [filter] [page]`

| Parameter | Description | Example |
|-----------|-------------|---------|
| Genre | Genre name | `anime`, `touhou`, `maimai`, `vocaloid`, `game`, `chunithm`, `utage` |
| Target | Optional. Grade name or FC / sync target; leave it out for the genre's score stats (same as [Level Stats Mode](#level-stats-mode)) | `SSS`, `fc`, `ap` |
| Filter | Optional. With a target: `completed`, `unfinished`, `unplayed`; without a target: `played`, `unplayed` | `completed` |
| Page | Optional, default page 1 | `2` |

**Examples:**

| Command |
|---------|
| `/genreprog anime SSS` |
| `/genreprog touhou SS 2` |
| `/genreprog maimai fc completed 2` |
| `/genreprog anime` |
| `/genreprog utage played` |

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
