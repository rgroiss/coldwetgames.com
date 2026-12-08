import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(resolve(repositoryRoot, path), "utf8");

const html = read("index.html");
const localization = read("localization.js");
const styles = read("styles.css");
const gallery = read("gallery.js");
const lava = read("lava.mjs");
const steamProject = read("steam-project.js");
const steamSync = read("scripts/sync-steam-project.mjs");
const steamStatus = JSON.parse(read("assets/steam/ysiitu.json"));
const errors = [];

const localeStart = localization.indexOf("const locales =");
const localeEndMatch = /\r?\n\r?\n  const requestedLocale/.exec(localization);
const localeEnd = localeEndMatch?.index ?? -1;

if (localeStart === -1 || localeEnd === -1) {
  errors.push("Could not locate the locale dictionary in localization.js.");
}

let messages = {};

if (errors.length === 0) {
  const assignmentStart = localization.indexOf("=", localeStart) + 1;
  const objectLiteral = localization
    .slice(assignmentStart, localeEnd)
    .trim()
    .replace(/;$/, "");

  messages = runInNewContext(`(${objectLiteral})`).en;
}

const messageFor = (path) =>
  path.split(".").reduce((value, key) => value?.[key], messages);

const textKeys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map(
  ([, key]) => key,
);
const attributeKeys = [
  ...html.matchAll(/data-i18n-attr="([^"]+)"/g),
].flatMap(([, definitions]) =>
  definitions
    .split(",")
    .map((definition) =>
      definition.slice(definition.indexOf(":") + 1).trim(),
    ),
);
const localizationKeys = [...new Set([...textKeys, ...attributeKeys])];

localizationKeys.forEach((key) => {
  const value = messageFor(key);

  if (typeof value !== "string" || value.trim() === "") {
    errors.push(`Missing or empty localization value: ${key}`);
  }
});

const directText = html
  .replace(/<title data-i18n="meta.title">[^<]*<\/title>/, "")
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/<[^>]+>/g, " ")
  .replace(/\s+/g, " ")
  .trim();

if (directText) {
  errors.push(`Found visible HTML text outside localization: "${directText}"`);
}

const localReferences = [
  ...html.matchAll(/(?:href|src)="([^"]+)"/g),
  ...html.matchAll(/data-steam-status="([^"]+)"/g),
  ...styles.matchAll(/url\("([^"]+)"\)/g),
  ...gallery.matchAll(/import\('([^']+)'\)/g),
]
  .map(([, reference]) => reference)
  .filter(
    (reference) =>
      !reference.startsWith("#") &&
      !reference.startsWith("http://") &&
      !reference.startsWith("https://") &&
      !reference.startsWith("mailto:"),
  );

