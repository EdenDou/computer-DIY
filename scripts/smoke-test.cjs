const { spawn } = require("node:child_process");

const baseUrl = "http://127.0.0.1:3100";
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", "3100"], {
  cwd: process.cwd(),
  env: { ...process.env, NODE_ENV: "production" },
  windowsHide: true,
  stdio: ["ignore", "pipe", "pipe"]
});

let serverOutput = "";
server.stdout.on("data", (chunk) => {
  serverOutput += chunk;
});
server.stderr.on("data", (chunk) => {
  serverOutput += chunk;
});

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function requestJson(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options);
  return { response, body: await response.json() };
}

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/`);
      if (response.ok) {
        return;
      }
    } catch {
      // The server may still be starting.
    }
    await delay(500);
  }
  throw new Error(`Production server did not start.\n${serverOutput}`);
}

async function run() {
  await waitForServer();

  const pagePaths = ["/", "/builder", "/ai", "/login", "/share"];
  for (const path of pagePaths) {
    const response = await fetch(`${baseUrl}${path}`);
    assert(response.status === 200, `${path} returned HTTP ${response.status}.`);
  }

  const parts = await requestJson("/api/parts");
  assert(parts.response.status === 200 && parts.body.parts.length === 19, "Parts API seed data is incomplete.");

  const compatible = await requestJson("/api/compatibility", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      CPU: { id: "cpu-7500f" },
      GPU: { id: "gpu-4060ti" },
      MOTHERBOARD: { id: "mb-b650m" },
      MEMORY: { id: "mem-ddr5-32" },
      SSD: { id: "ssd-2tb" },
      PSU: { id: "psu-650" },
      COOLER: { id: "cooler-pa120" },
      CASE: { id: "case-seaview" }
    })
  });
  const compatibleCodes = compatible.body.issues.map((issue) => issue.code);
  assert(compatibleCodes.includes("compatible"), "A known compatible build is being rejected.");
  assert(!compatibleCodes.includes("psu-headroom"), "The PSU rating is incorrectly counted as power consumption.");

  const mismatch = await requestJson("/api/compatibility", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ CPU: { id: "cpu-14700kf" }, MOTHERBOARD: { id: "mb-b650m" } })
  });
  assert(mismatch.body.issues.some((issue) => issue.code === "socket-mismatch"), "Socket incompatibility is not detected.");

  const budget = await requestJson("/api/recommend", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ prompt: "budget gaming PC", budget: 5500, useCase: "gaming", resolution: "2K", aesthetic: "practical" })
  });
  const budgetTotal = Object.values(budget.body.selection).reduce((total, part) => total + (part?.price ?? 0), 0);
  assert(!budget.body.selection.MONITOR, "A budget-constrained build retains an optional monitor.");
  assert(budget.body.warnings.some((issue) => issue.code === "budget-exceeded"), "An unattainable budget is not reported.");
  assert(!budget.body.warnings.some((issue) => issue.code === "psu-headroom"), "A budget build contains a false PSU warning.");

  const ai = await requestJson("/api/recommend", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ prompt: "AI training", budget: 20000, useCase: "AI", resolution: "4K", aesthetic: "black" })
  });
  assert(ai.body.selection.GPU.id === "gpu-4080s", "A high-end AI build unexpectedly downgrades the GPU.");
  assert(ai.body.selection.CASE.id === "case-seaview", "A long GPU is paired with an incompatible case.");
  assert(!ai.body.warnings.some((issue) => issue.severity === "blocker"), "A generated high-end build contains a blocker.");

  const invalidBudget = await fetch(`${baseUrl}/api/recommend`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ budget: "bad" })
  });
  const invalidSelection = await fetch(`${baseUrl}/api/compatibility`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "null"
  });
  assert(invalidBudget.status === 400, "Invalid recommendation input does not return HTTP 400.");
  assert(invalidSelection.status === 400, "Invalid compatibility input does not return HTTP 400.");

  console.log(
    JSON.stringify({
      pagesChecked: pagePaths.length,
      partsChecked: parts.body.parts.length,
      budgetTotal,
      budgetWarnings: budget.body.warnings.map((issue) => issue.code),
      aiGpu: ai.body.selection.GPU.id,
      aiCase: ai.body.selection.CASE.id,
      invalidStatuses: [invalidBudget.status, invalidSelection.status]
    })
  );
}

run()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => {
    server.kill();
  });
