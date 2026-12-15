# Sri Vinayaka Travels — Image sources and reuse notes

## Destination photos added in this update

The route and gallery cards use local HD photographs in `public/images/destinations/hd/`. The project includes `scripts/download-hd-destination-images.mjs`, which downloads the selected real photographs from Pexels and Wikimedia Commons before local development and production builds. It also writes a detailed, per-file `IMAGE_CREDITS.md` into the HD image folder, including the individual source page, author and available license metadata returned by each provider.

- Pexels images are used under the [Pexels License](https://www.pexels.com/license/). See [Pexels commercial-use guidance](https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project).
- Wikimedia Commons images have individual licenses. The download script retrieves the file-specific author, license name and license URL from each file's metadata. Follow the requirements of the individual license and retain the generated credits file.
- A photo license does not automatically grant rights to separately protected trademarks, logos, recognizable people, buildings or other depicted content. Do not imply endorsement by a vehicle manufacturer or destination.

The selected destination photo source pages are listed in `scripts/download-hd-destination-images.mjs`. The corresponding local file mapping is documented in `IMAGE_REPLACEMENT_GUIDE.md`.

## Business logo

- File: `public/images/sri-vinayaka-travels-logo.webp`
- Source: exact image uploaded by the business owner.
- Handling: retained as the owner's local logo asset; do not alter its aspect ratio or crop it.

## Hero image

- File: `public/images/hero-scene.webp`
- The approved Tirupati temple, green hills and vehicle composition is retained unchanged to preserve the approved hero design.

## Vehicle photos

The existing fleet image files remain local in `public/images/`:

- `vehicle-innova-crysta.webp`
- `vehicle-innova.webp`
- `vehicle-etios.webp`
- `vehicle-dzire.webp`

The previous vehicle source notes are retained in the project history and the image filenames remain editable. Verify each vehicle model and photo pairing before launch; do not describe a stock photo as a vehicle owned by the business unless it is actually the same vehicle.

## Local fallback photos

The previous local files under `public/images/destinations/` are retained as per-card fallbacks. If a destination photo is unavailable during the first image sync, the website uses the existing fallback instead of showing a blank card.

## Replacing an image

After the HD photo downloader has run once, replace a file in `public/images/destinations/hd/` with your own image using the same filename. The downloader skips existing files and will therefore preserve your replacement. The exact file map is in `IMAGE_REPLACEMENT_GUIDE.md`.


## Download reliability update

The image downloader now sends requests sequentially, spaces requests to the same host, respects HTTP `Retry-After`, and retries temporary HTTP 429/5xx responses using exponential backoff. This avoids the burst of parallel Wikimedia Commons requests that caused rate limiting in some networks. The script still skips any image file that already exists, so successful images and your own replacements remain untouched.
