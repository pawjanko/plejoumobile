import { User } from "../user/User";
import { Location } from "../match/Location";
import { Price } from "../match/Price";
import { Discussion } from "./Discussion";
import { ActivityEntry } from "./ActivityEntry";

export interface MatchDetails {
  id: number;
  host: User;
  participants: User[];
  startDateTime: string;
  endDateTime: string;
  location: Location;
  price: Price;
  spots: number;
  level: string;
  description: string;
  discussions: Discussion[];
  activityEntries: ActivityEntry[];
}
