# Sri Vinayaka Travels — Image sources and reuse notes

## Destination photographs in this update

The **Popular Routes from Tirupati** section (20 cards) and **Explore Incredible India** gallery (30 cards) now use **36 unique locally stored destination photographs**. Cards for the same place reuse the same local image file, so duplicate photos are not downloaded unnecessarily.

The selected source set combines:

- Exact landmark and place photographs from Wikimedia Commons (including Tirumala, Srikalahasti, Kanipakam, Srinivasa Mangapuram, Govindaraja Swamy Temple, Chandragiri Fort, Vellore Golden Temple, Kanchipuram, Mysore Palace, Rameswaram, Madurai, Pondicherry, Chennai Marina, Bengaluru Vidhana Soudha, Hampi, Kashi Vishwanath, Hawa Mahal, Darjeeling, Shimla, Araku Valley, Kerala backwaters, Mahabalipuram, Ajanta, Golden Temple Amritsar, Jagannath Temple, Radhanagar Beach and Konark Sun Temple).
- Location-specific Pexels photographs for Ooty, Kodaikanal, Munnar, Goa, Shillong, Manali and Rishikesh. Coorg uses the Wikimedia Commons photograph “Coffee Plantation in Coorg..jpg” (Rudolph A. Furtado, CC0 / public domain dedication).

The downloader saves available high-resolution Commons thumbnails or Pexels CDN renditions as local JPEG files in `public/images/destinations/hd/`. These are real photographs, not AI-generated imagery or enlarged screenshots. The downloader does not apply artificial sharpening or fabricate missing detail; its quality improvement comes from sourcing the original higher-resolution photographs rather than using the previous small screenshot crops.

## When source images are downloaded

The ZIP includes the source manifest and downloader. On the first `npm.cmd run dev` or `npm.cmd run build`, the `predev` / `prebuild` script attempts to download the image files. You can also run `npm.cmd run images:download` manually. The generated `public/images/destinations/hd/IMAGE_CREDITS.md` records each file's source page, author and license metadata returned by the source at download time.

**The image binaries are not pre-populated in this ZIP.** This preparation environment could not retrieve the external image bytes. They are downloaded on the user's machine or during the Netlify build, where network access is available. Until that first download succeeds, the previous local fallback images remain in use. Do not consider the new HD set complete until the download log reports the expected files downloaded or already kept.

## Licensing

Pexels states that its photos are available for personal and commercial use under the Pexels License, subject to its restrictions. Wikimedia Commons photos have individual license conditions; the downloader reads the author, license name and license URL for each selected Commons file at download time. Review the generated credits file and each file's source page before commercial launch. Commons notes that some files require author credit, license links, or ShareAlike compliance. A photo license does not automatically grant rights to any third-party logo, brand, recognizable person or other depicted content.

- [Pexels License](https://www.pexels.com/license/)
- [Pexels commercial-use guidance](https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project)
- [Wikimedia Commons reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/en)

## Other image assets remain unchanged

- Business logo: `public/images/sri-vinayaka-travels-logo.webp` (the uploaded owner-supplied logo).
- Hero: `public/images/hero-scene.webp` (the approved Tirupati-inspired hero photograph).
- Fleet images: `public/images/vehicle-innova-crysta.webp`, `vehicle-innova.webp`, `vehicle-etios.webp`, `vehicle-dzire.webp`.
- All existing page styling, section composition, layout, text, data, buttons and behavior are retained.


## Download reliability update

The image downloader now sends requests sequentially, spaces requests to the same host, respects HTTP `Retry-After`, and retries temporary HTTP 429/5xx responses using exponential backoff. This avoids the burst of parallel Wikimedia Commons requests that caused rate limiting in some networks. The script still skips any image file that already exists, so successful images and your own replacements remain untouched.
