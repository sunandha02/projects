import { LoginForm } from "@/components/auth/LoginForm";
import { KeyRingLogo } from "@/components/KeyRingLogo";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <KeyRingLogo />
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
