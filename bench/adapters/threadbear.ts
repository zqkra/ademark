// NATIVE: Rust, GPUI; a runner LaunchAgent drives claude and mirrors threads to Convex (ADES.md 3.18).
import { profileAdapter } from "./profile.ts";

export const threadbear = profileAdapter({
  id: "threadbear",
  name: "Threadbear",
  family: "NATIVE",
  agents: ["claude"],
  appName: "Threadbear GPUI",
  bundleId: "com.mikerosoft.threadbear.desktop",
  // Installed per account by the Threadbear setup script, not in /Applications.
  appPath: "/Users/ademark/Applications/Threadbear GPUI.app",
  drive: "keys",
  // The runner keeps its config and secrets in ~/Library/Application Support/Threadbear, so a reset
  // must not move it aside; threads live in Convex and are cleared by a profile step instead.
  dataDirs: [],
  launchAgents: [],
  vendorDirs: ["~/Library/Application Support/Threadbear", "~/dev/threadbear"],
});
