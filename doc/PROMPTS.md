# Prompts

Below are the prompts, one per section, the way they were actually given to the coding agent: short, specific, usually with a reference screenshot attached. After each first build came a few rounds of "fix this" prompts. The useful ones are listed too, because most of the quality came from those rounds.

The image prompts for the food photos are at the end.

---

## 0. Brief (first message)

> Build a one-page website for "The Wok – Chinese kitchen by the sea", a premium Chinese restaurant with a cocktail bar on the beach. Colours: deep crimson, sun yellow, cream, white. Fonts: a wide heavy sans for headings (Archivo Expanded), a condensed poster font for dish and cocktail names (Anton). Plain HTML, CSS and JS only, no framework. Everything has to look very realistic and premium, load fast, and work perfectly on phones. Keep all content (dishes, prices, nights, hours) in one data file so I can edit it.

## 1. Hero: rotating table

> The first screen is a big round trattoria table seen straight from above, on a cream linen cloth (`linen.png`). Only part of the table is visible: it is much larger than the screen and cropped by it. The pizzas come from the single `pizzas` base in `data.js` and are placed on the circle at a FIXED angular spacing (for example 40°, tuned so two neighbouring plates never overlap in the visible part), whatever their number. So 4, 8, 10 or more pizzas must all look equally well spaced; never divide 360° by the number of pizzas. The ring is virtual and loops: after the last pizza comes the first one again, and everything outside the visible area is simply not rendered.
>
> The table rotates so one pizza at a time faces the reader, with its name in big condensed letters on the left, the price, and a "Voir la pizza" button. Arrows and a drag both rotate it; at the end of the list it wraps to the first pizza.
>
> Above the table, put a category filter (pills: Tomate, Crème, Gourmande), harmonious with the Bellagio green/yellow/cream style and easy to use on a phone. "Tomate" is selected on load. Only the pizzas whose `category` matches are on the table. Changing category makes the table spin: the current pizzas rotate away out of view and the new ones rotate in, as if it were the same table turning, then it stops on the first pizza of the category.
>
> When a pizza is opened, small loose ingredients from THAT pizza's recipe (taken from its description in `data.js`) fly out around it. Use my transparent pizza PNGs from `public/images/pizzas/`; a pizza with `image: null` shows the Margarita image for now. No 3D engine, just CSS transforms.

Follow-ups:
> The pizza photos look soft on a big screen. Load a small version first and swap in the big one after it's decoded.
> Add an "Open now · until 23:30" pill that reads the real opening hours.

## 2. Set your own table

> New section "Set your own table". White background, 16:9. Big round table on the left, a one-column dish list on the right with tabs (To start, From the wok, From the roast, Noodles & rice, Something sweet). Tapping + puts the dish on the table with a little drop animation and a ×2 badge if added twice. A sticky "Your table" ticket shows the items and a live total in ₹. "Order with my booking" scrolls to the booking form and carries the order along.

## 3. Kitchen

