# Game Box

Touch games for small children, in one page with no adverts, no sign-in and nothing to download.

There are 27 games in four groups:

- Tap and play: balloons, fireworks, peekaboo animals, music, paint, stickers, bath time
- Go and play: rescue drive, an open world to explore, maze, keep the balloon up, ice cream shop
- Numbers: feed the monster, count, sums, more or less, count up, dot to dot
- Think and play: pairs, shapes, jigsaw, patterns, sorting, detective, copy me, find it, odd one out

## Put it on an iPad

1. Open the page in Safari while online.
2. Tap Share, then Add to Home Screen.
3. Open it once from the new icon while still online.

After that it works with no internet, full screen, from its own icon.

## For grown-ups

Hold the "Grown-ups" button on the home screen to switch sound or the talking voice off, to require a hold on the home button, or to add the children's names to the title. Names and settings are saved on the device only.

The games talk with a recorded natural voice (`voice-2.bin`, about 8 MB, with its index in `voice-2.json`). If that file is not there, they fall back to the device's own voice.

Everything else is in `index.html`. `sw.js` keeps a copy of the page and the voice on the device for offline use.
