import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";

/** "/" has no screen of its own: the guard decides dashboard vs login. */
export default function Home() {
  redirect(ROUTES.dashboard);
}
