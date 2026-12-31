# Shop Expiry Monitor

## Open locally
Keep index.html, style.css and app.js in the same folder. Open index.html in a modern browser. No server, installation or internet is required. JavaScript must be enabled.

## Add, edit or remove shops
Open app.js in a text editor and find SHOPS near the top.
- Add a line such as `{ name: "NEW SHOP", mark: "NEW", created: "2026-12-30", color: "#176a88" },` inside the array.
- Edit name, mark, created or color on an existing line.
- Remove the entire line to delete a shop.
- Use YYYY-MM-DD for dates and keep commas between entries. Save and refresh the browser.

## How dates work
Expiry is creation plus 90 calendar days. Remaining days are calculated using the current date in Asia/Manila. Expiry day has zero days remaining and is marked Expired. Active means 31 or more days remaining, Upcoming Expiry 15–30, Expiring Soon 1–14, and Expired 0 or fewer. Summary counts include valid shops. Future or invalid creation dates show a warning.

## Change the appearance
Edit style.css for colors, spacing and layout. The colored banners use editable text wordmarks inspired by motorsport styling. The logo field in each shop points to a local PNG in the logos folder. Add a PNG there and set logo: "logos/your-file.png" for new shops. The included logos are cropped from the supplied reference image. Place replacement PNG files in the logos folder and update each shop's logo path in app.js.
