"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../contexts/auth-context";
import { AppSidebar } from "../../components/layout/app-sidebar";
import { Header } from "../../components/layout/header";
import { Loader2 } from "lucide-react";
import { useData } from "../../contexts/data-context";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const { loading: isDataLoading } = useData();
  const router = useRouter();

  const isLoading = isAuthLoading || isDataLoading;

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
