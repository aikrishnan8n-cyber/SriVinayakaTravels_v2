# Sri Vinayaka Travels — Complete Website Project

This ZIP is based on the latest local-image-editable project. **The only customer-facing content update in this package is the destination photography used by Popular Routes from Tirupati and Explore Incredible India.** The website layout, section order, text, CSS, colors, typography, spacing, vehicle tariffs, business/contact details, WhatsApp behavior, navigation and booking behavior have not been redesigned.

## 1. Start the project

1. Extract this ZIP into a folder such as `C:\Projects\Sri_Vinayaka_Travels`.
2. Open that extracted folder in Visual Studio Code (the folder containing `package.json`).
3. Open **Terminal → New Terminal**.
4. Install dependencies:

```cmd
npm.cmd install
```

## 2. Download the real HD destination photographs

The project includes a source manifest and downloader for **36 unique real destination photographs** used across the 20 Popular Routes cards and 30 Explore Incredible India cards. It uses selected exact-place photos from Wikimedia Commons and location-specific stock photos from Pexels.

Run this first-time sync explicitly:

```cmd
npm.cmd run images:download
```

Images are saved locally into:

`public/images/destinations/hd/`

The download script also runs automatically before `npm.cmd run dev` and `npm.cmd run build`. It requests image files at up to 1,800 pixels wide, keeps source metadata in an automatically generated `IMAGE_CREDITS.md`, and skips any image file that already exists. This means your own replacements are not overwritten.

**Important:** the HD photo binaries are downloaded when this command runs; they are not embedded in this ZIP because the packaging environment could not fetch external photo bytes. Until a successful download, the site retains the old local fallback photos. Check the command output: any `Could not download` entry needs a retry or a manual replacement before you consider that card's HD image complete.

## 3. Run and check the site

```cmd
npm.cmd run dev
```

Open the local URL printed by Vite. The website's existing image cards and styling are unchanged; only their image source files are updated to the HD destination folder.

## 4. Replace any destination photograph yourself

Open:

`public/images/destinations/hd/`

Replace the target `.jpg` with your own high-quality, properly licensed photograph, keeping the exact filename. For example:

`tirumala.jpg`

The downloader skips existing non-empty files, so it will preserve your replacement on later dev runs and builds. The complete filename map for all 20 route cards and all 30 gallery cards is in `IMAGE_REPLACEMENT_GUIDE.md`.

Do not use a collage, screenshot or unrelated destination photograph. Choose a genuine photograph that depicts the named place.

## 5. Production build and Netlify

Run:

```cmd
npm.cmd run build
```

The `prebuild` hook runs the image sync before Vite builds the `dist` folder. Netlify also runs `npm run build` for the connected GitHub repository, so its build step attempts to download the HD photographs before packaging the static site.

After local images have downloaded, you can commit `public/images/destinations/hd/*.jpg` to GitHub to keep the exact local files in your repository. Netlify will then preserve those existing local images and will not overwrite them.

## 6. Other project files and functionality

- `src/config/business.ts` — business name, proprietor, telephone, WhatsApp and location settings.
- `src/data/vehicles.ts` — vehicle names, seating, kilometre tariffs and minimum kilometres.
- `src/data/services.ts` — service names and descriptions.
- `src/data/destinations.ts` — route/gallery names and local image paths.
- `scripts/download-hd-destination-images.mjs` — destination image sync and credit generation.
- `src/vite-env.d.ts` — Vite client type declarations used by TypeScript.

The owner-provided logo, hero photograph, four vehicle photographs, website CSS and all other website sections remain as they were in the previous package. The old advanced booking form remains in `legacy/` for Version 2 and is not displayed in Version 1.

## 7. Image licensing checklist

Pexels photos are offered under the Pexels License for commercial use subject to its restrictions. Wikimedia Commons images have individual licenses and may require photographer credit, license links or ShareAlike compliance. Keep the generated `public/images/destinations/hd/IMAGE_CREDITS.md` in your project and review each source page before commercial launch. Separate rights may still apply to trademarks, brands, people or other depicted content.

- [Pexels License](https://www.pexels.com/license/)
- [Pexels commercial-use guidance](https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project)
- [Wikimedia Commons reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/en)

## 8. Build verification

Source syntax and downloader mapping checks are performed during package preparation. A complete dependency install and Vite production build have not been run in this environment. On your Windows 11 computer, run the commands above and verify `npm.cmd run build` succeeds before publishing.
