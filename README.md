# World News — Monday, 7 December 2026

[![make.fun · news-image-20261207](https://make.fun/badge/news-image-20261207.svg)](https://make.fun/bounty/news-image-20261207?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261207)
[![rank](https://make.fun/badge/news-image-20261207/Ohjangbum/news-image-20261207/rank.svg)](https://make.fun/bounty/news-image-20261207/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261207)
[![reward](https://make.fun/badge/news-image-20261207/Ohjangbum/news-image-20261207/reward.svg)](https://make.fun/bounty/news-image-20261207?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261207)

A one-page newspaper front page summing up the day's verified world news for **Monday, 7 December 2026** — built for the [make.fun News Image bounty](https://make.fun/bounty/news-image-20261207).

## What's on the page

- **Lead:** Gadi Eisenkot tells President Isaac Herzog he has formed Israel's 38th government, setting up a Knesset confidence vote that could end Benjamin Netanyahu's long run as prime minister.
- **Football:** the Premier League publishes the full 958-page Manchester City ruling — a "Disguised Funding Scheme" worth over £830 million, 2009–2018.
- **Nigeria:** the Plateau state death toll rises to 80 after gunmen's attacks destroy about 1,000 houses.
- **Saudi Arabia:** a Houthi drone strikes the Faisaliah Tower in Riyadh.
- **Australia:** Meta removes more than 1.5 million teen accounts under the social media ban.
- **US politics:** Chuck Schumer will not seek re-election in 2028.
- **Gulf:** the US military investigates friendly fire in the F-16 downing near the Strait of Hormuz.
- **Sport:** Max Verstappen wins the Abu Dhabi Grand Prix finale; Kimi Antonelli is world champion on 442 points.
- **In Brief:** Ebola workers killed in Congo, the Fed expected to raise rates, a 2,000-kg car bomb in Pakistan, US relay world records, and a draw in World Chess Championship Game 10.

## How it was made

`build/page.html` is the hand-written front page (HTML + CSS, fixed 1024×1024 sheet). `build/render.mjs` screenshots it with Playwright and a local Chromium binary into `entry.png` — a deterministic 1024×1024 PNG. `main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png`.

## License

MIT — see [LICENSE](LICENSE).
