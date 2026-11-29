import { matchRoutes } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { appRoutes } from "@/App";

describe("App routing", () => {
  it.each([
    ["/", "Home"],
    ["/about", "About"],
    ["/expertise", "Expertise"],
    ["/projects", "Projects"],
    ["/projects/sample-project", "Project details"],
    ["/contact", "Contact"],
  ])("matches %s (%s)", (pathname) => {
    const matches = matchRoutes(appRoutes, pathname);
    expect(matches).not.toBeNull();
    expect(matches?.at(-1)?.route.path).not.toBe("*");
  });
});
