# Harf — Farsi learning demo

An editable HTML, CSS, and JavaScript project. No build step, API keys, backend, or npm dependencies are needed.

## Run locally

1. Extract the ZIP.
2. Open the `harf` folder in VS Code or your preferred editor.
3. In a terminal inside that folder, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

On Windows, use `py` instead of `python3` if necessary.
4. Open http://localhost:8000 in your browser.
5. Stop the server with Ctrl+C.

Alternatively, use VS Code's Live Server extension on `dist/index.html`.
Use localhost rather than opening the file directly so microphone access and browser storage work consistently. Allow microphone permission when trying recording. Remote hosting needs HTTPS for microphone access.

## Files to edit

- `dist/index.html`: page structure and script loading order.
- `dist/style.css`: layouts, colors, responsive styling, and character styling.
- `dist/app.js`: original demo functions, recording, navigation, progress, and phrase data.
- `dist/journey.js`: current lesson flow, examples, pronunciation breakdowns, six-pair matching game, and final conversation. It overrides some original functions in app.js; edit this file for the current teaching flow.
- `dist/sound.js`: sound toggle and saved sound preference.
- `dist/audio/`: included MP3 examples and narration. Some older clips are retained but no longer used by the current lesson.

Keep script loading order: sound.js, app.js, journey.js.

## Included functionality

- One complete greeting lesson with six phrases.
- Short conversation examples, matching, and a five-turn final conversation.
- Persian text, plain English-letter pronunciation, and syllables grouped by word.
- Audio playback, slower examples, and a sound toggle.
- Microphone recording, playback, and example/recording comparison.
- Browser-local progress and sound preferences.
- Preview entries for the original 20-lesson outline.

## Current limitations and planned expansion

The proposed 30-day course, five longer section-end conversation missions, and post-day-30 everyday Farsi/slang stage have been discussed but are NOT implemented in this export. The later lesson entries are previews, not complete lessons.

Recordings stay in the browser tab and are discarded when leaving the exercise. Progress is in localStorage, not an account database. There is no speech recognition or pronunciation scoring.

Audio is synthetic and should be reviewed by a fluent Iranian Farsi speaker before treating it as final teaching material. The isolated kh sample needs particular review. Existing files are provided; no audio generation service is needed to run the demo.

Google Fonts are imported by the stylesheet and need internet access; system fonts are used as fallback. Audio and app code are included locally.

## Publishing elsewhere

Upload the contents of `dist` to a static HTTPS host. This export excludes ChatGPT hosting metadata, Git history, and credentials. Editing this ZIP does not automatically change the existing hosted demo.

## Development notes

This is prototype code, with some older functions overridden by journey.js and incremental CSS rules. A useful next refactor is separating course content from rendering and consolidating duplicate functions before implementing the full course.

Exported from source commit: 58117321632c90b2f9ff3fcbeba234b65a7f8fc0.
