// NATIVE: Tauri 2 (Rust plus WKWebView) with bundled local Rust hub and node sidecars that run the Claude Code
// and Codex CLIs as child processes (ADES.md 3.18).
import { profileAdapter } from "./profile.ts";

// ADES.md 3.18: pill-node starts up to 16 launchd jobs. Their label hashes the node's data folder, so both bench
// accounts are listed: /Users/ademark and /Users/computer.
const WORKER_PREFIXES = ["dev.pill.node.coalition.9c3b2922", "dev.pill.node.coalition.9ee18311"];
const WORKER_SLOTS = 16;

export const pill = profileAdapter({
  id: "pill",
  name: "Pill",
  family: "NATIVE",
  // ADES.md 3.18: Claude Code is the primary benchmark target; Codex runs in the app too but is not calibrated yet.
  agents: ["claude"],
  // ADES.md 3.18: "open -b dev.pill.app".
  appName: "Pill",
  appPath: "/Applications/Pill.app",
  bundleId: "dev.pill.app",
  // ADES.md 3.18: keystrokes (Cmd+N new thread, Cmd+K search, Enter sends).
  drive: "keys",
  // ADES.md 3.18: Application Support, WebKit, HTTPStorages, Caches and the Preferences plist.
  dataDirs: [
    "~/Library/Application Support/dev.pill.app",
    "~/Library/WebKit/dev.pill.app",
    "~/Library/HTTPStorages/dev.pill.app",
    "~/Library/Caches/dev.pill.app",
    "~/Library/Preferences/dev.pill.app.plist",
  ],
  launchAgents: WORKER_PREFIXES.flatMap((prefix) =>
    Array.from({ length: WORKER_SLOTS }, (_, slot) => `${prefix}.${slot}`),
  ),
  vendorDirs: ["~/Library/Application Support/dev.pill.app"],
  agentExecutables: ["claude"],
  teamId: "3GZZD2DPDP",
});
