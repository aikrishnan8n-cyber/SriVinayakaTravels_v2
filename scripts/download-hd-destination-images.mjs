import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const outputDir = path.join(projectRoot, "public", "images", "destinations", "hd");
const force = process.argv.includes("--force");
const USER_AGENT = "SriVinayakaTravelsDestinationImageSync/1.1 (local destination image downloader)";

// Wikimedia Commons applies request limits. The previous downloader made four
// source requests in parallel, which could trigger HTTP 429 responses. This
// paced fetch helper respects Retry-After and uses exponential backoff.
const HOST_MIN_INTERVAL_MS = 1800;
const lastRequestByHost = new Map();

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function retryDelayMs(response, attempt) {
  const retryAfter = response.headers.get("retry-after");
  if (retryAfter) {
    const seconds = Number(retryAfter);
    if (Number.isFinite(seconds) && seconds >= 0) return Math.min(seconds * 1000, 120000);
    const retryDate = Date.parse(retryAfter);
    if (Number.isFinite(retryDate)) return Math.min(Math.max(0, retryDate - Date.now()), 120000);
  }
  return Math.min(10000 * (2 ** attempt), 60000);
}

async function pacedFetch(input, options = {}) {
  const url = input instanceof URL ? input : new URL(String(input));
  const host = url.hostname;
  const retryableStatuses = new Set([429, 500, 502, 503, 504]);

  for (let attempt = 0; attempt <= 5; attempt += 1) {
    const lastRequestAt = lastRequestByHost.get(host) || 0;
    const waitForHost = HOST_MIN_INTERVAL_MS - (Date.now() - lastRequestAt);
    if (waitForHost > 0) await sleep(waitForHost);
    lastRequestByHost.set(host, Date.now());

    const response = await fetch(url, options);
    if (!retryableStatuses.has(response.status) || attempt === 5) return response;

    const delay = retryDelayMs(response, attempt);
    console.warn(`HTTP ${response.status} from ${host}; retrying in ${Math.ceil(delay / 1000)}s (attempt ${attempt + 1}/5)...`);
    try { await response.body?.cancel(); } catch { /* best effort */ }
    await sleep(delay);
  }

  throw new Error(`Request retries exhausted for ${url.href}`);
}

