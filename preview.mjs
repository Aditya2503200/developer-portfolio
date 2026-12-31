import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
const files = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/styles.css": ["styles.css", "text/css; charset=utf-8"],
};
const server = createServer(async (request, response) => {
  const path = request.url?.split("?")[0];
  const file = Object.hasOwn(files, path) ? files[path] : undefined;
  if (!file) {
    response.writeHead(404).end("Not found");
    return;
  }
  try {
    const body = await readFile(new URL(`./dist/${file[0]}`, import.meta.url));
    response.writeHead(200, { "Content-Type": file[1] }).end(body);
  } catch {
    response.writeHead(503).end("Run npm run build first.");
  }
});
server.on("error", error => {
  console.error(`Cannot listen on 127.0.0.1:3100 (${error.code})`);
  process.exitCode = 1;
});
server.listen(3100, "127.0.0.1", () => console.log("Portfolio preview at http://127.0.0.1:3100/"));
