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

## Image prompts (food flat-lays)

All 27 images were made **in one chat** so the light, colour palette and overall look match. Each is placed separately in code.

> I'm building a warm, modern Italian pizza food-truck website for "Bellagio". Its visual identity uses deep forest green, warm golden yellow and soft cream. It has an interactive section showing a round Italian trattoria table from directly above: 24 whole pizzas sit in a ring on a cream linen tablecloth with understated forest-green and golden-yellow details; the table rotates to each pizza, and when a pizza is opened, small loose ingredients from its recipe appear around it. I place every image separately in code, so I need 27 SEPARATE images, one after another, all in exactly the same style. Make image 1 now, then continue with the next each time I say "next".
>
> **Rules for every image**
> - Camera exactly straight down from above (90° top-down flat lay). No perspective, no tilt, no angle.
> - Soft warm daylight from the top-left, soft short shadow toward the bottom-right. Same light in every image.
> - High-end editorial food photography, photorealistic, rich natural colours, very sharp, appetising.
> - Tableware: for pizzas 2–25, use the same round, handmade matte cream stoneware plate with a thin deep-green rim, understated and consistent with Bellagio's colours.
> - Images 2–27: transparent background (PNG with alpha). Only the pizza on its plate (images 2–25) or ingredients (images 26–27), with its own soft shadow. No tablecloth, no hands, no text, no logos, no pizza cutters crossing the edge.
> - Pizzas: whole and perfectly round, centred on the plate, with a clearly visible golden crust and toppings; plate fills ~90% of a 1024×1024 square.
>
> **The 27 images**
> 1. **linen**: a seamless tileable texture of cream/beige woven linen with a very subtle deep-green and golden-yellow checked detail, flat and evenly lit, fine visible weave, no folds, no shadows, no vignette.
> 2. **pizza-margarita**: classic round tomato pizza with Fior di latte mozzarella, black olives and oregano; generous, appetising toppings, clearly visible golden crust.
> 3. **pizza-reine**: tomato pizza with Fior di latte mozzarella, fresh mushrooms, white ham, black olives and oregano; evenly distributed toppings, clearly visible golden crust.
> 4. **pizza-speciale**: pizza with a honey-mustard base, Fior di latte mozzarella, chicken, onions, peppers and parmesan; clearly visible golden crust.
> 5. **pizza-truffee**: pizza with truffle cream, Fior di latte mozzarella, fresh mushrooms, prosciutto and parmesan; earthy, elegant toppings, clearly visible golden crust.
> 6. **pizza-vesuviana**: tomato pizza with Fior di latte mozzarella, anchovies, black olives and oregano; clearly visible golden crust.
> 7. **pizza-primavera**: tomato pizza with Fior di latte mozzarella, cherry tomatoes, peppers and egg; colourful, clearly visible golden crust.
> 8. **pizza-verde**: tomato pizza with Fior di latte mozzarella, fresh mushrooms, peppers, artichokes, onions and tarragon; colourful, clearly visible golden crust.
> 9. **pizza-figuera**: tomato pizza with Fior di latte mozzarella, figs, prosciutto and goat cheese; sweet-and-savory toppings, clearly visible golden crust.
> 10. **pizza-mergueza**: tomato pizza with Fior di latte mozzarella, sliced merguez sausage, marinated peppers, onions and a baked egg; clearly visible golden crust.
> 11. **pizza-toscane**: tomato pizza with Fior di latte mozzarella, chorizo, minced beef, onions and a drizzle of crème fraîche added after baking; clearly visible golden crust.
> 12. **pizza-calzone**: a folded half-moon calzone with tomato, mozzarella, mushrooms, white ham and egg inside, golden blistered crust, a little tomato and melted cheese peeking out.
> 13. **pizza-bellaquatro**: tomato pizza with Fior di latte mozzarella, mushrooms, artichokes, white ham, cherry tomatoes and black olives, split into four tidy quarters; clearly visible golden crust.
> 14. **pizza-fermiere**: crème fraîche base pizza (white, no tomato sauce) with Fior di latte mozzarella, chicken and peppers; clearly visible golden crust.
> 15. **pizza-rustica**: crème fraîche base pizza with Fior di latte mozzarella, fresh mushrooms, minced beef and melting camembert slices; clearly visible golden crust.
> 16. **pizza-fondante**: crème fraîche base pizza with Fior di latte mozzarella, potato slices, smoked bacon lardons, melting reblochon and onions; clearly visible golden crust.
> 17. **pizza-fromagere**: crème fraîche base pizza with Fior di latte mozzarella, gorgonzola, camembert and parmesan; rich, bubbling cheese, clearly visible golden crust.
> 18. **pizza-dolcevita**: crème fraîche base pizza with Fior di latte mozzarella, walnuts, prosciutto, goat cheese and a drizzle of honey; clearly visible golden crust.
> 19. **pizza-pesto**: crème fraîche base pizza with Fior di latte mozzarella, cherry tomatoes, prosciutto, parmesan shavings and spoonfuls of green pesto; clearly visible golden crust.
> 20. **pizza-boursina**: crème fraîche base pizza with Fior di latte mozzarella, fresh mushrooms, minced beef, dollops of Boursin cheese and a baked egg; clearly visible golden crust.
> 21. **pizza-burrabella**: crème fraîche base pizza with Fior di latte mozzarella, cherry tomatoes, prosciutto and a whole creamy burrata in the centre; clearly visible golden crust.
> 22. **pizza-tuna**: crème fraîche base pizza with Fior di latte mozzarella, flaked tuna, onions, black olives and tarragon; clearly visible golden crust.
> 23. **pizza-salmone**: crème fraîche base pizza with Fior di latte mozzarella, ribbons of smoked salmon, tarragon and thin lemon slices; clearly visible golden crust.
> 24. **pizza-emeraude**: pesto and crème fraîche base with Fior di latte mozzarella, smoked bacon lardons, peppers and goat cheese; clearly visible golden crust.
> 25. **pizza-libera**: an appetising example of the customizable pizza: tomato base, Fior di latte mozzarella and four toppings chosen from the ingredients shown in this set; clearly visible golden crust.
> 26. **props-1**: one square image with 19 small loose pizza ingredients in a tidy 5×4 grid, none touching, one space left empty: ripe tomato, Fior di latte mozzarella, black olives, oregano sprig, fresh mushrooms, white ham slice, prosciutto slice, cooked chicken pieces, red onion, bell pepper, marinated pepper strips, parmesan shavings, anchovy fillets, cherry tomatoes, egg, artichoke, tarragon sprig, fig, goat cheese round.
> 27. **props-2**: one square image with 19 small loose pizza ingredients in a tidy 5×4 grid, none touching, one space left empty: potato slices, minced beef, sliced chorizo, merguez sausage, small ramekin of crème fraîche, small ramekin of pesto, smoked bacon lardons, honey dipper with honey, mustard in a small ramekin, small ramekin of truffle cream, camembert wedge, reblochon wedge, gorgonzola wedge, walnuts, Boursin cheese, burrata, flaked tuna, smoked salmon slice, lemon slice.
>
> If you cannot make a transparent background, use a perfectly flat solid pure black background instead.
