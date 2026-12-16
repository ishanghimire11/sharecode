import { SignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const metadata = { title: "Sign in" };

/** Handles both signing in and signing up. Clerk's hosted page doesn't work on vercel.app. */
export default async function SignInPage() {
  const { userId } = await auth();
  if (userId) redirect("/");

  return (
    <div className="flex justify-center py-8 sm:py-16">
      <SignIn withSignUp />
    </div>
  );
}
