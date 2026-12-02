/**
 * Lighthouse guard.
 *
 * The site scores 100 across the board today. The point of this script is that
 * it keeps doing so as posts get added — a single unsized image, a stray
 * third-party script or an oversized stylesheet is enough to drop it, and none
 * of those are visible in a diff.
 *
 *   npm run audit              # build, serve locally, audit, tear down
 *   npm run audit -- --live    # audit https://aenism.com instead
 *   npm run audit -- --view    # also write HTML reports to lighthouse/
 *
 * Images are transformed at Cloudflare's edge now, so a local run fetches them
 * over the real network while serving everything else from localhost. That
 * hybrid is worth about a point on image-led posts — see ALLOWANCE. `--live`
 * measures the actual thing and has no such allowance.
 *
 * Runs Lighthouse's default mobile preset (4x CPU throttle, slow 4G) — the
 * harsher of the two, and the one that matches how most people arrive.
 */
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";

import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const PREFERRED_PORT = 4399;

const TARGET = {
  performance: 100,
  accessibility: 100,
  "best-practices": 100,
  seo: 100,
};

/**
 * One per template, not one per page — pages of a kind share their fate.
 *
 * Every route holds 100 on all four categories. It did not start that way:
 * image-led posts sat at 99 until the build target stopped shipping syntax
 * downgrades for browsers the stylesheet could never run in, and the field
 * pages failed accessibility about one run in four until the pagination pills
 * were lifted above the cards that kept burying them. Both were found by this
 * script, so leave the bar where it is.
 */
const ROUTES = [
  ["homepage", "/"],
  ["paginated", "/page/2/"],
  ["post", "/good-taste/"],
  ["post w/ images", "/miura-fold-map-of-san-francisco/"],
  ["contact", "/contact/"],
];

/** Local-only slack, for routes whose images come from the edge. */
const ALLOWANCE = { "post w/ images": { performance: 99 } };

const LIVE_ORIGIN = "https://aenism.com";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Astro quietly takes the next free port when the preferred one is busy, so
 * trust the URL it prints rather than the one we asked for — otherwise the
 * audit sits waiting on a port nothing is listening on.
 */
function serverUrl(proc, timeoutMs = 30000) {
  return new Promise((resolve, reject) => {
    let log = "";
    const timer = setTimeout(
      () => reject(new Error("preview never announced a URL:\n" + log)),
      timeoutMs,
    );
    const onData = (chunk) => {
      log += chunk;
      const found = log.match(/http:\/\/localhost:(\d+)\//);
      if (found) {
        clearTimeout(timer);
        resolve(`http://localhost:${found[1]}`);
      }
    };
    proc.stdout.on("data", onData);
    proc.stderr.on("data", onData);
    proc.on("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`preview exited with ${code}:\n` + log));
    });
  });
}

function build() {
  return new Promise((resolve, reject) => {
    const proc = spawn("npx", ["astro", "build"], { stdio: "ignore" });
    proc.on("exit", (code) => (code === 0 ? resolve() : reject(new Error("build failed"))));
  });
}

async function main() {
  const writeReports = process.argv.includes("--view");
  const live = process.argv.includes("--live");

  if (live) {
    console.log(`  auditing ${LIVE_ORIGIN} (live)`);
  } else {
    console.log("  building…");
    await build();
  }

  // --ignore-lock keeps the server in the foreground. Astro 7 backgrounds
  // `astro preview` on its own when it detects an AI agent in the shell, and
  // a backgrounded server exits at once — which reads here as a crash.
  const server = live
    ? null
    : spawn("npx", ["astro", "preview", "--port", String(PREFERRED_PORT), "--ignore-lock"], {
        stdio: ["ignore", "pipe", "pipe"],
      });
  const chrome = await chromeLauncher.launch({
    chromeFlags: ["--headless", "--disable-gpu", "--no-first-run"],
  });

  let closed = false;
  const cleanup = () => {
    if (closed) return;
    closed = true;
    server?.kill("SIGKILL");
    chrome.kill();
  };
  process.on("exit", cleanup);
  process.on("SIGINT", () => { cleanup(); process.exit(130); });

  try {
    const base = live ? LIVE_ORIGIN : await serverUrl(server);
    await wait(300);

    const rows = [];
    for (const [name, path] of ROUTES) {
      process.stdout.write(`  auditing ${path} …\r`);
      const result = await lighthouse(base + path, {
        port: chrome.port,
        output: writeReports ? "html" : "json",
        logLevel: "error",
      });
      const { categories, audits } = result.lhr;
      rows.push({
        name,
        target: { ...TARGET, ...(live ? {} : ALLOWANCE[name] ?? {}) },
        scores: Object.fromEntries(
          Object.entries(categories).map(([k, c]) => [
            k, c.score == null ? null : Math.round(c.score * 100),
          ]),
        ),
        lcp: audits["largest-contentful-paint"]?.displayValue ?? "—",
        tbt: audits["total-blocking-time"]?.displayValue ?? "—",
        cls: audits["cumulative-layout-shift"]?.displayValue ?? "—",
      });

      if (writeReports) {
        await mkdir("lighthouse", { recursive: true });
        await writeFile(`lighthouse/${name.replace(/\W+/g, "-")}.html`, result.report);
      }
    }

    const cols = Object.keys(TARGET);
    const width = Math.max(...rows.map((r) => r.name.length), 5);
    const head = cols.map((c) => (c === "best-practices" ? "bp" : c.slice(0, 4)).padStart(6)).join("");

    console.log(`\n  ${"route".padEnd(width)}${head}${"LCP".padStart(9)}${"TBT".padStart(8)}${"CLS".padStart(7)}`);
    let failed = 0;
    for (const r of rows) {
      const cells = cols.map((c) => String(r.scores[c] ?? "—").padStart(6)).join("");
      const below = cols.filter((c) => (r.scores[c] ?? 0) < r.target[c]);
      if (below.length) failed++;
      console.log(
        `  ${r.name.padEnd(width)}${cells}${r.lcp.padStart(9)}${r.tbt.padStart(8)}${r.cls.padStart(7)}` +
        (below.length
          ? `   ← below target: ${below.map((c) => `${c} <${r.target[c]}`).join(", ")}`
          : ""),
      );
    }

    console.log(
      failed
        ? `\n  ${failed}/${rows.length} routes below target.`
        : `\n  ${rows.length}/${rows.length} routes at target.`,
    );
    if (writeReports) console.log("  reports written to lighthouse/");
    cleanup();
    // chrome-launcher installs its own exit hooks, which have been observed to
    // clear process.exitCode. Be explicit so a failing audit actually fails.
    process.exit(failed ? 1 : 0);
  } finally {
    cleanup();
  }
}

await main();
