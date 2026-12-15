# Sri Vinayaka Travels — Destination Image Replacement Guide

The approved website layout, CSS, colors, typography, spacing, section order, text, cards, navigation, buttons and booking behavior are unchanged. This update focuses on replacing the images used in **Popular Routes from Tirupati** and **Explore Incredible India** with actual high-resolution photographs.

## 1. Download the HD photos

The package contains a downloader and a manifest for 36 unique photo files. From the project root in VS Code, run:

```cmd
npm.cmd install
npm.cmd run images:download
```

The photos are saved in:

`public/images/destinations/hd/`

The downloader also runs automatically before `npm.cmd run dev` and `npm.cmd run build`. It requests approximately 1,800-pixel-wide local copies from Pexels and Wikimedia Commons. It does not artificially upscale the previous screenshot crops or apply fake sharpening; it obtains a different, original real photograph at a higher source resolution.

**The photograph binaries are fetched when you run the command; they are not pre-included in this ZIP.** The preparation environment could not download third-party image bytes. If a request fails, the script reports it and the old local fallback continues to display for that card. Retry `npm.cmd run images:download` or replace that named file yourself before launch.

## 2. Replace any one image without editing code

1. Open `public` → `images` → `destinations` → `hd`.
2. Find the filename from the tables below.
3. Make a backup of the old file.
4. Copy your own high-resolution, licensed photograph into the folder.
5. Rename it to the exact same filename (including `.jpg`).
6. Run `npm.cmd run dev` and check the card.
7. Run `npm.cmd run build` and push the changed image file to GitHub; Netlify will publish it on the next deployment.

The downloader skips existing non-empty image files. It therefore does not replace the photographs you add yourself. To fetch the source version again, delete just that file and run `npm.cmd run images:download`. To force a refresh of all files, `npm.cmd run images:refresh` overwrites all destination photos; use it carefully.

## 3. Popular Routes from Tirupati — image map

| Route card | Local file |
|---|---|
| Tirumala | `tirumala.jpg` |
| Srikalahasti | `srikalahasti.jpg` |
| Kanipakam | `kanipakam.jpg` |
| Tiruchanur | `tiruchanur.jpg` |
| Srinivasa Mangapuram | `srinivasa-mangapuram.jpg` |
| Govindaraja Swamy Temple | `govindaraja.jpg` |
| Chandragiri | `chandragiri.jpg` |
| Vellore Golden Temple | `vellore-golden-temple.jpg` |
| Chennai | `chennai.jpg` |
| Bangalore | `bangalore.jpg` |
| Kanchipuram | `kanchipuram.jpg` |
| Mysore | `mysore.jpg` |
| Pondicherry | `pondicherry.jpg` |
| Rameswaram | `rameswaram.jpg` |
| Madurai | `madurai.jpg` |
| Ooty | `ooty.jpg` |
| Kodaikanal | `kodaikanal.jpg` |
| Munnar | `munnar.jpg` |
| Coorg | `coorg.jpg` |
| Hampi | `hampi.jpg` |

## 4. Explore Incredible India — image map

| Gallery card | Local file |
|---|---|
| Tirupati Balaji | `tirumala.jpg` |
| Rameswaram | `rameswaram.jpg` |
| Kashi Vishwanath | `kashi-vishwanath.jpg` |
| Ooty | `ooty.jpg` |
| Munnar | `munnar.jpg` |
| Goa | `goa.jpg` |
| Jaipur | `jaipur.jpg` |
| Hampi | `hampi.jpg` |
| Tirumala | `tirumala.jpg` |
| Srikalahasti | `srikalahasti.jpg` |
| Kanipakam | `kanipakam.jpg` |
| Vellore Golden Temple | `vellore-golden-temple.jpg` |
| Shillong | `shillong.jpg` |
| Darjeeling | `darjeeling.jpg` |
| Shimla | `shimla.jpg` |
| Manali | `manali.jpg` |
| Kodaikanal | `kodaikanal.jpg` |
| Coorg | `coorg.jpg` |
| Araku Valley | `araku.jpg` |
| Kerala Backwaters | `kerala-backwaters.jpg` |
| Pondicherry | `pondicherry.jpg` |
| Mahabalipuram | `mahabalipuram.jpg` |
| Mysore Palace | `mysore.jpg` |
| Ajanta Caves | `ajanta.jpg` |
| Madurai Meenakshi Temple | `madurai.jpg` |
| Golden Temple | `golden-temple.jpg` |
| Jagannath Temple | `jagannath.jpg` |
| Rishikesh | `rishikesh.jpg` |
| Andaman Islands | `andaman.jpg` |
| Konark Sun Temple | `konark.jpg` |

## 5. Image quality and cropping

- Prefer genuine landscape photos at 1,600–2,000 px wide or higher.
- Avoid watermarks, screenshots, collages and text embedded inside the image.
- Select images that really depict the destination named on the card.
- Do not use image enlargement as a substitute for a high-resolution original.
- The existing image containers, dimensions and CSS remain unchanged; the new local images use those same containers.

## 6. Commercial-use and attribution notes

The download manifest uses Pexels and Wikimedia Commons. Pexels says its photos may be used commercially under the Pexels License, subject to limits (including restrictions about implying endorsements and standalone resale). Wikimedia files each carry their own license; many require author credit and a link to the license, and ShareAlike terms can apply to adapted images. The downloader writes a per-photo credits file after downloads complete:

`public/images/destinations/hd/IMAGE_CREDITS.md`

Keep that credits file and review each original source page before launch. Image licenses do not necessarily clear separate trademark, privacy, personality or property rights in depicted content.

- [Pexels License](https://www.pexels.com/license/)
- [Pexels commercial-use guidance](https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project)
- [Wikimedia Commons reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/en)

## 7. Files involved

- `src/data/destinations.ts` — maps destination cards to local HD files and their old-image fallback.
- `scripts/download-hd-destination-images.mjs` — downloads the selected real photos and generates attribution records.
- `public/images/destinations/hd/` — destination images you can replace yourself.
- `public/images/destinations/` — old local fallback images, retained so cards do not go blank if a source is unavailable.
- `package.json` — invokes the image sync before local development and production builds.

No hero, fleet photo, logo, website text, layout, CSS, colors, typography or section arrangement was changed in this image-only update.
