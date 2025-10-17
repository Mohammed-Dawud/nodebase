import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export const requireAuth = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // If no session, redirect to login page
  if (!session) {
    redirect("/login");
  }

  return session;
};
export const requireUnauth=async ()=>{
    const session=await auth.api.getSession({
        headers:await headers(),
    });
}