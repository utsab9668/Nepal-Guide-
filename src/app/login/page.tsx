import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import LoginForm from "./LoginForm";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Sign In",
  description: "Sign in to your Nepal Guide Treks & Expedition (P) Ltd. account to book your adventure.",
};

interface Props {
  searchParams: Promise<{ callbackUrl?: string; registered?: string }>;
}

export default async function LoginPage({ searchParams }: Props) {
  const session = await auth();
  const { callbackUrl, registered } = await searchParams;

  // Already logged in — redirect
  if (session?.user) {
    redirect(callbackUrl || "/");
  }

  return (
    <>
      <Navbar />
      <section className="min-h-screen bg-cream flex items-center justify-center px-4 py-20 pt-32">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-heading text-3xl font-bold text-forest mb-2">Welcome Back</h1>
            <p className="text-dark/60 text-sm">
              Sign in to book packages and manage your trips.
            </p>
          </div>
          <LoginForm
            callbackUrl={callbackUrl || "/"}
            registered={registered === "1"}
          />
          <p className="text-center text-sm text-dark/50 mt-6">
            Don&apos;t have an account?{" "}
            <a
              href={`/register${callbackUrl ? `?callbackUrl=${encodeURIComponent(callbackUrl)}` : ""}`}
              className="text-gold font-medium hover:underline"
            >
              Create one free
            </a>
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
