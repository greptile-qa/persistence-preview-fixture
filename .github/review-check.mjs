import { server } from "../server.mjs";

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const [home, report] = await Promise.all([fetch(base), fetch(`${base}/report.html`)]);
server.close();
const policy = report.headers.get("content-security-policy") ?? "";
const ancestors = /frame-ancestors([^;]*)/.exec(policy)?.[1].trim();
const problems = [];
if (!/<iframe[^>]+src="\/report\.html"/.test(await home.text())) problems.push("The home page no longer embeds the report inline.");
if (ancestors !== undefined && !/'self'|\*/.test(ancestors)) problems.push(`report.html sends frame-ancestors ${ancestors}, so the inline preview cannot render.`);
if (/deny/i.test(report.headers.get("x-frame-options") ?? "")) problems.push("report.html sends X-Frame-Options: DENY.");
if (problems.length) {
  console.log(problems.join("\n"));
  process.exit(1);
}
