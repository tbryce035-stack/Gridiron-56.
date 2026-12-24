# Gridiron '56 v12.2

- Realistic field: worn grass, thin paint, stand shadow, patchy snow, mud in the rain, a 1956 crowd.
- Players have human proportions and more poses.
- All 49 team logos redone with bold outlines and shading.
- Controls screen: **Field and player art** switches between Realistic and Classic (the original art).

# Gridiron '56 v12.1

- The field, players and ball are back to the original art.
- Menus keep the v12.0 layout and blue, in the original pixel lettering with flat, square panels.
- The title screen shows the real field and players running a play.

# Gridiron '56 v12.0

**Fixed**
- The game could lock up for good when the computer tried a fake punt, a fake field goal or a hook and lateral. Those plays left the playbook in an earlier version but the computer still called them.
- One error during a play can no longer freeze the whole game.
- The game runs at the same speed on 60, 120 and 144 Hz screens.

**Look**
- New title screen, scoreboard, play menu and full-screen franchise menu with a matchup page. Fonts are built in, so it looks right offline.

**Play**
- 21 new defenses (30 in all), and the play creator can start from any of them.
- Your defense plays the computer better: safeties stay on top of deep routes, teammates chase receivers down after the catch.
- Players slow down after the whistle. Short pause on big hits. Controller rumble.

**Team builder**
- Rebuilt: 24 color schemes, 8 uniform styles, live field preview, all 23 starters, up to 4 star players, 10 team styles, a game plan and signature defenses for the computer. 12 team slots.

Old franchise saves, custom teams, plays and settings still load.

## Easy numbers to change
Search `index.html` for these:

| Search for | What it does |
|---|---|
| `const BAL=` | How well the defense plays when the computer has the ball |
| `TB_STARS=4` | Team builder stars: how many, how good, what they cost |
| `v12 playbook` | The new defenses, one per line |
| `CPU_FAM` | Which new defenses the computer mixes in |
