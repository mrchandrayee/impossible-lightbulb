# The Impossible Lightbulb

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/impossible-lightbulb/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Runnable HTML/CSS/JavaScript reconstruction of the uploaded **4.6-second** screen recording (720 × 1280, 30 fps).

## Run
1. Extract `impossible-lightbulb.zip`.
2. Open `index.html` in a modern browser.
3. Drag the hanging pull cord downward and release it. You can also focus the cord and press Enter or Space.
4. The bulb lights up, then blows out and displays **“💥 it always blows out”**.
5. Select **try again** to reset the experiment.

No npm, build tools, backend or API keys required.

Optional local server:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## What the video shows

The page is framed like a small browser preview, with three code panels below it (HTML, CSS, JS).

**Visible title:** “The Impossible Lightbulb”  
**Subtitle:** “pull the cord — you can never keep it on”

The bulb hangs in the center of a dark blue/charcoal scene. Pulling the cord changes the background to a warm amber/yellow glow and illuminates the bulb. After a short interval, the light goes out, the scene returns to dark, and a small message appears:

**💥 it always blows out**

The code preview labels show `HTML`, `CSS` and `JS`, with filenames `index.html`, `styles.css` and `app.js`.

## Source extraction accuracy

The uploaded video is 720 × 1280. The three source-code panels are visible only as small strips at the bottom of the screen. Their individual code characters are too small to transcribe reliably, so I have not presented guessed text as the original source. The HTML/CSS/JS panels included in this project are explanatory examples. The rest of the implementation is reconstructed from the actual visible UI and behavior.

## Included behavior
- SVG light bulb illustration with metallic screw base and hanging cord.
- Drag-to-pull interaction using Pointer Events.
- Keyboard interaction: Enter or Space while the cord control is focused.
- Warm amber scene and glowing bulb when switched on.
- Automatic blow-out after 1.8 seconds.
- Dark scene restored with “it always blows out” message.
- Try again reset control.
- Responsive layout and reduced-motion support.

## Files
- `index.html` — browser frame, headline, SVG bulb, cord control and code-preview cards.
- `styles.css` — dark/warm scenes, bulb glow, cord, layout and responsive styles.
- `app.js` — drag handling, keyboard input, light timer, blow-out and reset logic.
- `README.md` — run instructions and extraction notes.

## Limitations
This is a frontend-only visual experiment. The original source code is not recoverable from the tiny code panels in this recording. The bulb illustration is recreated as SVG and the timing/interaction are reconstructed from the visible animation; no physical switch, electrical circuit or external service is connected.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
