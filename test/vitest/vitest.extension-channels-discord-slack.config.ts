import { extensionChannelDiscordSlackTestInclude } from "./vitest.channel-paths.mjs";
import { createScopedVitestConfig } from "./vitest.scoped-config.ts";

export function createExtensionChannelsDiscordSlackVitestConfig(
  env: Record<string, string | undefined> = process.env,
) {
  return createScopedVitestConfig(extensionChannelDiscordSlackTestInclude, {
    dir: "extensions",
    env,
    name: "extension-channels-discord-slack",
    passWithNoTests: true,
  });
}

export default createExtensionChannelsDiscordSlackVitestConfig();
