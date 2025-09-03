import Header from "@/components/layout/Header";
import ProfileClient from "@/components/profile/ProfileClient";
import { getUserById } from "@/lib/data";

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <ProfileClient />
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground border-t">
        <p>&copy; {new Date().getFullYear()} CineView. All rights reserved.</p>
      </footer>
    </div>
  );
}
