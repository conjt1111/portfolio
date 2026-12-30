# Samriddhi's Studio — Where Data Meets Design

React + Vite + Tailwind CSS + Framer Motion.

## Run it
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev        # http://localhost:5173

## Change content
Everything is in `src/data/portfolioData.js` (edit guide at the top).
Run `npm run check` afterwards.

## Add your background images
1. In Canva, on a COPY of your design, delete the text, orbs, cards, pills and top bar.
2. Export pages 1–9 as PNG.
3. Put them in a new folder `incoming/`, named 1.png … 9.png.
4. Run `npm run images`. It converts to 1920×1080 WebP. Stacked pages are cropped to the top half.

| Canva slide | File in public/images | Scene | Remove before export |
|---|---|---|---|
| 1 | scene1.webp | Floating island | top bar, title, subtitle, orb, popup half |
| 2 | scene2.webp | Garden path | top bar, orb, "Move in" |
| 3 | scene3.webp | Entrance / About | top bar, About card, orb, "Move in" |
| 4 | scene4.webp | Studio hub | pills, pointer lines, "+" |
| 5 | scene5.webp | UI/UX room | popup half, "Back" button |
| 6 | scene6.webp | AI video room | nothing visible |
| 7 | scene7.webp | Power BI room | glowing dot |
| 8 | scene8.webp | Logo room | nothing visible |
| 9 | scene9.webp | Excel room | nothing visible |

Hotspots off by a little? Change `x` / `y` in `portfolioData.js`.

## Publish
    npm run build      # creates dist/
Upload the contents of `dist/` to GitHub Pages, or drag `dist/` onto Netlify Drop.
