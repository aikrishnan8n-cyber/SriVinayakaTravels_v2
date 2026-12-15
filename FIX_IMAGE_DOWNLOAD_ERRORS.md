# Fix for destination image download errors

## Why the previous run stopped downloading some photos

- `HTTP 429` from Wikimedia Commons means the server rate-limited the image-sync script because it made several requests at the same time.
- `HTTP 403` for the old Coorg Pexels page means that photo endpoint refused the request. Coorg has now been switched to a real Wikimedia Commons photograph (`Coorg view.jpg`) with CC BY 4.0 attribution metadata.
- These are image-source download errors. They do not mean the React website build itself is broken. The website continues showing the local fallback photos for any destination image that has not downloaded yet.

## What is fixed in this update

- Downloads now run one destination at a time instead of four concurrent workers.
- Requests to the same host are spaced apart.
- Temporary HTTP 429 and 5xx responses are retried, respecting `Retry-After` when the server provides it and otherwise using increasing wait times.
- The Coorg Pexels source that returned HTTP 403 has been replaced with a real Commons photo.
- Images already present are skipped. The script will not overwrite the 17 images that downloaded successfully in the earlier run, nor any of your own replacement files.
- No React components, site text, prices, layout, CSS, navigation, booking actions, logo or other website appearance has been changed.

## Apply this update to the project you already extracted

1. Download and extract the updated ZIP.
2. Open the extracted updated project folder.
3. Copy this file from the updated project:
   `scripts/download-hd-destination-images.mjs`
4. Paste it into the same path in your current project, replacing the old script:
   `scripts/download-hd-destination-images.mjs`
5. Also copy the updated root `IMAGE_CREDITS.md` and `public/IMAGE_CREDITS.md` into the matching locations, choosing **Replace** when Windows asks.
6. Open the current project folder in VS Code and open Terminal > New Terminal.
7. Run:

   ```cmd
   npm.cmd run images:download
   ```

The script skips the 17 files that already exist and retries the 19 files that failed previously. It may take longer because requests are deliberately spaced to avoid rate limits.

## If some Wikimedia images still return HTTP 429

1. Do not run `images:refresh` and do not delete the images that already downloaded.
2. Wait 10–15 minutes, then run `npm.cmd run images:download` again.
3. Each successful image is kept, so the next run only attempts files that are still missing.

## After the image download

Check the folder:

`public/images/destinations/hd/`

Open a few files to confirm they are the expected destinations. Review the generated credits file at:

`public/images/destinations/hd/IMAGE_CREDITS.md`

Then run:

```cmd
npm.cmd run build
```

If the build succeeds, commit and push the updated project to GitHub so Netlify can deploy it.

## Commercial-use reminder

Keep the generated image credits file with the project and follow each image's individual license. The Coorg Commons image is a CC0 / public-domain-dedicated photograph. The generated credits file records the source details.
