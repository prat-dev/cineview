import Header from "@/components/layout/Header";
import LoginForm from "@/components/auth/LoginForm";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
           <CardHeader className="text-center">
              <CardTitle className="font-headline text-3xl">Welcome Back</CardTitle>
              <CardDescription>Log in to continue to CineView</CardDescription>
           </CardHeader>
           <CardContent>
              <LoginForm />
              <p className="text-center text-sm text-muted-foreground mt-6">
                Don&apos;t have an account?{" "}
                <Link href="/signup" className="font-semibold text-primary underline-offset-4 hover:underline">
                    Sign up
                </Link>
            </p>
           </CardContent>
        </Card>
      </main>
    </div>
  );
}
