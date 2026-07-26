"use client";

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AuthHeaderProps = {
  isLoggedIn: boolean;
  onLogout: () => void;
};

export function AuthHeader({ isLoggedIn, onLogout }: AuthHeaderProps) {
  return (
    <div className="mb-8 flex items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Products
        </h1>
        <p className="mt-1 text-sm text-zinc-500">Catálogo del API Nest</p>
      </div>
      {isLoggedIn ? (
        <Button type="button" variant="outline" onClick={onLogout}>
          Logout
        </Button>
      ) : (
        <div className="flex gap-2">
          <Link
            href="/login"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            Login
          </Link>
          <Link href="/register" className={cn(buttonVariants())}>
            Register
          </Link>
        </div>
      )}
    </div>
  );
}
