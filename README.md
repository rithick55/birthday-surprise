# TharunKarthick Birthday Surprise

A five-stage interactive birthday experience built with React, Vite, Framer Motion, and Lucide React. It includes five independently selectable color themes, animated fireworks after the welcome screen, and display-quality English/Tamil typography.

## Run locally

1. Install [Node.js](https://nodejs.org/) (18 or newer recommended).
2. Extract this ZIP and open the project folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build, run `npm run build`. Preview it with `npm run preview`.

## Add your photos

Place your eight image files in `public/photos/` and use these exact names:

- `photo1.jpg`
- `photo2.jpg`
- `photo3.jpg`
- `photo4.jpg`
- `photo5.jpg`
- `photo6.jpg`
- `photo7.jpg`
- `photo8.jpg`

The gallery already contains exactly eight frames. Until you add the files, attractive empty placeholders are shown. JPG files are recommended; if you use another format, update the matching paths in `src/App.jsx`.

## Add background music

Place your instrumental audio file at:

`public/music/birthday.mp3`

The music control is mounted at the application level, so playback continues as the visitor moves between stages. Browsers require a user gesture before audio can start; the app enables music after the first interaction. If the audio file is missing, the rest of the website still works.

## Passcode

The passcode is `2005`. To change it, edit the comparison in the `Passcode` component in `src/App.jsx`.

## Appearance themes

Use the **Appearance** button in the top-right corner to select one theme at a time:

- Pink & Gold
- Party Pop
- Sunset Fiesta
- Midnight Celebration (default)
- Candy Mint

The selected theme changes the page background and accent styling; palettes are not blended together.

## Experience flow

1. Passcode welcome screen
2. Press-and-hold gift box (1.5 seconds)
3. Birthday celebration and cake
4. Eight-photo memory gallery with zoom modal
5. Birthday wishes with Tamil/English toggle and replay

All assets are served from Vite's `public` directory at root-relative URLs. Google Fonts are used for the decorative English headings and Noto Tamil families are used for readable, elegant Tamil text; an internet connection is needed to fetch these web fonts.
