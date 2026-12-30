import type { Glance } from "../GlancePage";
import MA from "./MA";
import MB from "./MB";
import MC from "./MC";
import MD from "./MD";
import ME from "./ME";
import DA from "./DA";
import DB from "./DB";
import DD from "./DD";
import DF from "./DF";
import DG from "./DG";

/** At a Glance pages by topic code. Drafts: shown in Developing-tools mode only. */
export const glances: Record<string, Glance> = { MA, MB, MC, MD, ME, DA, DB, DD, DF, DG };