// These are real-photo source records. Pexels images are retrieved from the
// Pexels CDN; Wikimedia images are retrieved through the Commons API so the
// precise image file, author and license can be recorded at download time.
const SOURCES = [
  // Tirupati region: exact landmark photographs from Wikimedia Commons.
  { file: "tirumala.jpg", provider: "commons", title: "A View of Tirumala Venkateswara Temple.JPG", page: "https://commons.wikimedia.org/wiki/File:A_View_of_Tirumala_Venkateswara_Temple.JPG" },
  { file: "srikalahasti.jpg", provider: "commons", title: "Srikalahasti temple and Ghat.jpg", page: "https://commons.wikimedia.org/wiki/File:Srikalahasti_temple_and_Ghat.jpg" },
  { file: "kanipakam.jpg", provider: "commons", title: "Kanipakam Temple.jpg", page: "https://commons.wikimedia.org/wiki/File:Kanipakam_Temple.jpg" },
  { file: "tiruchanur.jpg", provider: "commons", title: "Tiruchanuru City Holy Place.jpg", page: "https://commons.wikimedia.org/wiki/File:Tiruchanuru_City_Holy_Place.jpg" },
  { file: "srinivasa-mangapuram.jpg", provider: "commons", title: "Srinivasamangapuram Temple Tirupati.jpg", page: "https://commons.wikimedia.org/wiki/File:Srinivasamangapuram_Temple_Tirupati.jpg" },
  { file: "govindaraja.jpg", provider: "commons", title: "Govindaraja Swamy Temple - Tirupati (4).jpg", page: "https://commons.wikimedia.org/wiki/File:Govindaraja_Swamy_Temple_-_Tirupati_(4).jpg" },
  { file: "chandragiri.jpg", provider: "commons", title: "Chandragiri Fort, Chandragiri, Tirupati, Andhra Pradesh, India (2017).jpg", page: "https://commons.wikimedia.org/wiki/File:Chandragiri_Fort,_Chandragiri,_Tirupati,_Andhra_Pradesh,_India_(2017).jpg" },
  { file: "vellore-golden-temple.jpg", provider: "commons", title: "Golden Temple, Vellore, India.jpg", page: "https://commons.wikimedia.org/wiki/File:Golden_Temple,_Vellore,_India.jpg" },
  { file: "kanchipuram.jpg", provider: "commons", title: "Ekambareswarar Temple Kanchipuram.jpeg", page: "https://commons.wikimedia.org/wiki/File:Ekambareswarar_Temple_Kanchipuram.jpeg" },
  { file: "mysore.jpg", provider: "commons", title: "Mysore Palace lighting.jpg", page: "https://commons.wikimedia.org/wiki/File:Mysore_Palace_lighting.jpg" },
  { file: "rameswaram.jpg", provider: "commons", title: "Rameswaram temple.jpg", page: "https://commons.wikimedia.org/wiki/File:Rameswaram_temple.jpg" },
  { file: "madurai.jpg", provider: "commons", title: "Meenakshi Amman Temple, Madurai.JPG", page: "https://commons.wikimedia.org/wiki/File:Meenakshi_Amman_Temple,_Madurai.JPG" },
  { file: "pondicherry.jpg", provider: "commons", title: "Beach Promenade in Pondicherry.jpg", page: "https://commons.wikimedia.org/wiki/File:Beach_Promenade_in_Pondicherry.jpg" },
  { file: "chennai.jpg", provider: "commons", title: "Chennai Marina beach.jpg", page: "https://commons.wikimedia.org/wiki/File:Chennai_Marina_beach.jpg" },
  { file: "bangalore.jpg", provider: "commons", title: "Vidhana Soudha, Bengaluru.jpg", page: "https://commons.wikimedia.org/wiki/File:Vidhana_Soudha,_Bengaluru.jpg" },
  { file: "hampi.jpg", provider: "commons", title: "Hampi stone chariot.jpg", page: "https://commons.wikimedia.org/wiki/File:Hampi_stone_chariot.jpg" },

  // Location-specific Pexels photographs with the named location in the photo metadata.
  { file: "ooty.jpg", provider: "pexels", id: "37466016", author: "Prasang Yadav", page: "https://www.pexels.com/photo/37466016/" },
  { file: "kodaikanal.jpg", provider: "pexels", id: "35761660", author: "#D67 HUNTER", page: "https://www.pexels.com/photo/35761660/" },
  { file: "munnar.jpg", provider: "pexels", id: "29023410", author: "Jebakumar Samuel", page: "https://www.pexels.com/photo/29023410/" },
  { file: "coorg.jpg", provider: "commons", title: "Coffee Plantation in Coorg..jpg", page: "https://commons.wikimedia.org/wiki/File:Coffee_Plantation_in_Coorg..jpg" },
  { file: "goa.jpg", provider: "pexels", id: "23630487", author: "Kiran Patel", page: "https://www.pexels.com/photo/23630487/" },
  { file: "shillong.jpg", provider: "pexels", id: "30123385", author: "pragati", page: "https://www.pexels.com/photo/30123385/" },
  { file: "manali.jpg", provider: "pexels", id: "37466126", author: "Prasang Yadav", page: "https://www.pexels.com/photo/37466126/" },
  { file: "rishikesh.jpg", provider: "pexels", id: "37613726", author: "Nikunj Khorava", page: "https://www.pexels.com/photo/37613726/" },

  // Additional named landmarks and landscape locations from Wikimedia Commons.
  { file: "kashi-vishwanath.jpg", provider: "commons", title: "Kashi Vishwanath Temple in Varanasi.jpg", page: "https://commons.wikimedia.org/wiki/File:Kashi_Vishwanath_Temple_in_Varanasi.jpg" },
  { file: "jaipur.jpg", provider: "commons", title: "Hawa Mahal - Jaipur, India.jpg", page: "https://commons.wikimedia.org/wiki/File:Hawa_Mahal_-_Jaipur,_India.jpg" },
  { file: "darjeeling.jpg", provider: "commons", title: "The tea garden of Darjeeling.jpg", page: "https://commons.wikimedia.org/wiki/File:The_tea_garden_of_Darjeeling.jpg" },
  { file: "shimla.jpg", provider: "commons", title: "The Ridge- Shimla.jpg", page: "https://commons.wikimedia.org/wiki/File:The_Ridge-_Shimla.jpg" },
  { file: "araku.jpg", provider: "commons", title: "Araku Valley.jpg", page: "https://commons.wikimedia.org/wiki/File:Araku_Valley.jpg" },
  { file: "kerala-backwaters.jpg", provider: "commons", title: "Kerala back waters.jpg", page: "https://commons.wikimedia.org/wiki/File:Kerala_back_waters.jpg" },
  { file: "mahabalipuram.jpg", provider: "commons", title: "Mahabalipuram Shore Temple.jpg", page: "https://commons.wikimedia.org/wiki/File:Mahabalipuram_Shore_Temple.jpg" },
  { file: "ajanta.jpg", provider: "commons", title: "Ajanta Caves -Aurangabad- Maharashtra.jpg", page: "https://commons.wikimedia.org/wiki/File:Ajanta_Caves_-Aurangabad-_Maharashtra.jpg" },
  { file: "golden-temple.jpg", provider: "commons", title: "The Golden Temple in Amritsar.jpg", page: "https://commons.wikimedia.org/wiki/File:The_Golden_Temple_in_Amritsar.jpg" },
  { file: "jagannath.jpg", provider: "commons", title: "Jagannath temple Puri.jpg", page: "https://commons.wikimedia.org/wiki/File:Jagannath_temple_Puri.jpg" },
  { file: "andaman.jpg", provider: "commons", title: "Radhanagar Beach.jpg", page: "https://commons.wikimedia.org/wiki/File:Radhanagar_Beach.jpg" },
  { file: "konark.jpg", provider: "commons", title: "Konark Sun Temple, Orissa, India.JPG", page: "https://commons.wikimedia.org/wiki/File:Konark_Sun_Temple,_Orissa,_India.JPG" },
];

