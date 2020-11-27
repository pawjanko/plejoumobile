import {Rate} from "./Rate";

export interface User {
  id: string;
  name: string;
  email: string;
  description: string;
  rates: Rate[]
}
