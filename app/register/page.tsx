import Link from "next/link";
import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <Link href="/" className="mb-8 text-lg font-semibold">
        Rust <span className="text-primary">Mastery</span> Lab
      </Link>
      <RegisterForm />
    </div>
  );
}
