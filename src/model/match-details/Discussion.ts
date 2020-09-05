import { User } from "../user/User";

export interface Discussion {
  author: User;
  dateTime: string;
  message: string;
}
