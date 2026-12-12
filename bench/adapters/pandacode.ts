// NATIVE: Tauri 2 (Rust plus WKWebView) that runs the Claude Code CLI and other agent CLIs as child processes
// (ADES.md 3.18).
import { profileAdapter } from "./profile.ts";

export const pandacode = profileAdapter({
  id: "pandacode",
  name: "PandaCode",
  family: "NATIVE",
  // ADES.md 3.18: Claude Code is calibrated; Codex runs in the app too but has no calibrated configure steps yet.
  agents: ["claude"],
  // ADES.md 3.18: "open -b ai.pandacode.desktop".
  appName: "PandaCode",
  appPath: "/Applications/PandaCode.app",
  bundleId: "ai.pandacode.desktop",
  // ADES.md 3.18: "Drive (setup) | keystrokes (Cmd+N new task, Enter sends)".
  drive: "keys",
  // ADES.md 3.18: "Data to move aside | ~/Library/Application Support/ai.pandacode.desktop and its WebKit data".
  dataDirs: ["~/Library/Application Support/ai.pandacode.desktop", "~/Library/WebKit/ai.pandacode.desktop"],
  launchAgents: [],
  vendorDirs: ["~/Library/Application Support/ai.pandacode.desktop"],
  agentExecutables: ["claude"],
  teamId: "C92N85W6NZ",
});
