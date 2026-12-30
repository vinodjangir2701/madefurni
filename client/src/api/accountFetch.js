import { cookies } from "next/headers";
import { axiosClient } from "@/utils/helper";

const SESSION_COOKIE = "made_furni_customer_session";

/** Server component se GET: browser ki session cookie API ko forward karta hai. */
export async function accountFetch(path) {
  const session = (await cookies()).get(SESSION_COOKIE);
  if (!session) return null;

  try {
    const { data } = await axiosClient.get(path, {
      headers: { Cookie: `${SESSION_COOKIE}=${session.value}` },
    });
    return data;
  } catch {
    return null;
  }
}
