import atlasClinic from "./atlas-clinic";
import estore from "./estore";
import ghaima from "./ghaima-vape-store-platform";
import hoster from "./hoster";
import imaPortal from "./ima-portal";
import izeusErp from "./izeus-erp";
import nexogroup from "./nexogroup";
import taeen from "./taeen";
import tannour from "./tannour-restaurant-pos-kitchen";
import type { Project } from "./types";

export type { Localized, Project } from "./types";

/** All projects in Work order. Add a project: create <slug>.ts, put its images in /public/project/<slug>/, import it here. */
export const projects: Project[] = [
  atlasClinic,
  tannour,
  ghaima,
  imaPortal,
  taeen,
  izeusErp,
  estore,
  nexogroup,
  hoster,
].sort((a, b) => a.order - b.order);

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