> Kitchen section: full-width looping video of the wok station, dark overlay, headline "Clean flavours, fierce fire, honest ingredients", a "See the menu" button. Under it, 4 combo cards with photo, tag (Chef's pick, Signature, Date night, Group), rating, old price crossed out and the saving.

## 4. Dining at The Wok

> "Dining at The Wok": a row of tall photo strips (roast duck, dim sum, wok station, hand-pulled noodles, oolong service, Sichuan pantry, dumpling bar, the bar, long tables). One is open wide with its name; the others are thin with vertical labels. Hover opens on laptop. On mobile stack them vertically.

Follow-up:
> On mobile, when I tap a strip it should open that one, but it jumps back to another one.
*(Cause: scroll-driven opening overrode the tap. Fix: after a tap, scroll-opening stays off until you scroll about a third of a screen.)*

## 5. Cocktail reel

> Cocktail section: huge headline "Wildly / Seriously / Deliciously" typing and deleting the first word, then "DELICIOUS." Below, 8 cocktail cards with big orange numbers 01–08. Pin the section and turn vertical scroll into horizontal movement of the cards; the cards tilt a little with the scroll speed. A progress bar "01 / 08" at the bottom.

Follow-up:
> The jelly ribbon with cocktail names should stay with this section on laptop and mobile.

## 6. Offers

> A promo slider in a rounded card: "Hand-folded dim sum brunch feast, Saturday & Sunday, save 30%", "Happy hour", etc. Dish photo on the right, arrows, dots.

## 7. Menu book

> Make the menu a real book. Section "The Menu – Open the book". A closed leather cover with the logo; scroll and the cover opens; keep scrolling and pages turn one by one like paper (slight bend, shadow on the turning page). Left page is a full photo with the chapter name, right page is the dish list with Chinese characters, veg/non-veg marks and dotted leaders to the price. Chapter chips under the book jump to a spread. On phones show one page width and bigger text.

Follow-ups:
> On mobile there's empty space under the book. Remove it and bring the next section up.
> On laptop and mobile the menu text must be sharp and clear.
*(Cause: pages lying flat still had a tiny 3D depth, which scales the text under perspective. Fix: flat pages go to exactly zero depth and only the top page of each pile is drawn.)*

## 8. Fire & Steam

> Two stations, one frame: the fire video on one side and the steam video on the other, with a round drag handle to wipe between them (it sweeps gently by itself until touched). Labels "02 Fire – wok hei at 400°" and "03 Steam – bamboo, slow & soft". Big outlined marquee text "Fire & Steam · Wok Hei · Dim Sum" behind. Add a "Book a reservation" button and a small "Pick your seat in 3D" card.

## 9. Every night has a mood

> Crimson rounded section "At the bar this week – Every night has a mood." An endless auto-scrolling strip of tilted photo cards, each with a day pill and the night's name (Sunset Sessions, Neon Fridays, Ladies Night, Live Sets…). Pause on hover.

Follow-up (with a screenshot of a reference site):
> The explanation should come like this: card = photo + white title bar with a round arrow; the active card lifts and opens a details panel underneath (Category / value, then the description).

## 10. Booking

> One-screen booking card: "Book a table." Date chips (today plus the next days, closed days greyed out), time chips, seat zones with photos (Bar counter, Terrace, Lounge, Sunset deck), guests stepper, name, phone. "Request my table" and "Book in 3D view". On laptop a rotating photo panel with a live ticket that fills in as you choose.

Follow-up:
> On mobile it's too congested. Make it next level with an image.
*(Phones now get the rotating photo as a short cover with the title sitting on it.)*

## 11. Performance pass

> Now optimise load time. Everything should be smooth on mobile, laptop and all devices. All photos and videos stay high quality, but the site has to be fast.

---

## Prompt utilisé pour les sept dernières pizzas

Les sept photos ci-dessous sont présentes et reliées au site. Ce prompt est conservé si une image doit être régénérée ; joindre une photo existante, par exemple `public/images/pizzas/pizza-margarita.png`, comme référence.

> I'm creating food photos for the Camion Bellagio pizza website. Generate the 7 missing pizzas below, **one separate image at a time**, in the same style as the attached reference. Generate the first image now; each time I say "next", generate the next pizza on the list.
>
> **Consistent style for all seven images**
> - Photorealistic, appetising, high-end editorial food photography; camera exactly overhead at 90°, with no perspective or tilt.
> - Soft warm daylight from the top-left and a subtle shadow toward the bottom-right.
> - A matching round cream stoneware plate with a thin dark-green rim, centred and filling about 90% of a square image.
> - A truly transparent background (PNG with an alpha channel), including around the plate and its soft shadow. Do not draw a checkerboard, black background, tablecloth, text, logo, hands or utensils.
> - Show one whole round pizza with a golden crust, except for the calzone, which must be a folded half-moon. Match the listed ingredients; do not add unlisted toppings.
>
> **Images to generate, in order**
> 1. **pizza-toscane.png**: tomato base, Fior di latte mozzarella, chorizo, minced beef, onions and crème fraîche added after baking.
> 2. **pizza-calzone.png**: folded half-moon calzone with tomato, Fior di latte mozzarella, fresh mushrooms, white ham and egg inside; golden blistered crust, with a little tomato and melted cheese visible.
> 3. **pizza-fermiere.png**: crème fraîche base, Fior di latte mozzarella, chicken and peppers.
> 4. **pizza-rustica.png**: crème fraîche base, Fior di latte mozzarella, fresh mushrooms, minced beef and melted camembert.
> 5. **pizza-pesto.png**: crème fraîche base, Fior di latte mozzarella, cherry tomatoes, prosciutto, parmesan and green pesto.
> 6. **pizza-boursina.png**: crème fraîche base, Fior di latte mozzarella, fresh mushrooms, minced beef, Boursin cheese and a baked egg.
> 7. **pizza-salmone.png**: crème fraîche base, Fior di latte mozzarella, salmon, tarragon and lemon.

Pour remplacer une image, l'enregistrer avec le nom indiqué dans `public/images/pizzas/`. Respecter les majuscules et minuscules du nom réel du fichier. La photo actuelle de la Salmone comporte des tomates et de la roquette, absentes de la recette.

### Transparence des photos existantes

Les 24 photos actuellement présentes ont des zones transparentes aux coins. Les six photos signalées précédemment ont été remplacées par des versions avec transparence.
