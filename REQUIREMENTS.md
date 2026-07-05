# What's Your Coffee Personality? — Requirements

A personality quiz that recommends a coffee based on the visitor's answers.

---

## 1. Personality → Coffee Pairings (6)

| Icon | Personality | Coffee | Tagline |
|------|-------------|--------|---------|
| 🔥 | **Bold Adventurer** | Double Espresso | "No half-measures." |
| 🥳 | **Social Butterfly** | Cappuccino | "Better with company." |
| 🌿 | **Wellness Seeker** | Oat Milk Cold Brew | "Steady and well." |
| 🍫 | **Indulgent Dreamer** | Mocha with Whip | "Treat yourself." |
| ✨ | **Trendsetter** | Vanilla Sweet Cream Cold Brew | "First to try it." |
| ☕ | **No-Nonsense Realist** | Large Black Drip | "Just make it work." |

---

## 2. Result Display Logic

**Style: Option B — Show all percentages.**

- Each answer maps to one personality.
- At the end, tally the personality counts across all 6 questions.
- Convert to percentages (e.g., "50% Bold Adventurer, 33% Social Butterfly, 17% Trendsetter").
- Display the **top personality prominently** with its coffee recommendation, then list the rest with their percentages and coffees so the user can explore all matches.
- Each result shows its coffee image, name, and tagline.

---

## 3. Visual Style

**Style 4 — Warm & Cozy.**

- Earth-tone palette: creams, tans, warm browns, soft caramel accents.
- Soft gradient background (light cream → warm tan → caramel).
- Elegant serif headings (Fraunces or similar) + clean sans-serif body (Nunito Sans or similar).
- Rounded cards on a light cream surface, soft shadows, gentle hover lift.
- Slim rounded progress bar in warm-brown gradient.
- Overall feel: inviting, cozy coffee-shop warmth.

---

## 4. Images & Icons

**Images: YES.** One photo per coffee result, stored in `public/coffee/`:

| Result | Coffee | File |
|--------|--------|------|
| Bold Adventurer | Double Espresso | `public/coffee/espresso.jpg` |
| Social Butterfly | Cappuccino | `public/coffee/cappuccino.jpg` |
| Wellness Seeker | Oat Milk Cold Brew | `public/coffee/cold-brew.jpg` |
| Indulgent Dreamer | Mocha with Whip | `public/coffee/mocha.jpg` |
| Trendsetter | Vanilla Sweet Cream Cold Brew | `public/coffee/iced-coffee.jpg` |
| No-Nonsense Realist | Large Black Drip | `public/coffee/black-coffee.jpg` |

(Stock photos from loremflickr — can be swapped during iteration if any feel off.)

**Icons: YES.** An emoji icon next to each answer option, matched to its personality.

---

## 5. Questions (6 total, 4 options each)

**UX note:** 4 options per question (not 6) for lower decision fatigue and mobile-friendly layout. Personality coverage is rotated so each of the 6 personalities appears **exactly 4 times** across the quiz — fair tally, every result winnable, no obvious pattern. Answer order is varied per question.

Mapping key: 🔥 Bold Adventurer · 🥳 Social Butterfly · 🌿 Wellness Seeker · 🍫 Indulgent Dreamer · ✨ Trendsetter · ☕ No-Nonsense Realist

**Q1 (Lifestyle) — It's finally the weekend. Where do we find you?**
- 🥳 Social Butterfly — Wherever my people are — brunch or a group hang
- ✨ Trendsetter — The spot everyone just started posting about
- 🍫 Indulgent Dreamer — Something indulgent — spa, fancy dinner, dessert
- 🔥 Bold Adventurer — Chasing something new and a little risky

**Q2 (Pop culture) — Pick a movie night:**
- ☕ No-Nonsense Realist — Whatever's #1 — just press play
- 🔥 Bold Adventurer — A high-stakes action thriller
- 🌿 Wellness Seeker — A calming nature documentary
- 🥳 Social Butterfly — A rom-com everyone can quote together

**Q3 (Abstract) — Choose a vibe:**
- 🍫 Indulgent Dreamer — Velvet, candlelight, and dark chocolate
- 🌿 Wellness Seeker — Morning fog over a green forest
- ☕ No-Nonsense Realist — A clean, sunlit empty desk
- ✨ Trendsetter — Neon reflections on a rainy city street

**Q4 (Lifestyle) — Your ideal trip is:**
- 🔥 Bold Adventurer — Backpacking somewhere off the map
- ☕ No-Nonsense Realist — A quick, well-planned city break
- 🥳 Social Butterfly — A group getaway with the whole crew
- 🍫 Indulgent Dreamer — A five-star all-inclusive resort

**Q5 (Quirky) — You get one superpower:**
- 🌿 Wellness Seeker — Perfect balance — never stressed or tired
- 🥳 Social Butterfly — Instant charisma — everyone loves you
- ☕ No-Nonsense Realist — Get anything done in half the time
- ✨ Trendsetter — Always know what's about to be cool

**Q6 (Pop culture) — Which character energy is most you?**
- ✨ Trendsetter — The trendsetting "it" character everyone copies
- 🔥 Bold Adventurer — The daring hero who leaps first
- 🍫 Indulgent Dreamer — The glamorous scene-stealer
- 🌿 Wellness Seeker — The wise, grounded mentor

**Coverage check:** 🔥×4 · 🥳×4 · 🌿×4 · 🍫×4 · ✨×4 · ☕×4

---

## 6. Tech

- JavaScript + Next.js
- Deploy target: Vercel (Module 4.5)
