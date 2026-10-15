# Fonts used by the Open Graph image

`app/opengraph-image.tsx` renders the link-preview image with `next/og`, which
needs static WOFF/TTF files (it can't read the variable WOFF2 files that
`next/font` serves to the browser). These static instances are bundled here:

| File | Family | Instance | Designer |
| --- | --- | --- | --- |
| `martian-mono-expanded-800.woff` | Martian Mono | wdth 112.5, wght 800 | Evil Martians |
| `martian-mono-400.woff` | Martian Mono | wdth 100, wght 400 | Evil Martians |
| `architects-daughter.woff` | Architects Daughter | Regular 400 | Kimberly Geswein |

All three are licensed under the **SIL Open Font License 1.1**
(https://openfontlicense.org), which permits bundling and redistribution with
software. Source: Google Fonts.
