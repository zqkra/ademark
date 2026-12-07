// EL-SDK: Electron app; Claude through the Claude Agent SDK, Codex through `codex app-server`, other providers through
// their own SDKs (ADES.md 3.18). Chats run in a separate local process (the DAEX brain, `cli.cjs serve`), which
// launchd keeps alive as `com.ade.runtime`.
import { profileAdapter } from "./profile.ts";

export const daex = profileAdapter({
  id: "daex",
  name: "DAEX",
  family: "EL-SDK",
  agents: ["claude", "codex"],
  // ADES.md 3.18: macOS bundle /Applications/ADE.app and CFBundleIdentifier com.ade.desktop stay frozen for in-place
  // updates; Finder, Dock and menu bar localize the display name to DAEX via InfoPlist.strings.
  appName: "ADE",
  bundleId: "com.ade.desktop",
  // ADES.md 3.18: the `daex` CLI in the bundle (Contents/Resources/ade-cli/bin/daex, alias `ade`) and daex:// / ade://.
  drive: "cli",
  // ADES.md 3.18: machine home ~/.daex (legacy symlink ~/.ade listed first so moveAside never leaves a dangling link)
  // and Electron userData ~/Library/Application Support/ade-desktop.
  dataDirs: ["~/.ade", "~/.daex", "~/Library/Application Support/ade-desktop"],
  // ADES.md 3.18: the runtime and its watchdog are launch agents; ShipIt is the updater.
  launchAgents: ["com.ade.runtime", "com.ade.watchdog", "com.ade.desktop.ShipIt"],
  vendorDirs: ["~/.daex", "~/.ade"],
});
