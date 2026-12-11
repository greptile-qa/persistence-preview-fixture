import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const headers = {
  "/": { "Content-Type": "text/html; charset=utf-8" },
  "/report.html": {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy": "frame-ancestors 'none'",
  },
};

export const server = createServer(async (request, response) => {
  const path = new URL(request.url, "http://fixture").pathname;
  if (!headers[path]) return response.writeHead(404).end();
  response.writeHead(200, headers[path]);
  response.end(await readFile(new URL(path === "/" ? "index.html" : "report.html", import.meta.url)));
});

if (import.meta.main) {
  server.listen(Number(process.env.PORT ?? 0), "0.0.0.0", () => {
    console.log(`http://127.0.0.1:${server.address().port}`);
  });
}
