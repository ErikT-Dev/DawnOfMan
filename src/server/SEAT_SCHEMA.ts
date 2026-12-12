import * as v from "valibot";
import { SEATS } from "../shared/SEATS";

export const SEAT_SCHEMA = v.picklist(SEATS);
