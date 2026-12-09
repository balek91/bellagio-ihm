# Pseudocode

Plain-language pseudocode for the interactive parts. It's not the real code; it shows the logic.

---

## Hero: rotating table
```
// Pizzas come from DATA.pizzas, filtered by category.
STEP = 40deg                             // fixed spacing, tuned for the visible part only
VISIBLE = angles within about ±90deg of the front
category = "tomate"                      // selected on load
pizzas = all pizzas of DATA.pizzas whose category == category   // any count: 4, 8, 10...
current = 0

function angleOf(i):
    return i * STEP                      // never 360 / pizzas.size()

function render():
    table.rotation = -current * STEP
    for each i whose angle is in VISIBLE (looping with i mod pizzas.size()):
        place pizzas[i mod size] at angleOf(i)   // ring repeats virtually when few pizzas
        pizza.rotation = +table.rotation         // pizzas stay upright
    don't render anything outside VISIBLE
    show name, price, description of pizzas[current]
    image = pizza.image ?? margarita.image

function goTo(i):
    current = wrap(i, 0..pizzas.size())
    render()

function setCategory(c):
    category = c
    spin the table so the current pizzas leave the visible area
    pizzas = pizzas filtered by c
    current = 0
    spin the new ones in; stop on pizzas[0]
    highlight the active filter pill

filter pills -> setCategory(pill)
arrows       -> goTo(current ± 1)
drag         -> rotate with the pointer; on release snap to the nearest pizza
"Voir la pizza" -> zoom the plate, fly sprites of the ingredients listed in the pizza's recipe around it

image loading:
    show small pizza image first
    load the big one in the background; swap it in only after it has decoded
```

## Set your own table
```
order = {}                              // dishId -> quantity
on "+" for dish d:
    order[d] += 1
    drop the dish onto the next free spot on the table (small fall + bounce)
    if order[d] > 1: show "×n" badge on that plate
    update ticket: list lines, total = Σ price * qty
on "Order with my booking":
    save order summary
    scroll to booking form; show "Pre-order · ₹total · items…" line there
```

## Menu book (scroll-driven page turns)
```
leaves = all page sheets (front + back face each)
section height = viewport * (1 + pages * 0.8)        // room to scroll
measure section top/height once; re-measure on resize

every animation frame (only while the section is near the screen):
    target = (scrollY - sectionTop) / (sectionHeight - viewport) mapped to 0..pages
    p = p + (target - p) * 0.09                      // smooth follow
    if p and the hover peek haven't changed: skip the frame
    for each leaf i:
        t = ease(clamp((p - i - 0.1) / 0.8, 0, 1))  // 0 = right side, 1 = turned
        if t is exactly 0 or 1:
            lay it flat with NO depth (keeps the text pixel-sharp)
            draw it only if it is the top page of its pile
        else:
            lift = sin(pi * t)
            rotateY(-180 * t), raise by lift, small bend, darken while lifted
    centre the book: closed cover centred, open spread centred (rounded to whole px)

chapter chip click -> smooth-scroll to that spread's scroll position
phones: when the pin ends, pull the next section up into the empty space below the book
```

## Cocktail reel (vertical scroll -> horizontal cards)
```
reel height = viewport + (trackWidth - viewport) + extra hold
cache reelTop, reelSpan (re-measure when the page size changes)

every frame:
    if the reel is off screen and settled: do nothing
    p = clamp((scrollY - reelTop - hold) / (reelSpan - 2*hold), 0, 1)
    x = x + (-p * maxX - x) * 0.1                    // eased
    track.translateX(x)
    wobble = (target - x) * small factor             // cards tilt with speed
    update progress bar and "0n / 08" only when p changed
```

## Jelly ribbon
```
centre line = chain of points with a slow sine sway
text flows along the path and scrolls sideways at a constant speed
the mouse pulls nearby points and pushes them apart as it crosses
runs only while the ribbon is on screen
```

## Dining strips (mobile tap vs scroll)
```
open(strip): mark it open, others closed
laptop: hover -> open
phone:
    on scroll: open the strip under 55% of the screen height
    on tap: open it and remember scrollY
        ignore scroll-opening until the user has scrolled ~1/3 screen further
```

## Every night has a mood (cards)
```
items = 4 weekly nights + extra bar photos with captions
render the list twice side by side; CSS animates translateX(-50%) forever (seamless loop)
card = photo + day pill | white bar: title + round arrow | hidden details panel
hover (laptop) or tap (phone):
    straighten + lift the card, fill the arrow red
    open details panel (When: day, description)
    pause the strip while a card is open
```

## Lazy videos
```
for each video with data-src:
    when within 600px of the screen:
        src = (small screen or data-saver) ? phone version : full version
    when ≥15% visible: play
    when not visible: pause
```

## Booking card
```
days  = today + next N days; closed days disabled (from opening hours)
times = slots for the chosen day
zones = Bar counter / Terrace / Lounge / Sunset deck (photo chips)
guests stepper 1..20, name, phone
every change -> update the live ticket (date, time, guests, seat)
submit -> validate -> stamp "Requested" on the ticket
```
