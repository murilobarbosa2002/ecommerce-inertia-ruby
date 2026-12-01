export function formatVersion(version: string): string {
  const [core = "", prerelease] = version.split("-");
  const [major = "0", minor = "0", patch = "0"] = core.split(".");
  const shortCore = patch === "0" ? `${major}.${minor}` : core;

  return prerelease ? `${shortCore} ${prerelease}` : shortCore;
}