localReferences.forEach((reference) => {
  if (!existsSync(resolve(repositoryRoot, reference.split(/[?#]/)[0]))) {
    errors.push(`Missing local file referenced by index.html: ${reference}`);
  }
});

const htmlClasses = [
  ...new Set(
    [...html.matchAll(/class="([^"]+)"/g)].flatMap(([, classNames]) =>
      classNames.split(/\s+/).filter(Boolean),
    ),
  ),
];

htmlClasses.forEach((className) => {
  if (!styles.includes(`.${className}`)) {
    errors.push(`HTML class has no CSS selector: ${className}`);
  }
});

const replacementArtifacts = /(?:Â|Ã|â€|ï¿½)/;

[
  ["index.html", html],
  ["localization.js", localization],
  ["steam-project.js", steamProject],
  ["scripts/sync-steam-project.mjs", steamSync],
  ["styles.css", styles],
  ["gallery.js", gallery],
  ["lava.mjs", lava],
].forEach(([path, contents]) => {
  if (replacementArtifacts.test(contents)) {
    errors.push(`Possible text-encoding artifact in ${path}.`);
  }
});

const braceDifference =
  [...styles].filter((character) => character === "{").length -
  [...styles].filter((character) => character === "}").length;

if (braceDifference !== 0) {
  errors.push("Unbalanced braces in styles.css.");
}

if (messageFor("projects.uberDose.title") !== "UBER//DOSE") {
  errors.push("The UBER//DOSE title is not using its exact official spelling.");
}

// Structural contracts: effects must never become the only route to content.
for (const id of ["work", "about", "contact", "project-cat-mafia", "project-ysiitu"]) {
  if (!html.includes(`id="${id}"`)) errors.push(`Missing public section anchor: ${id}`);
}
for (const key of [
  "projects.catMafia.description", "projects.catMafia.state", "projects.catMafia.qualifier",
  "projects.yourSuffering.description", "projects.yourSuffering.steamState",
  "projects.heavyWake.description", "projects.heavyWake.state",
  "projects.lecture.description", "projects.lecture.capsuleTitle",
  "projects.uberDose.role", "projects.uberDose.context",
  "brand.byline", "about.intro", "footer.email",
]) {
  if (!textKeys.includes(key)) errors.push(`Required portfolio information is not displayed: ${key}`);
}
const projectTitles = [...html.matchAll(/<h3[^>]+data-i18n="([^"]+)"/g)].map(([, key]) => key);
if (projectTitles.join(",") !== "projects.catMafia.title,projects.yourSuffering.title,projects.heavyWake.title,projects.lecture.title,projects.uberDose.title") {
  errors.push("Game order or accessible project titles have changed.");
}
if (!html.includes('aria-pressed="false"') || !attributeKeys.includes("motion.label")) {
  errors.push("Motion control must expose a localised accessible name and its state.");
}
for (const key of ["motion.label", "motion.hint", "film.preview", "film.pause", "film.unavailable", "film.description"]) {
  if (!localizationKeys.includes(key)) errors.push(`Missing localised interaction label: ${key}`);
}
if (!html.includes('href="#project-cat-mafia"') || !attributeKeys.includes("projects.catMafia.portraitAlt") || !attributeKeys.includes("projects.catMafia.raidAlt")) {
  errors.push("The featured project must link to the Cat Mafia entry and both game images must have localised alternatives.");
}
const disclosures = [...html.matchAll(/<button\b[^>]*aria-controls="(project-[^"]+)"/g)].map(([, id]) => id);
const panels = [...html.matchAll(/<article\b[^>]*id="(project-[^"]+)"/g)].map(([, id]) => id);
if (disclosures.length !== projectTitles.length || new Set(disclosures).size !== disclosures.length || panels.join(",") !== disclosures.join(",")) {
  errors.push("Each game poster must control its own project entry in catalogue order.");
}
const expandedPosters = [...html.matchAll(/<button\b(?=[^>]*aria-expanded="true")[^>]*aria-controls="(project-[^"]+)"/g)].map(([, id]) => id);
const openPanels = [...html.matchAll(/<article\b(?![^>]*\bhidden\b)[^>]*id="(project-[^"]+)"/g)].map(([, id]) => id);
if (expandedPosters.join(",") !== disclosures[0] || openPanels.join(",") !== disclosures[0]) {
  errors.push("The first poster and its project entry must start expanded together.");
}
if (!/<video\b[^>]*preload="none"[^>]*data-src="assets\/projects\/cat-mafia-raid\.mp4"/.test(html)) {
  errors.push("The featured raid must use the local clip and load on request.");
}
if ([...html.matchAll(/<canvas\b([^>]*)>/g)].some(([, attributes]) => !attributes.includes('aria-hidden="true"'))) {
  errors.push("All decorative canvases must be hidden from assistive technology.");
}
for (const asset of ["lava-still.png", "print-grain.png", "cat-mafia-paws.png"]) {
  const file = resolve(repositoryRoot, "assets/textures", asset);
  if (!existsSync(file)) { errors.push(`Missing static texture fallback: ${asset}`); continue; }
  const data = readFileSync(file);
  if (data.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") errors.push(`Invalid PNG texture: ${asset}`);
}
for (const asset of [
  "assets/fonts/BarlowCondensed-OFL.txt", "assets/fonts/SpaceGrotesk-OFL.txt", "assets/fonts/BalsamiqSans-OFL.txt",
]) {
  if (!existsSync(resolve(repositoryRoot, asset))) errors.push(`Missing dependency or licence: ${asset}`);
}
const projectLinks = [...html.matchAll(/href="(https:\/\/store\.steampowered\.com\/app\/5017960\/[^\"]+)"/g)];
if (projectLinks.length < 1 || projectLinks.some(([, href]) =>
  href !== "https://store.steampowered.com/app/5017960/Your_Suffering_Is_Important_to_Us/"
)) errors.push("YSIITU references must retain the project URL without campaign tracking.");

const escapeMetadata = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
if (!html.includes(`<title data-i18n="meta.title">${escapeMetadata(messageFor("meta.title"))}</title>`)) {
  errors.push("Static page title is out of sync; run node scripts/sync-metadata.mjs.");
}
const metadata = [...html.matchAll(/<meta\b[^>]+data-i18n-attr="content:meta\.(title|description)"[^>]*>/g)];
if (metadata.length !== 5 || metadata.some(([tag, key]) => !tag.includes(`content="${escapeMetadata(messageFor(`meta.${key}`))}"`))) {
  errors.push("Static description/social metadata is out of sync; run node scripts/sync-metadata.mjs.");
}

if (
  steamStatus.appId !== 5017960 ||
  steamStatus.storeUrl !==
    "https://store.steampowered.com/app/5017960/Your_Suffering_Is_Important_to_Us/"
) {
  errors.push("The YSIITU Steam publication configuration is incorrect.");
}

if (errors.length > 0) {
  errors.forEach((error) => console.error(`- ${error}`));
  process.exitCode = 1;
} else {
  console.log(
    `Site validation passed: ${localizationKeys.length} localized keys, ${localReferences.length} local references, and ${htmlClasses.length} HTML classes checked.`,
  );
}
