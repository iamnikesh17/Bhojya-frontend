import { MemberRole } from "../staffs/types";

/** What the API sends back for one restaurant. */
export type Restaurant = {
  id: string;
  name: string;
  address: string | null;
  phone: string | null;
  currency: string;
  /** MY role here. Not sent by the backend YET, hence optional. */
  myRole?: MemberRole;
};
