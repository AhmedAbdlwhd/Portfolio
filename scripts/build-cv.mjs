// Builds the CV PDF from cv/cv.html with a headless Edge or Chrome, then copies it to public/cv.pdf.
// Run: npm run cv
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const source = path.join(root, "cv", "cv.html");
const output = path.join(root, "cv", "Ahmed-Abdelwahed-CV.pdf");
const site = path.join(root, "public", "cv.pdf");

const browsers = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const browser = browsers.find((b) => existsSync(b));
if (!browser) throw new Error("No Edge or Chrome found to print the CV.");

execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${output}`,
  pathToFileURL(source).href,
]);
copyFileSync(output, site);
console.log(`CV written to ${path.relative(root, output)} and ${path.relative(root, site)}`);
