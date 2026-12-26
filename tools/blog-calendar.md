# Blog plan

How to add a post: write `tools/posts/<slug>.html` (first line JSON, then the article), draw pictures in `tools/images/`, run `node tools/images.mjs <name>` and `python3 tools/build-blog.py`, then `node tools/check-post.mjs <slug> <temp folder>`. The builder makes the page, schema, contents list, blog card, home page card and sitemap entry.

## Rules for every post
- Look at the current top Google results first. Write down one thing this post has that they lack (a tool, a table, Indian examples, a checked source). No such thing, no post.
- Answer the question in the first paragraph. One main search phrase per post, in the title, H1 and address.
- No invented numbers, stories, experts or reviews. Open every source and link to it.
- Own pictures or ones already in `assets/`. No new downloads without asking.
- What we say about the app must match the app.
- Rewriting a short old post (in `OLD` in build-blog.py): keep the address and its first date, add `"updated"`, and take it out of `OLD`.
- One post a day (asked for by the owner on 2026-12-24). Move the finished topic to Done. When fewer than 7 topics are left, add 10 new ones that do not overlap with a published post.
- The header needs `tags` (4 or 5 phrases). The builder also writes feed.xml, llms.txt (facts at the top come from `tools/llms-head.md`: keep them true) and the list in the blog page's schema. After the page is live, run `node tools/indexnow.mjs <slug>`. That step is part of publishing (owner asked for full SEO, AEO and GEO on 2026-12-24). Commit feed.xml, llms.txt and every page the builder changed together with the post. Link to the new post from one older post that fits.
- Search volumes below are not measured. Reorder this list once Search Console shows real searches.

## Done
- 2026-12-23 truth or dare questions over text
- 2026-12-23 dating app scams India
- 2026-12-23 first message on a dating app
- 2026-12-24 first date ideas (rewritten: 30 plans by budget, plan picker)
- 2026-12-24 questions to ask on a first date (60 with follow-ups, picker, Hinglish)
- 2026-12-25 how to make friends in a new city in India (rewritten: 30-day plan, friendship hours calculator, English and Hinglish messages)
- 2026-12-26 first date safety checklist (rewritten: tick list, messages for a friend, café bill trap, 112 shortcuts)

## Next (search phrase: what makes ours different)
5. dating app bio examples for men and women: before and after rewrites
6. would you rather questions for couples: game on the page
7. how to know if a dating profile is fake: photo check step by step
8. long distance relationship games: playable over chat, no app needed
9. डेटिंग ऐप पर पहला मैसेज क्या भेजें: written in Hindi, not translated
10. this or that questions for couples: tap-to-play set
11. how well do you know me questions: score sheet for two people
12. what to do on a rainy day date: indoor plans by budget
13. Valentine's Day ideas for a new relationship: by how long you have been together (publish by mid January)
14. how to ask someone out over text: message by situation
15. what does ghosting mean and how to reply: copyable replies
16. how to end a conversation or say no politely: replies in English and Hinglish
17. best photos for a dating profile: which six, in which order
18. how to meet people without dating apps: weekly plan
19. ऑनलाइन डेटिंग में ठगी से कैसे बचें: Hindi guide with 1930 steps
20. how to find a travel buddy in India: safety questions to ask first
21. never have I ever questions for couples: clean set with a picker
22. first video call with a match: ten-minute plan
23. how to make friends after college: scripts for the first invite
24. couple bucket list ideas: tick list, mostly free
25. red flags and green flags in early dating: table with examples
26. how to talk about what you want (casual or serious): lines to use
27. conversation starters for shy people: ladder from easy to deep
28. sextortion: what to do: official steps only, checked sources
29. good morning messages that are not boring: by stage
30. dating after a breakup: when you are ready, self-check
