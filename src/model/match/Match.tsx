import { User } from "../user/User";
import { Location } from "./Location";
import { Price } from "./Price";

export interface Match {
  id: number;
  founder: User;
  participants: User[];
  startDate: string;
  endDate: string;
  location: Location;
  price: Price;
  spots: number;
  level: string;
}