function stripHtml(value = "") {
  return String(value).replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
}

async function fetchWikimediaRecord(fileTitle) {
  const api = new URL("https://commons.wikimedia.org/w/api.php");
  api.searchParams.set("action", "query");
  api.searchParams.set("format", "json");
  api.searchParams.set("formatversion", "2");
  api.searchParams.set("titles", `File:${fileTitle}`);
  api.searchParams.set("prop", "imageinfo");
  api.searchParams.set("iiprop", "url|extmetadata");
  api.searchParams.set("iiurlwidth", "1800");

  const response = await pacedFetch(api, {
    headers: { "User-Agent": USER_AGENT },
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`Wikimedia API returned HTTP ${response.status}`);
  const payload = await response.json();
  const page = payload?.query?.pages?.[0];
  const info = page?.imageinfo?.[0];
  if (!info?.thumburl && !info?.url) throw new Error(`Wikimedia file not found: ${fileTitle}`);

  const meta = info.extmetadata ?? {};
  return {
    downloadUrl: info.thumburl || info.url,
    author: stripHtml(meta.Artist?.value || meta.Credit?.value || "Author not listed in API metadata"),
    license: stripHtml(meta.LicenseShortName?.value || "See the file page for license"),
    licenseUrl: meta.LicenseUrl?.value || "",
    pageUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileTitle.replace(/ /g, "_"))}`,
  };
}

async function fetchPexelsRecord(id) {
  // Pexels' public photo CDN uses this photo-id filename pattern. Try its
  // standard JPEG endpoint first, then fall back to the source page's og:image.
  const pageUrl = `https://www.pexels.com/photo/${id}/`;
  const cdnCandidates = [
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1800`,
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpg?auto=compress&cs=tinysrgb&w=1800`,
  ];

  for (const cdnUrl of cdnCandidates) {
    try {
      const response = await pacedFetch(cdnUrl, {
        headers: { "User-Agent": USER_AGENT, Referer: "https://www.pexels.com/" },
        signal: AbortSignal.timeout(30_000),
      });
      if (response.ok && (response.headers.get("content-type") || "").startsWith("image/")) {
        return {
          downloadUrl: cdnUrl,
          author: "See Pexels photo page",
          license: "Pexels License (review the photo page and license before commercial use)",
          licenseUrl: "https://www.pexels.com/license/",
          pageUrl,
          firstResponse: response,
        };
      }
    } catch { /* try the source-page fallback below */ }
  }

  const pageResponse = await pacedFetch(pageUrl, {
    headers: { "User-Agent": USER_AGENT },
    signal: AbortSignal.timeout(30_000),
  });
  if (!pageResponse.ok) throw new Error(`Pexels photo page returned HTTP ${pageResponse.status} for photo ${id}`);
  const html = await pageResponse.text();
  const match = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
  if (!match?.[1]) throw new Error(`Could not locate Pexels image metadata for photo ${id}`);
  return {
    downloadUrl: match[1].replace(/&amp;/g, "&"),
    author: "See Pexels photo page",
    license: "Pexels License (review the photo page and license before commercial use)",
    licenseUrl: "https://www.pexels.com/license/",
    pageUrl,
  };
}

