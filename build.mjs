import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { profile } from "./portfolio.mjs";

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]
);

function publicLink(value, label) {
  if (!value) return "";
  const url = new URL(value);
  if (!["https:", "mailto:"].includes(url.protocol)) throw new Error(`Invalid public link for ${label}`);
  return `<a href="${escapeHtml(url.href)}">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;
}

const source = new URL("./site/", import.meta.url);
const output = new URL("./dist/", import.meta.url);
const profileLinks = [
  publicLink(profile.email ? `mailto:${profile.email}` : "", "Email"),
  publicLink(profile.github, "GitHub"),
  publicLink(profile.linkedin, "LinkedIn"),
].filter(Boolean);

const values = {
  NAME: escapeHtml(profile.name || "Developer portfolio"),
  ROLE: escapeHtml(profile.role),
  REPOSITORY: publicLink(profile.careerPilotRepo, "View repository"),
  CONTACT_NAV: profileLinks.length ? '<a href="#contact">Contact</a>' : "",
  CONTACT: profileLinks.length
    ? `<section id="contact" class="contact" aria-labelledby="contact-title"><h2 id="contact-title">Get in touch</h2><div class="links">${profileLinks.join("")}</div></section>`
    : "",
};
const input = await readFile(new URL("index.html", source), "utf8");
const html = input.replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => {
  if (Object.hasOwn(values, key)) return values[key];
  throw new Error(`Unknown portfolio field: ${key}`);
});

await mkdir(output, { recursive: true });
await Promise.all([
  writeFile(new URL("index.html", output), html),
  copyFile(new URL("styles.css", source), new URL("styles.css", output)),
]);
console.log("Built dist/index.html");
