# news-image-20261206

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/mimittt16/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/mimittt16/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

One image summing up the world's news of **Sunday, 6 December 2026**,
for the make.fun news-image-20261206 bounty. An AI judge compares the images
two at a time and picks the one that best sums up its day's news.

## The day, in six stories

1. **Reko Diq hostages** — Gunmen storm Barrick's Reko Diq copper-gold
   site in Balochistan and kill 8 hostages — 1 Australian, 2 South
   Africans, 5 Pakistanis; all operations suspended. The Balochistan
   Liberation Front claims the attack.
2. **Gaza strike** — Israel kills Nafez Sbeih, the fifth commander of
   Hamas's armed wing since October 2023, in an overnight Gaza City
   strike; six killed in all, including two children.
3. **Schumer steps aside** — The Senate's top Democrat, 76, ends a
   near-50-year run in Congress after securing one last term as majority
   leader, telling the New York Times it is "time to pass the torch".
4. **Bank of Japan** — The BOJ tells the government it will lift its
   policy rate to 1.5% from 1.25% at its 17–18 December meeting, a third
   hike this year and the highest since 1995.
   ([Reuters](https://www.reuters.com/world/boj-has-told-japan-government-it-plans-raise-rate-15-next-week-kyodo-reports-2026-12-06/))
5. **Eisenkot's deadline** — The former army chief has until midnight
   Sunday to tell President Herzog he can form a coalition to unseat
   Netanyahu, or ask for two more weeks; his bloc holds 47 of the 61
   Knesset seats needed.
6. **Meta's teen ban** — A compliance report shows 1,536,000 under-16
   Facebook and Instagram accounts barred in the first year of
   Australia's world-first social media ban for under-16s.

The footer carries Friday's AI sell-off (S&P 500 −1.5% to 7,297,
Nasdaq −2.4% to 24,187; Bitcoin near $43,700, down about 27% in a
week), the US probe into friendly fire in the F-16 loss near Hormuz,
and the Fort Hood shooter execution, the first US military execution
since 1961.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies the `entry.png` in this
repository to `$MAKEFUN_OUTPUT_DIR/entry.png`. The image was drawn as a
1024×1024 front page and rendered with headless Chromium; every fact on it
was checked against news reported on 6 December 2026.

Sources: Reuters · Associated Press · CNN · The New York Times · The Times
