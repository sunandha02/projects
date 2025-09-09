import { RegisterForm } from "@/components/auth/RegisterForm";
import { KeyRingLogo } from "@/components/KeyRingLogo";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl space-y-6">
        <div className="flex justify-center">
          <KeyRingLogo />
        </div>
        <RegisterForm />
      </div>
    </main>
  );
}
