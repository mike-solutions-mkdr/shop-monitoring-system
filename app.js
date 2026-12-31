"use strict";

// EDIT YOUR SHOPS HERE. Dates use YYYY-MM-DD.
// The expiry date is calculated as creation date + 90 calendar days.
const SHOPS = [
  { name: "FALLARIA MOTOR PARTS", mark: "FALLARIA", logo: "logos/fallaria.png", created: "2026-10-08", color: "#a22732" },
  { name: "AXIS MOTO TIRES", mark: "AXIS", logo: "logos/axis.png", created: "2026-12-04", color: "#80600c" },
  { name: "BUKNOY MOTO", mark: "BUKNOY", logo: "logos/buknoy.png", created: "2026-12-22", color: "#26743a" },
  { name: "BADANG MOTORPARTS", mark: "BADANG", logo: "logos/badang.png", created: "2026-12-26", color: "#145a91" },
  { name: "MACMAC MOTORPARTS", mark: "MACMAC", logo: "logos/macmac.png", created: "2026-12-28", color: "#94333b" }
];
const WINDOW_DAYS = 90;
const DAY = 86400000;
const ZONE = "Asia/Manila";
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC"
});

// Convert Manila's calendar date to a UTC day number to avoid time-of-day rounding.
function todayDay() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONE, year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const part = type => Number(parts.find(p => p.type === type).value);
  return Date.UTC(part("year"), part("month") - 1, part("day")) / DAY;
}
function parseDay(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const ms = Date.parse(value + "T00:00:00Z");
  if (!Number.isFinite(ms) || new Date(ms).toISOString().slice(0, 10) !== value) return NaN;
  return ms / DAY;
}
function formatDay(day) { return dateFormat.format(new Date(day * DAY)); }
function getStatus(days) {
  if (days <= 0) return { key: "expired", label: "Expired" };
  if (days <= 14) return { key: "soon", label: "Expiring Soon" };
  if (days <= 30) return { key: "upcoming", label: "Upcoming Expiry" };
  return { key: "active", label: "Active" };
}
function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}
function shopCard(shop, start, end, days, status, index) {
  const card = element("article", "shop-card " + status.key);
  card.style.animationDelay = Math.min(index * 70, 420) + "ms";
  const banner = element("div", "card-banner");
  banner.style.setProperty("--shop-color", shop.color || "#344256");
  // Local logo images are cropped from the supplied reference.
  if (shop.logo) {
    const logo = element("img", "shop-logo");
    logo.src = shop.logo;
    logo.alt = "";
    banner.append(logo);
  }
  const mark = element("div", "wordmark", shop.mark || shop.name);
  mark.append(element("small", "", "MOTO • STORE"));
  mark.setAttribute("aria-hidden", "true");
  banner.append(mark);
  const body = element("div", "card-body");
  const title = element("div", "card-title");
  title.append(element("h3", "", shop.name), element("span", "badge", status.label));
  const dates = element("dl", "dates");
  for (const [label, value] of [["Creation date", formatDay(start)], ["Expiry date", formatDay(end)]]) {
    const row = element("div");
    row.append(element("dt", "", label), element("dd", "", value));
    dates.append(row);
  }
  const count = element("div", "count");
  count.append(element("strong", "", Math.max(0, days) + " days"), element("span", "", days <= 0 ? "Window ended" : "Remaining"));
  const progress = element("div", "progress");
  const percent = Math.max(0, Math.min(100, days / WINDOW_DAYS * 100));
  progress.setAttribute("role", "progressbar");
  progress.setAttribute("aria-label", "Time remaining");
  progress.setAttribute("aria-valuemin", "0");
  progress.setAttribute("aria-valuemax", "100");
  progress.setAttribute("aria-valuenow", String(Math.round(percent)));
  const fill = element("div", "fill");
  fill.style.setProperty("--progress", percent + "%");
  progress.append(fill);
  body.append(title, dates, count, progress);
  card.append(banner, body);
  return card;
}
let lastDay;
function render() {
  const today = todayDay();
  if (today === lastDay) return;
  lastDay = today;
  document.getElementById("today").textContent = formatDay(today);
  const counts = { active: 0, upcoming: 0, soon: 0, expired: 0 };
  const grid = document.getElementById("shops");
  grid.replaceChildren();
  let valid = 0;
  SHOPS.forEach((shop, index) => {
    const start = parseDay(shop.created);
    if (!Number.isFinite(start) || start > today) {
      grid.append(element("p", "notice", shop.name + ": check creation date (invalid or in the future)."));
      return;
    }
    const end = start + WINDOW_DAYS;
    const days = end - today;
    const status = getStatus(days);
    counts[status.key]++;
    valid++;
    grid.append(shopCard(shop, start, end, days, status, index));
  });
  document.getElementById("total").textContent = valid;
  for (const key of Object.keys(counts)) document.getElementById(key).textContent = counts[key];
}
render();
// Recheck for Manila midnight and after returning to a suspended tab.
setInterval(render, 60000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