async function downloadSource(source) {
  const targetPath = path.join(outputDir, source.file);
  if (!force) {
    try {
      const stat = await fs.stat(targetPath);
      if (stat.size > 0) return { status: "kept-existing", source, targetPath };
    } catch { /* file not downloaded yet */ }
  }

  const record = source.provider === "commons"
    ? await fetchWikimediaRecord(source.title)
    : await fetchPexelsRecord(source.id);

  const response = record.firstResponse ?? await pacedFetch(record.downloadUrl, {
    headers: { "User-Agent": USER_AGENT },
    signal: AbortSignal.timeout(45_000),
  });
  if (!response.ok) throw new Error(`Image request returned HTTP ${response.status}`);
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.startsWith("image/")) throw new Error(`Expected an image; received ${contentType || "unknown content type"}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < 12_000) throw new Error(`Downloaded file was unexpectedly small (${bytes.length} bytes)`);

  await fs.writeFile(targetPath, bytes);
  return {
    status: "downloaded",
    source,
    targetPath,
    bytes: bytes.length,
    author: source.author || record.author || "See source page",
    license: record.license,
    licenseUrl: record.licenseUrl,
    pageUrl: record.pageUrl || source.page,
  };
}

await fs.mkdir(outputDir, { recursive: true });
console.log(`\nSri Vinayaka Travels: preparing ${SOURCES.length} HD destination photographs...`);
console.log("Images are stored locally. Existing files are kept so your own replacements are never overwritten.");
console.log(`Target folder: ${path.relative(projectRoot, outputDir)}\n`);

async function mapWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let nextIndex = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const index = nextIndex;
      nextIndex += 1;
      if (index >= items.length) return;
      results[index] = await worker(items[index]);
    }
  });
  await Promise.all(workers);
  return results;
}

const results = await mapWithConcurrency(SOURCES, 1, async (source) => {
  try {
    const result = await downloadSource(source);
    console.log(`${result.status === "downloaded" ? "Downloaded" : "Kept"}: ${source.file}`);
    return result;
  } catch (error) {
    const result = { status: "failed", source, error: error instanceof Error ? error.message : String(error) };
    console.warn(`Could not download ${source.file}: ${result.error}`);
    return result;
  }
});

const lines = [
  "# HD destination image credits",
  "",
  "These photographs are stored locally in this folder after the image sync script runs.",
  "Pexels images follow the Pexels License. Wikimedia Commons images are licensed individually; the author and license shown below are pulled from each file's current Commons metadata during download.",
  "",
  "| Local file | Source | Author / credit | License |",
  "|---|---|---|---|",
];
for (const result of results) {
  if (result.status === "failed") {
    lines.push(`| ${result.source.file} | [Source page](${result.source.page}) | Not downloaded | Check source page |`);
  } else if (result.source.provider === "pexels") {
    lines.push(`| ${result.source.file} | [Pexels photo](${result.source.page}) | ${result.source.author} | [Pexels License](${result.licenseUrl || "https://www.pexels.com/license/"}) |`);
  } else {
    lines.push(`| ${result.source.file} | [Wikimedia file](${result.pageUrl || result.source.page}) | ${result.author || "See file page"} | [${result.license || "See file page"}](${result.licenseUrl || result.pageUrl || result.source.page}) |`);
  }
}
lines.push("", "## Notes", "", "- The script does not replace a file that already exists. This preserves your own replacement photographs.", "- To refresh a downloaded image from its source, remove that one local file and run `npm run images:download -- --force` (the force option refreshes every source image).", "- Always re-check the individual source page and license before commercial use. A photo license does not grant rights to trademarks, logos, recognizable people, or other depicted third-party content.", "");
await fs.writeFile(path.join(outputDir, "IMAGE_CREDITS.md"), lines.join("\n"), "utf8");

const downloaded = results.filter((item) => item.status === "downloaded").length;
const kept = results.filter((item) => item.status === "kept-existing").length;
const failed = results.filter((item) => item.status === "failed").length;
console.log(`\nImage sync summary: ${downloaded} downloaded, ${kept} kept, ${failed} unavailable.`);
if (failed > 0) {
  console.warn("Some photos could not be downloaded. The website keeps its original local fallback photos for those cards.");
}
