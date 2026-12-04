# filefinch site: the pneumatic tube dispatch office

The site is a mid century dispatch office with one unusual rule: there is
no mail room. Every device is a dispatch station (a brass and enamel
console), every file is a sealed glass capsule, and Finn the finch, the
dispatch clerk in a pillbox cap, sends it whooshing through one private
glass tube that runs straight from one desk to the other. Nothing is
sorted, stored or read on the way, which is exactly what filefinch does
with WebRTC.

## Type

- Headlines: **Young Serif**, a warm mid century serif, set large and tight.
- Text: **Albert Sans**, a clean grotesk for reading and for controls.
- Nameplates: **Michroma**, a wide machine plate face, only for small
  uppercase eyebrows, gauge labels and the station dial. Never for text.
- Mono: **Reddit Mono**, for the six words, codes, sizes and file names.
- Japanese: **BIZ UDPGothic** for text and headlines (loaded on the ja
  pages only); the Latin faces stay for names and numbers.

## Palette

| Token | Light (day office) | Dark (after hours) |
| --- | --- | --- |
| paper | enamel pistachio #e9efe4 | bottle green #0c1613 |
| paper2 | deeper enamel #dde6d6 | #12201c |
| card | form paper #f7f9f3 | desk #15241f |
| ink | gunmetal #1c2427 | lamp lit paper #e8efe6 |
| ink2 | #45524f | #a9bab2 |
| brass | #b07d2b (text: #7d5714) | lamp brass #d6a64e |
| glass | capsule aqua #2f9fb0 | lit capsule #72e3ec |
| coral | Finn coral #e85f3f (buttons #c2452a) | #ff7a59 |
| enamel | celadon machine body #8fb8a3 | #2c4a3f |
| lamp | | brass lamp glow #f2b850 |

Coral is Finn and the one call to action. Brass is for hardware (rivets,
end caps, dials, rules). Aqua is glass and motion: the tube, the capsules,
the lamps that track a transfer.

## Grid and layout

A 12 column grid inside a 76rem frame, with a 1px brass hairline rule
between sections like the seams of an enamel panel. Sections alternate
between the plain enamel wall and a darker "console" band. Eyebrows are
riveted nameplates. Cards are capsules (pill ends, brass caps) or forms
(dispatch slips with a perforated edge), never generic rounded boxes. No
aurora, no bento, no step cards, no tilted code window.

## Hero

Two dispatch stations stand on the right: a laptop on a brass desk console
and a phone in a brass cradle. One glass tube arcs between them, with
tracking lamps along it. Capsules travel inside the tube (CSS offset path),
a pressure gauge on the console swings while they fly, and Finn stands on
the tube clamp holding a dispatch slip with the six words. The headline sits
left in Young Serif; the CTA is a coral lever button.

## Signature interactions

1. **Dispatch counter** (Voodoo island under the hero): choose what goes in
   the capsule from a custom listbox, choose the direction with a segmented
   control, seal it with a passphrase switch, press Dispatch. The capsule
   flies through the tube, the gauge needle climbs, and a delivery slip
   prints the result. It is a labelled simulation of what the app does.
2. **Punch the six words**: a perforated slip shows six pairing words. Type
   in the field and the slip punches the letters you typed; four letters of
   a word are enough to lock it in, as in the app.
3. **Station dial**: on wide screens a small brass dial on the right edge
   points at the section in view and works as navigation.

Also: FAQ answers are capsule drawers that slide out, scenario tabs are
station selector keys, the counters are gauges whose needles settle on the
value, and the theme switch is a brass lever.

## Motion

Capsules glide on a path, gauges ease out, drawers slide, lamps blink once.
Everything stops under prefers-reduced-motion, where every state is shown at
its final value.

## Illustrations

Hand written SVG in `art/tube.mjs`: flat enamel shapes, brass with one
highlight stroke, glass drawn as two strokes and a soft fill, dot grain on
shadows. Inline on the page with CSS custom properties, so the same drawing
follows the light and the dark theme. Pieces: hero stations, Finn the
clerk, sealed capsule, capsule train (any size), capsule rack (folders),
valve (resume), two stations (scenarios), lost capsule (404).

## Rules kept from before

Monsoon, Voodoo.js and glyphfox pinned and credited; every icon comes from
glyphfox; four languages from one template; no native looking controls; no
dashes or emoji; one H1 per page; light and dark both first class, with the
`only light` and `only dark` color scheme so forced dark browsers keep the
chosen theme.
