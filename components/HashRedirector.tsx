"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const HASH_ROUTES: Record<string, string> = {
  "#services": "/services",
  "#systems": "/services",
  "#problems": "/services",
  "#work": "/work",
  "#proof": "/work",
  "#games": "/games",
  "#arcade": "/games",
  "#about": "/about",
  "#contact": "/contact",
  "#free-check": "/contact",
};

export function HashRedirector() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash.toLowerCase();
    const target = HASH_ROUTES[hash];
    if (target) {
      router.replace(target);
    }
  }, [router]);

  return null;
}
