-- NINETY+ initial content seed. Safe to re-run; rows are upserted by (collection, slug).

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('codes', 'gemdrop', '500 gems', '{"code":"GEMDROP","note":"Expired — kept on the board for reference.","added":"2026-12-12","state":"expired","reward":"500 gems","status":"published","expires":"2026-12-20"}'::jsonb, NULL, true, -20799)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('codes', 'kickoff27', 'Free skill move upgrade', '{"code":"KICKOFF27","added":"2026-11-30","state":"expired","reward":"Free skill move upgrade","status":"published","expires":"2026-12-08"}'::jsonb, NULL, true, -20787)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('codes', 'ninetyjan', '90+ OVR Loan Pick', '{"code":"NINETYJAN","note":"One use per account. Stacks with the Winter Window promo.","added":"2026-12-31","state":"active","reward":"90+ OVR Loan Pick","status":"published","expires":"2027-01-15"}'::jsonb, NULL, true, -20818)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('codes', 'rankedboost', 'Ranked entry tickets ×2', '{"code":"RANKEDBOOST","note":"Use them for the Weekend Ranked Cup on 2–4 January.","added":"2026-12-30","state":"active","reward":"Ranked entry tickets ×2","status":"published","expires":"2027-01-05"}'::jsonb, NULL, true, -20817)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('codes', 'starpass9', 'Star Pass XP boost', '{"code":"STARPASS9","added":"2027-01-01","state":"active","reward":"Star Pass XP boost","status":"published","expires":"2027-01-20"}'::jsonb, NULL, true, -20819)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('codes', 'totsvote', 'TOTS vote pack', '{"code":"TOTSVOTE","note":"Closes with the ballot on 8 January.","added":"2026-12-28","state":"active","reward":"TOTS vote pack","status":"published","expires":"2027-01-08"}'::jsonb, NULL, true, -20815)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('codes', 'winter26', '1,000 coins + 25 gems', '{"code":"WINTER26","added":"2026-12-24","state":"active","reward":"1,000 coins + 25 gems","status":"published","expires":"2027-01-10"}'::jsonb, NULL, true, -20811)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('events', 'star-pass-cycle-9', 'Star Pass: Cycle 9', '{"kind":"Pass","title":"Star Pass: Cycle 9","status":"published","endDate":"2027-02-05","rewards":"- **Free track** — 95+ pick at tier 40\n- **Premium track** — TOTS token, Ranked ticket, XP boost\n- **Tier 40 premium** — 97+ pick","summary":"A new 35-day Star Pass cycle. Gems convert better here than anywhere else this month.","featured":false,"startDate":"2027-01-01"}'::jsonb, 'Cycle 9 of the Star Pass opened today and runs until the season reset on **5 February**. Thirty-five days, forty tiers, and the best gem-to-value conversion on the board this month.

## Is premium worth it

If you play Daily Frost for the Winter Window promo, you will finish the free track without trying. Premium adds a **TOTS token**, two Ranked tickets, and a 97+ pick at tier 40.

## Tier pace

You need roughly **1.3 tiers a day** to finish. Daily Frost matches count toward pass XP, so the two events stack perfectly.', true, -20819)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('events', 'tots-community-vote', 'Team of the Season: Community Vote', '{"kind":"Event","image":"/images/news-tots.png","title":"Team of the Season: Community Vote","status":"published","endDate":"2027-01-08","rewards":"- **Ballot submitted** — one 85+ pack\n- **Voted XI card** — chemistry boost in January Squad Building\n- **Final reveal** — 11 January, Winter Window finale","summary":"Pick your XI before voting closes on 8 January. The winning eleven enters packs on 12 January.","featured":false,"startDate":"2026-12-28"}'::jsonb, 'Voting is a single XI, one pick per position, and edits lock at midnight on **8 January**. The eleven with the most votes become the Team of the Season community side.

## Timeline

- **28 December** — voting opens
- **8 January** — ballot locks
- **11 January** — XI revealed
- **12 January** — voted cards enter packs and the market

## Strategy

Vote for players you would actually field. Voted cards carry a chemistry boost in January''s Squad Building events, so a popular pick is a cheaper pick.', true, -20815)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('events', 'weekend-ranked-cup', 'Weekend Ranked Cup', '{"kind":"Tournament","image":"/images/news-cup.png","title":"Weekend Ranked Cup","status":"published","endDate":"2027-01-04","rewards":"- **Round of 16** — 90+ pick\n- **Final four** — TOTS token\n- **Winner** — 95+ pick and cup badge","summary":"One ticket, eight group matches, single-elimination bracket from the round of 32. 4-3-3 is the meta.","featured":true,"startDate":"2027-01-02"}'::jsonb, 'The first cup of the new year runs **2–4 January**, 48 hours, one entry per account.

## Format

1. Group stage: eight matches, four wins to advance.
2. Bracket: single elimination, best of one, from the round of 32.
3. Entry: one Ranked ticket — bank one from the Star Pass track before you queue.

## What wins games

The January patch removed the three-at-the-back meta. Every top-bracket side ran a 4-3-3 with a holding midfielder and two advanced eights. Wide overloads still beat it, so bring a fast left-back.', true, -20820)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('events', 'winter-window-promo', 'Winter Window Promo', '{"kind":"Promo","image":"/images/news-winter.png","title":"Winter Window Promo","status":"published","endDate":"2027-01-15","rewards":"- **Day 10 of Daily Frost** — guaranteed 90+ OVR pick\n- **Window Market** — trade duplicates for promo points\n- **Frost Showcase** — cosmetics and one 85+ pack","summary":"Three reward tracks, a guaranteed 90+ pull on day ten of Daily Frost, and a trade-in market for duplicates.","featured":true,"startDate":"2026-12-18"}'::jsonb, 'The Winter Window promo is the headline event of the season. It runs until **15 January** and rewards daily play over one-off grinding.

## How it works

Every day you get six Daily Frost matches. Clear all six and you build a streak; ten days of streaks guarantee a **90+ OVR pick** that is live for the whole window.

Duplicates can be traded in the Window Market for promo points. Points convert to packs at roughly one pack per twelve duplicates.

## Best route

Play Daily Frost every day, skip showcase refreshes, and spend gems on the Star Pass cycle that opened on 1 January instead.', true, -20805)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('lineups', 'current', 'Ranked XI · Winter Window', '{"bench":["Erling Haaland · ST · 96","Lionel Messi · RW · 95","Mohamed Salah · RW · 93"],"notes":"High line, high press. Rodri screens the back four while Davies and Hakimi push up as wide outlets. Works best against 4-3-3 sides that build","slots":[{"ovr":92,"player":"Alisson Becker"},{"ovr":90,"player":"Alphonso Davies"},{"ovr":93,"player":"Virgil van Dijk"},{"ovr":90,"player":"William Saliba"},{"ovr":89,"player":"Achraf Hakimi"},{"ovr":92,"player":"Rodri"},{"ovr":91,"player":"Pedri"},{"ovr":94,"player":"Jude Bellingham"},{"ovr":95,"player":"Vinícius Júnior"},{"ovr":97,"player":"Kylian Mbappé"},{"ovr":94,"player":"Lamine Yamal"}],"title":"Ranked XI · Winter Window","active":true,"status":"published","formation":"4-3-3"}'::jsonb, NULL, true, 0)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('news', 'january-patch-notes', 'January patch notes: through-ball nerf, keeper buff, new skill move', '{"date":"2027-01-01","tags":["Patch","Balance","Gameplay"],"title":"January patch notes: through-ball nerf, keeper buff, new skill move","author":"NINETY+ Desk","status":"published","category":"Update","featured":false,"description":"The first patch of the year changes how through balls travel and gives keepers a reach buff. Full notes and what it means for your lineup."}'::jsonb, 'The January patch landed this morning. Two changes will reshape how ranked matches feel, and one is a direct counter to the through-ball spam of the last month.

## Gameplay

- **Through balls** now lose 8% pace over distance and are more likely to be intercepted by a defender in the lane.
- **Keepers** got a reach buff on low shots inside the box. Expect fewer near-post goals.
- **First-touch passes** are 5% slower, so one-touch build-up through the middle is harder.

## New skill move

A **4-star drag back** is available to players with 4+ skill moves. It beats a high press in one touch and is the cleanest escape from a 4-3-3 press we have seen.

## What it means for your XI

1. Low-drive finishes are less reliable. Aim for the far corner or a placed finesse instead.
2. Fast CBs matter more than ever, because the through-ball lane is still the main route to goal.
3. If your CAM has under 4 skill moves, move them wide or replace them.

The patch is live in all modes now. Check the Player Database for updated ratings before you rebuild.', true, -20819)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('news', 'market-watch-tots-prices', 'Market watch: TOTS prices are sliding — here is when to buy', '{"date":"2026-12-29","tags":["Market","TOTS","Trading"],"image":"/images/news-market.png","title":"Market watch: TOTS prices are sliding — here is when to buy","author":"NINETY+ Desk","status":"published","category":"Market","featured":false,"description":"Team of the Season cards dropped 18% in four days. We tracked the dip across six positions to find the floor."}'::jsonb, 'Team of the Season supply hit the market on 26 December, and prices have bled ever since. The drop is uneven, which is where the opportunity is.

## Where the floor is forming

- **Attackers** fell fastest — high-rated forwards are down roughly **18%**, and the slide is slowing.
- **Midfielders** dropped **11%** and look close to stable.
- **Defenders and keepers** barely moved. Cheap CBs are still the best value per rating point on the board.

## The pattern to watch

Historically the TOTS floor lands **nine to eleven days** after release, right after the first weekend cup. That puts the likely trough around **4–6 January** for this cycle.

If you are buying, wait for the cup to finish. If you are selling a duplicate, do it before Friday, not after.

## Three cards we are watching

1. **97 ST — 48.5M coins.** Down from 59M. Anchor buy under 45M.
2. **95 LW — 39.9M coins.** Holding steadier than expected because of chemistry demand.
3. **92 GK — 11.2M coins.** The cheapest 92+ keeper in months; a safe buy at any point this week.

Prices move fast during promo weekends. Treat these as ranges, not targets, and never chase a bid you did not plan for.', true, -20816)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('news', 'ranked-season-9-rewards', 'Ranked Season 9 rewards: what you unlock at every tier', '{"date":"2026-12-27","tags":["Ranked","Season 9","Rewards"],"title":"Ranked Season 9 rewards: what you unlock at every tier","author":"NINETY+ Desk","status":"published","category":"Update","featured":false,"description":"Season 9 resets on 5 February. Here is the full tier table and the two tiers that are actually worth grinding for."}'::jsonb, 'Ranked Season 9 ends on **5 February**, which gives you five weeks to climb. The reward curve is flatter than last season, with the real cliff at Elite.

## Tier rewards

- **Amateur to Pro** — coins, a skill move upgrade and one 80+ pack.
- **Pro to World Class** — a guaranteed 88+ pick and 25 gems.
- **Legend** — 90+ pick, plus the season kit.
- **Elite** — 93+ pick, a TOTS token and the Elite badge.
- **Top 500** — everything above, plus a signed card design.

## Where the value is

Legend is reachable for most players who play daily, and it carries the 90+ pick. Elite is the tier that matters for chemistry: the TOTS token alone is worth more than every reward below Legend combined.

The grind from Elite to Top 500 gives cosmetics only. Stop at Elite unless you are chasing the badge.

## Dates to remember

- **2–4 January** — Weekend Ranked Cup, double points.
- **5 February** — season reset, rewards locked.
- **6 February** — Season 10 begins.', true, -20814)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('news', 'tots-voting-open', 'TOTS voting is open: the 11 players worth your vote', '{"date":"2026-12-28","tags":["TOTS","Voting","Event"],"image":"/images/news-tots.png","title":"TOTS voting is open: the 11 players worth your vote","author":"NINETY+ Desk","status":"published","category":"Event","featured":false,"description":"Community voting closes on 8 January. Here is a ballot that maximises chemistry, rating and resale value."}'::jsonb, 'Team of the Season voting opened on 28 December and closes **8 January**. Your ballot is a single XI, so every pick has to earn its slot.

## The ballot

- **GK** — pick a keeper with a 92+ base. Keepers rarely win the vote, so choose the one you would actually use.
- **Defence** — two CBs and a full-back. Full-backs are the value picks here; the vote almost always skews to centre-backs.
- **Midfield** — one holding, two creators. Rodri-type anchors almost never get voted in, so vote for the passer instead.
- **Attack** — three forwards. This is where the vote is decided, and where the resale premium lives.

## Why your vote matters

Voted cards land with a chemistry boost in January''s Squad Building events. Picking players who are already popular makes your own squad cheaper to complete.

## Deadlines

- **8 January** — voting closes.
- **11 January** — the XI is revealed during the Winter Window finale.
- **12 January** — voted cards enter packs and the market.

Do not leave the ballot until the last day. The vote counts once, and edits are locked at midnight.', true, -20815)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('news', 'weekend-ranked-cup-preview', 'Weekend Ranked Cup: brackets, rewards and the 4-3-3 meta', '{"date":"2026-12-31","tags":["Esports","Ranked Cup","Meta"],"image":"/images/news-cup.png","title":"Weekend Ranked Cup: brackets, rewards and the 4-3-3 meta","author":"NINETY+ Desk","status":"published","category":"Esports","featured":false,"description":"The first cup of the new year runs 2–4 January. Entry is one ticket, and the 4-3-3 is back."}'::jsonb, 'The Weekend Ranked Cup returns on **2 January** with a 48-hour window and a single-entry format. Win four of eight matches to reach the knockout bracket.

## Format

- **Entry** — one Ranked ticket, no re-entry.
- **Group stage** — eight matches, four wins needed to advance.
- **Bracket** — single elimination, best of one, from the round of 32.
- **Rewards** — a 90+ pick for the round of 16, a TOTS token for the final four.

## The meta

Three at the back is gone after the January patch. Every side in the top bracket last cycle ran a **4-3-3** with a holding midfielder and two advanced eights. Expect the same on Saturday.

If you want to counter it, press high with two forwards and force the ball wide — the 4-3-3 still struggles against wide overloads.

## Checklist before you queue

1. Save a Ranked ticket from the Star Pass track.
2. Set your back line to a high line only if both CBs have 85+ pace.
3. Warm up in one unranked match — no practice, no bracket.', true, -20818)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('news', 'winter-window-promo-guide', 'Winter Window promo: every reward, ranked by value', '{"date":"2026-12-30","tags":["Winter Window","Promo","Rewards"],"image":"/images/news-winter.png","title":"Winter Window promo: every reward, ranked by value","author":"NINETY+ Desk","status":"published","category":"Guide","featured":true,"description":"The Winter Window promo splits its rewards across three tracks. One of them is quietly the best coin-per-minute grind in the game right now."}'::jsonb, 'The Winter Window promo is live until **15 January**, and it hides its best value behind the least flashy track. Here is the short version: if you only have two hours a day, spend them in the **Daily Frost** track and ignore the showcase.

## The three tracks

- **Frost Showcase** — big cosmetic packs, generous first-clear rewards, thin value after day one.
- **Daily Frost** — 6 daily matches, small rewards each time, a guaranteed 90+ pull on day 10.
- **Window Market** — trade in duplicates for promo points, best if you already sit on a full club.

## Value per hour

The Window Market looks like the efficient choice, but it needs tradeable stock you probably do not have. Daily Frost needs nothing but matches, and the day-10 guarantee is live for the whole promo window.

| Track | Daily time | Day-10 payoff |
| --- | --- | --- |
| Daily Frost | ~35 min | Guaranteed 90+ OVR |
| Window Market | ~20 min | Depends on duplicates |
| Frost Showcase | ~50 min | Cosmetics only |

## What to avoid

Do not spend gems on the showcase refresh. Gems are worth more in the Star Pass cycle that opens on 1 January, where the same spend converts into a guaranteed **95+** pick.

## Our plan

1. Clear Daily Frost every day until day 10.
2. Bank the guaranteed pull for Team of the Season chemistry.
3. Spend leftover gems on Star Pass, not on refreshes.

That is roughly 14 matches of work for a 90+ card — the best return on the board this week.', true, -20817)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'achraf-hakimi', 'Achraf Hakimi', '{"ovr":89,"club":"Paris SG","name":"Achraf Hakimi","pace":94,"price":"7.9M coins","nation":"Morocco","status":"published","passing":85,"program":"Rare","featured":false,"physical":82,"position":"RB","shooting":82,"weakFoot":4,"defending":85,"dribbling":88,"skillMoves":4}'::jsonb, 'A balanced right-back who defends better than his rating suggests. 85 defending with 94 pace lets him recover against fast left wingers, and 85 passing makes him useful in build-up.

Four-star weak foot means he can cross from either side. The most complete full-back under 10 million coins.', true, -89000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'alisson-becker', 'Alisson Becker', '{"ovr":92,"club":"Liverpool","name":"Alisson Becker","pace":62,"price":"11.2M coins","nation":"Brazil","status":"published","passing":86,"program":"Gold","featured":false,"physical":88,"position":"GK","shooting":90,"weakFoot":3,"defending":89,"dribbling":91,"skillMoves":1}'::jsonb, 'The safest keeper in the game after the January keeper buff. 90 diving and 91 reflexes cover the low near-post shots that beat him before the patch.

His distribution is above average for a keeper, which matters if you play out from the back. The cheapest 92+ keeper on the market right now.', true, -92000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'alphonso-davies', 'Alphonso Davies', '{"ovr":90,"club":"Bayern Munich","name":"Alphonso Davies","pace":96,"price":"8.6M coins","nation":"Canada","status":"published","passing":80,"program":"Gold","featured":false,"physical":76,"position":"LB","shooting":70,"weakFoot":3,"defending":82,"dribbling":88,"skillMoves":4}'::jsonb, 'The fastest full-back on the board. 96 pace and 88 dribbling make him an extra winger on the left, and 82 defending is respectable for an attacking left-back.

He gets caught out of position when asked to stay back, so pair him with a left-sided midfielder who covers the space. Best in a 4-3-3 with an attacking left eight.', true, -90000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'erling-haaland', 'Erling Haaland', '{"ovr":96,"club":"Manchester City","name":"Erling Haaland","pace":92,"price":"41.2M coins","nation":"Norway","status":"published","passing":72,"program":"TOTS","featured":true,"physical":96,"position":"ST","shooting":97,"weakFoot":4,"defending":45,"dribbling":86,"skillMoves":3}'::jsonb, 'The best pure finisher on the board. 97 shooting and 96 physical make him a target man who can also run in behind, but three-star skill moves limit him against a deep block.

Pair him with a pacy second striker or keep him central in a 4-2-3-1 and cross. Do not expect him to create.', true, -96000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'jude-bellingham', 'Jude Bellingham', '{"ovr":94,"club":"Real Madrid","name":"Jude Bellingham","pace":88,"price":"33.8M coins","nation":"England","status":"published","passing":90,"program":"TOTS","featured":false,"physical":86,"position":"CM","shooting":90,"weakFoot":4,"defending":78,"dribbling":92,"skillMoves":4}'::jsonb, 'A box-to-box midfielder who does everything at a high level. 90 shooting from a CM role makes him a genuine goal threat on late runs, and 86 physical means he can press without being knocked off the ball.

Play him as the advanced eight in a 4-3-3, or as a CAM in a 4-2-3-1 when you need a runner beyond the striker.', true, -94000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'kylian-mbappe', 'Kylian Mbappé', '{"ovr":97,"club":"Real Madrid","name":"Kylian Mbappé","pace":99,"price":"48.5M coins","nation":"France","status":"published","passing":84,"program":"TOTY","featured":true,"physical":82,"position":"ST","shooting":95,"weakFoot":4,"defending":40,"dribbling":96,"skillMoves":5}'::jsonb, 'The benchmark striker for the season. Nothing in the game separates from a defender as fast, and 99 pace on a 97 OVR card means the through-ball nerf barely touches him — he still reaches the lane before the centre-back turns.

Best used as a lone striker in a 4-3-3, with a creator behind him. Finishing is elite from inside the box; do not ask him to hold the ball up.', true, -97000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'lamine-yamal', 'Lamine Yamal', '{"ovr":94,"club":"Barcelona","name":"Lamine Yamal","pace":93,"price":"36.7M coins","nation":"Spain","status":"published","passing":86,"program":"TOTY","featured":false,"physical":68,"position":"RW","shooting":88,"weakFoot":3,"defending":38,"dribbling":96,"skillMoves":5}'::jsonb, 'The best value right winger in the game. Five-star skills, 96 dribbling and a left foot that bends shots into the far corner make him a cheaper, faster alternative to the icon cards on the right.

He is light in the duel, so keep him on the touchline and let him run at defenders rather than hold the ball up.', true, -94000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'lionel-messi', 'Lionel Messi', '{"ovr":95,"club":"Inter Miami","name":"Lionel Messi","pace":84,"price":"52.0M coins","nation":"Argentina","status":"published","passing":93,"program":"Icon","featured":true,"physical":66,"position":"RW","shooting":94,"weakFoot":4,"defending":35,"dribbling":96,"skillMoves":5}'::jsonb, 'An icon card that plays like a playmaker on the right. 96 dribbling and 93 passing make him the best creator in the game, and his left foot still finishes from anywhere outside the box.

He will not win a foot race, so build around him: cut inside, one-two, shoot. He is at his best as a CAM rather than a pure winger.', true, -95000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'mohamed-salah', 'Mohamed Salah', '{"ovr":93,"club":"Liverpool","name":"Mohamed Salah","pace":91,"price":"18.4M coins","nation":"Egypt","status":"published","passing":86,"program":"Rare","featured":false,"physical":74,"position":"RW","shooting":92,"weakFoot":3,"defending":45,"dribbling":92,"skillMoves":4}'::jsonb, 'The best mid-budget right winger. 92 shooting and 92 dribbling with a left foot that finishes across the keeper — a complete inside forward for under 20 million coins.

His weak foot is average, so work the ball onto the left before shooting. Still one of the most reliable scorers per coin on the market.', true, -93000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'pedri', 'Pedri', '{"ovr":91,"club":"Barcelona","name":"Pedri","pace":82,"price":"22.5M coins","nation":"Spain","status":"published","passing":93,"program":"TOTS","featured":false,"physical":70,"position":"CM","shooting":80,"weakFoot":4,"defending":72,"dribbling":93,"skillMoves":4}'::jsonb, 'A tempo controller for the midfield. 93 passing and 93 dribbling make him the cleanest press-resister in the game, and four-star skill moves give him an escape from tight spaces.

He will not win physical duels, so surround him with runners. Best as the left eight in a 4-3-3, where he can combine with an overlapping full-back.', true, -91000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'rodri', 'Rodri', '{"ovr":92,"club":"Manchester City","name":"Rodri","pace":70,"price":"14.9M coins","nation":"Spain","status":"published","passing":92,"program":"Gold","featured":false,"physical":86,"position":"CDM","shooting":78,"weakFoot":4,"defending":90,"dribbling":85,"skillMoves":3}'::jsonb, 'The best holding midfielder in the game, and the reason a 4-3-3 still works. 92 passing and 90 defending let him break up play and start it in the same touch.

He lacks pace, so use him as a screen in front of the back four rather than a ball-winner who chases wide. Pair with two mobile eights.', true, -92000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'vinicius-junior', 'Vinícius Júnior', '{"ovr":95,"club":"Real Madrid","name":"Vinícius Júnior","pace":97,"price":"39.9M coins","nation":"Brazil","status":"published","passing":83,"program":"TOTS","featured":true,"physical":72,"position":"LW","shooting":90,"weakFoot":3,"defending":36,"dribbling":98,"skillMoves":5}'::jsonb, 'The most explosive left winger in the game. 98 dribbling with five-star skill moves lets him beat a full-back on either side, and 97 pace turns a half-yard into a clean run at goal.

Weak foot is the only flaw — cut inside onto his right rather than shooting early with the left.', true, -95000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'virgil-van-dijk', 'Virgil van Dijk', '{"ovr":93,"club":"Liverpool","name":"Virgil van Dijk","pace":78,"price":"15.6M coins","nation":"Netherlands","status":"published","passing":76,"program":"Rare","featured":false,"physical":92,"position":"CB","shooting":60,"weakFoot":4,"defending":93,"dribbling":72,"skillMoves":2}'::jsonb, 'The anchor of any back line. 93 defending and 92 physical make him the best pure defender in the game, and 76 passing is enough to start attacks from the back.

His 78 pace is the trade-off — pair him with a fast centre-back and drop the defensive line instead of holding a high one.', true, -93000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('players', 'william-saliba', 'William Saliba', '{"ovr":90,"club":"Arsenal","name":"William Saliba","pace":84,"price":"9.2M coins","nation":"France","status":"published","passing":66,"program":"Gold","featured":false,"physical":88,"position":"CB","shooting":45,"weakFoot":3,"defending":90,"dribbling":70,"skillMoves":2}'::jsonb, 'The best value centre-back in the game. 90 defending with 84 pace on a 90 OVR card is rare — he can hold a high line without getting burned by through balls.

Pair him with a slower, stronger partner and let him cover the channel. He is the card that makes a high defensive line viable on a budget.', true, -90000000)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();

INSERT INTO public.content_entries (collection, slug, title, data, body, published, sort_order)
VALUES ('site', 'info', 'NINETY+', '{"title":"NINETY+","season":"Season 9 · Winter Window","status":"published","tagline":"The FC Mobile intelligence desk — ratings, news, live events and redeem codes on one board.","pinnedCode":"NINETYJAN","seasonEnds":"2027-02-05","announcement":"Winter Window promo runs to 15 January — TOTS voting closes 8 January."}'::jsonb, NULL, true, 0)
ON CONFLICT (collection, slug) DO UPDATE SET
  title = EXCLUDED.title,
  data = EXCLUDED.data,
  body = EXCLUDED.body,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order,
  updated_at = now();
