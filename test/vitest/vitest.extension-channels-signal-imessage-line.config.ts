import { extensionChannelSignalImessageLineTestInclude } from "./vitest.channel-paths.mjs";
import { createScopedVitestConfig } from "./vitest.scoped-config.ts";

export function createExtensionChannelsSignalImessageLineVitestConfig(
  env: Record<string, string | undefined> = process.env,
) {
  return createScopedVitestConfig(extensionChannelSignalImessageLineTestInclude, {
    dir: "extensions",
    env,
    name: "extension-channels-signal-imessage-line",
    passWithNoTests: true,
  });
}

export default createExtensionChannelsSignalImessageLineVitestConfig();
