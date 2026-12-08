# HTML-in-Canvas: no off-main-thread CSS animations

A minimal demo showing that CSS animations inside `<canvas content="drawable">` don't run
off the main thread, even when the canvas is drawn by a worker with `OffscreenCanvas`.

Live: https://ewewraw.github.io/hic-offscreen-threaded-animations/ (Chrome 157+)

Press **Block the main thread for 3 seconds** and watch:

| Row | What it is | While the main thread is blocked |
|---|---|---|
| Reference | Plain DOM, CSS `transform` animation | Keeps moving (compositor thread) |
| 1 | CSS animation, drawn on the main thread | Freezes |
| 2 | No CSS animation; a worker animates an `OffscreenCanvas` | Keeps moving |
| 3 | CSS animation, drawn by a worker on an `OffscreenCanvas` | Freezes: new snapshots come from the main thread |

Why: in Chromium, content in canvas subtrees doesn't get compositing reasons
([compositing_reason_finder.cc](https://source.chromium.org/chromium/chromium/src/+/82c9f77465f4db1643ff2b1b1f5d59b2440870b1:third_party/blink/renderer/core/paint/compositing/compositing_reason_finder.cc;l=394)),
and `drawElementImage()` uses main-thread paint records rather than compositor animations
([compositor_animations.cc](https://source.chromium.org/chromium/chromium/src/+/82c9f77465f4db1643ff2b1b1f5d59b2440870b1:third_party/blink/renderer/core/animation/compositor_animations.cc;l=929)).
