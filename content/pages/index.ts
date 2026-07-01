import type { DocPage } from "@/lib/types";

import proposal from "./00-proposal.json";
import brd from "./01-brd.json";
import sow from "./02-sow.json";
import srs from "./03-srs.json";
import features from "./04-features.json";
import roles from "./05-roles.json";
import journey from "./06-journey.json";
import wireframes from "./07-wireframes.json";
import prototype from "./08-prototype.json";
import appScreens from "./app-screens.json";
import adminScreens from "./admin-screens.json";
import architecture from "./09-architecture.json";
import database from "./10-database.json";
import api from "./11-api.json";
import security from "./12-security.json";
import roadmap from "./13-roadmap.json";
import testing from "./14-testing.json";
import support from "./15-support.json";
import brand from "./16-brand.json";
import uiUxGuide from "./17-ui-ux-guide.json";

// Each JSON authored to the DocPage schema (see lib/types.ts).
export const pages: DocPage[] = [
  proposal,
  brd,
  sow,
  srs,
  features,
  roles,
  journey,
  wireframes,
  prototype,
  appScreens,
  adminScreens,
  architecture,
  database,
  api,
  security,
  roadmap,
  testing,
  support,
  brand,
  uiUxGuide,
] as unknown as DocPage[];
