import { User } from "../user/User";
import { Location } from "./Location";
import { Price } from "./Price";

export interface Match {
  id: string;
  host: User;
  participants: User[];
  startDate: string;
  endDate: string;
  location: Location;
  price: Price;
  spots: number;
  //TODO where used, should be translated
  level: string;
}
