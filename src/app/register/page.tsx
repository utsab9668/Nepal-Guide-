import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import RegisterForm from "./RegisterForm";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Create Account",
  description: "Create your free Nepal Guide Treks & Expedition (P) Ltd. account to book adventures.",
};

interface Props {
  searchParams: Promise<{ callbackUrl?: string }>;
}

export default async function RegisterPage({ searchParams }: Props) {
  const session = await auth();
  const { callbackUrl } = await searchParams;

  if (session?.user) redirect(callbackUrl || "/");

  return (
    <>
      <Navbar />
      <section className="min-h-screen bg-cream flex items-center justify-center px-4 py-20 pt-32">
        <div className="w-full max-w-lg">
          <div className="text-center mb-8">
            <h1 className="font-heading text-3xl font-bold text-forest mb-2">
              Create Your Account
            </h1>
            <p className="text-dark/60 text-sm">
              Join thousands of adventurers exploring the Himalayas with us.
            </p>
          </div>
          <RegisterForm callbackUrl={callbackUrl || "/"} />
          <p className="text-center text-sm text-dark/50 mt-6">
            Already have an account?{" "}
            <a
              href={`/login${callbackUrl ? `?callbackUrl=${encodeURIComponent(callbackUrl)}` : ""}`}
              className="text-gold font-medium hover:underline"
            >
              Sign in
            </a>
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}
