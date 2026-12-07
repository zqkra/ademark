// Run by the Threadbear profile after launch. It restarts the runner LaunchAgent, so the runner
// and the claude processes it starts pick up the harness's ANTHROPIC_BASE_URL, then deletes every
// thread on the account (inbox, snoozed, archived). Threads live in the account's Convex
// deployment, so moving data folders aside does not clear them.
import { execFileSync } from "node:child_process";
import { homedir } from "node:os";
import { join } from "node:path";

const label = `gui/${process.getuid()}/com.mikerosoft.threadbear.runner`;
execFileSync("/bin/launchctl", ["kickstart", "-k", label], { stdio: "inherit" });

const tb = join(homedir(), "dev", "threadbear", "runner", "bin", "tb");
const run = (args) => execFileSync(process.execPath, [tb, ...args], { encoding: "utf8" });
let ready = false;
for (let i = 0; i < 30 && !ready; i++) {
  try {
    run(["list", "--json"]);
    ready = true;
  } catch {
    await new Promise((r) => setTimeout(r, 1000));
  }
}
if (!ready) throw new Error("the Threadbear runner did not answer within 30 s");
const threads = JSON.parse(run(["list", "--all", "--json"]));
for (const t of threads) run(["delete", t.id]);
console.log(`deleted ${threads.length} threads`);
