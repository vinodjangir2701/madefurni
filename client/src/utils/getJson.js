import { connection } from "next/server";
import { axiosClient } from "@/utils/helper";

/** Public server-side GET. API band ho to fallback milta hai, page crash nahi hota. */
export async function getJson(path, fallback) {
  await connection();  
  try {
    const { data } = await axiosClient.get(path);
    return data;
  } catch {
    return fallback;
  }
}
