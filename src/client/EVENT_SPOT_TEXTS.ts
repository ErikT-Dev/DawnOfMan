import type { EventSpot } from "../shared/EventSpot";

export const EVENT_SPOT_TEXTS: Readonly<Record<EventSpot, string>> = {
  Inhospitable:
    "Inhospitable: no unit enters, forages or hunts here; -2 Health for each unit here at the end of its player's turn",
  "Easy going":
    "Easy going: a player's first Human move onto or off it in a turn is free; +1 Food at the end of the turn for a unit here; trade range +1",
  Plenty:
    "Plenty: foraging gives 1 more of its forage type, or 1 Food, Health, Opportunity or Culture of the player's choice; hunting +1 Food",
};
