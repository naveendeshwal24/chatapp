"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import type { RootState } from "@/types";
import Spinner from "@/components/ui/Spinner";

export default function Home() {
  const router = useRouter();
  const status = useSelector((state: RootState) => state.auth.status);

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, [status, router]);

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="flex flex-col items-center gap-4">
        <Spinner size="lg" />
        <p className="text-sm text-gray-500">Loading Trinetra AI…</p>
      </div>
    </div>
  );
}
