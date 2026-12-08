---
title: "maimai DX Chart Analysis, Chart Affinity & Practice Picks"
description: Analyze maimai DX charts on a nine-axis structure, see your chart affinity radar, and get daily practice picks and rating targets based on your relatively weaker skills.
---

# Chart Analysis & Practice

McMai analyzes the structure of every chart and combines it with your scores to show your Chart Affinity, recommend practice charts, and suggest [Rating targets](/en/commands/tables#rating-targets).

## Chart Structure

These terms appear on search results, chart analysis, and practice picks:

| Term | Meaning |
|------|---------|
| Nine axes | Nine aspects of what makes a chart difficult. Measured against the full chart library and shown as a radar; see [The Nine Axes](#nine-axes) for what each one means |
| Structure constant | A constant derived from the chart's content, shown in the center of the radar. The note distribution table on `/search` results lists it next to the fitted constant; songs without a fitted constant show only the structure constant. See [Fitted and Structure Constants](#fitted-and-structure-constants) |
| Chart tags | Patterns that appear in the chart, such as Jacks or Trill, ordered by how much of the chart's length they take up |
| Associated charts | Other charts with a similar structure |

### The Nine Axes {#nine-axes}

The nine axes describe what makes a chart difficult from nine angles, measuring how much the chart demands of each ability.

| Axis | Meaning |
|------|---------|
| Hand Speed | Demand for fast, continuous hitting |
| Stamina | How long the high-intensity sections last |
| Movement | Demand for large, fast hand movements |
| Coordination | How much the two hands handle different things at once, or one hand crosses over to hit on the other side |
| Slide Accuracy | Demand for accuracy when tracing star slides and sweeps |
| Slide Reading | Difficulty of reading slide paths, such as many slides |
| Touch | Difficulty of handling TOUCH notes and switching between the buttons and the touch screen |
| Rhythm Reading | Difficulty of timing your hits, such as syncopation |
| Visual Reading | Difficulty of seeing the notes clearly, such as dense notes |

Each value ranges from 0 to 100 and shows where the chart stands on that axis relative to other charts. For example, Hand Speed 90 means the chart demands more hand speed than about 90% of charts. Each axis is ranked on its own, so values on different axes can't be compared or added together, and none of them represents overall difficulty.

To get a deeper feel for what each axis means, look up charts you know well with [`/chartanalysis`](#chart-analysis) and compare their nine axes with how those charts feel when you play them.

### Fitted and Structure Constants {#fitted-and-structure-constants}

Both are difficulty numbers that sit alongside the official constant and describe difficulty from a different angle:

| Number | Based on | Higher than the official constant | Lower than the official constant |
|------|------|------|------|
| Fitted constant | Players' actual scores; reflects how hard the chart plays in practice | Harder to score on than charts with the same constant | Easier to score on |
| Structure constant | The chart's content itself, unaffected by player skill or personal feel | Its main challenges are heavier than those of charts with the same constant | Its main challenges are lighter |

- Both are for reference only. In-game Rating is still calculated from the official constant. To see your B50 recalculated with either set, send [`/f50` or `/s50`](/en/commands/b50#const50).
- It's normal for the two numbers to disagree. Everyone is good at different kinds of charts, so how a chart feels to you may also differ from the numbers.
- The structure constant condenses the nine axes. To see what exactly makes a chart hard, the nine axes are more reliable.
- Compare these two numbers across many charts alongside your own understanding of them, and over time you'll work out what they can tell you.

---

## Chart Analysis

Shows the structure of every difficulty of a song in one image. No linked scores needed.

**Command:** `/chartanalysis <song ID or name>`

**Examples:**

| Command |
|---------|
| `/chartanalysis 11451` |
| `/chartanalysis 系ぎて` |

::: tip
The bottom of the image gives a practice command for the song's main pattern (e.g. `/practice Jacks`). On platforms with buttons you can also tap the "Practice" button. The "Chart Analysis" button on `/search` results opens this image.
:::

---

## Practice Picks

Recommends practice charts based on your Chart Affinity, showing each chart's nine-axis structure and your current score. Picks rotate daily. You can only check your own.

**Command:** `/practice [ability or pattern] [difficulty range]`

**Parameters:**

| Parameter | Description | Example |
|-----------|-------------|---------|
| Ability or pattern | Optional. An ability is one of the [nine axes](#nine-axes); a pattern is a chart tag shown in song search results or `/chartanalysis`. Defaults to your two relatively weaker abilities | `Hand Speed`, `Jacks` |
| Difficulty range | Optional. Levels or constants joined with `-`; a single value means one level. Estimated from your scores by default | `12-13`, `13`, `13.5-14.0` |

The ability or pattern and the range can go in either order. Numbers without a decimal point are read as levels, so `12-13` means levels 12, 12+, and 13.

**Examples:**

| Command | Description |
|---------|-------------|
| `/practice` | Picks for your relative weak spots |
| `/practice Hand Speed` | Hand Speed only |
| `/practice Jacks 13` | Level 13 charts with jacks |
| `/practice 12-13` | Picks from levels 12–13 |

::: tip Works without linked scores
Practicing a pattern (e.g. `/practice Jacks`) or giving a difficulty range doesn't require linked scores, so new players can use it too.
:::

::: tip Calibration picks
Chart Affinity needs enough score samples. Until then, `/practice` recommends a set of calibration charts instead. Once you've played them and updated your scores, Chart Affinity appears on your B50 when the samples are sufficient, and this command switches to practice picks. Calibration charts only add samples; they say nothing about your strengths or weaknesses.
:::

<ShowcaseFigure shot="practice" />

---

## Chart Affinity

With enough scores, the analysis panel of your B50 image shows a Chart Affinity radar. Its size reflects your overall level, the shape shows your relative performance on each type of chart, and your relative weak spots are marked.

- It's calculated only from your own best scores (all available scores, not just your B50), comparing your performance across chart types with each other rather than with other players.
- Only relative weak spots are marked, not strengths. Touch isn't assessed.
- It's hidden when there aren't enough samples; send `/practice` for calibration charts.
- Once established, it's used to rank `/practice` and [`/risescore picks`](/en/commands/tables#rating-targets), and to choose the chart in [`/maitoday`](/en/commands/basic#today-s-fortune).
