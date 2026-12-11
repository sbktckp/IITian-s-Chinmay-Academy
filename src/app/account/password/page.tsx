import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { NewPasswordForm } from "@/components/store/new-password-form";
import { getUser } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Choose a new password", robots: { index: false } };

/** Where the password reset email lands: the link has already signed the student in. */
export default async function NewPasswordPage() {
  const user = await getUser();
  if (!user) redirect("/login?error=reset");

  return (
    <section className="min-h-[80vh] bg-paper pt-32 pb-20 sm:pt-36">
      <div className="container-x mx-auto max-w-md">
        <p className="eyebrow">Your account</p>
        <h1 className="mt-4 text-5xl font-semibold">New password</h1>
        <p className="mt-3 mb-8 break-all text-muted">For {user.email}</p>
        <NewPasswordForm />
      </div>
    </section>
  );
}
