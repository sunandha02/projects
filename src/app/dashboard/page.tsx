"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { KeyRingLogo } from "@/components/KeyRingLogo";

export default function DashboardPage() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <KeyRingLogo />
        </div>
        <Card className="text-center">
          <CardHeader>
            <CardTitle>Welcome Back!</CardTitle>
            <CardDescription>You have successfully logged in.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">This is your secure dashboard.</p>
          </CardContent>
          <CardFooter>
            <Button onClick={handleLogout} variant="outline" className="w-full">
              Log Out
            </Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
