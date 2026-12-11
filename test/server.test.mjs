import assert from "node:assert/strict";
import test from "node:test";
import { server } from "../server.mjs";

test("serves the report in a direct tab", async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/report.html`);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /Quarterly report/);
  } finally {
    server.close();
  }
});
