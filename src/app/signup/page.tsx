import Header from "@/components/layout/Header";
import SignUpForm from "@/components/auth/SignUpForm";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SignUpPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center p-4">
         <Card className="w-full max-w-md">
           <CardHeader className="text-center">
              <CardTitle className="font-headline text-3xl">Create an Account</CardTitle>
              <CardDescription>Join CineView to start reviewing movies</CardDescription>
           </CardHeader>
           <CardContent>
              <SignUpForm />
               <p className="text-center text-sm text-muted-foreground mt-6">
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
                    Log in
                </Link>
            </p>
           </CardContent>
        </Card>
      </main>
    </div>
  );
}
