"use client";

import type { PropsWithChildren } from "react";
import { CMSProvider } from "@/components/context/cms-context";

export function Providers({ children }: PropsWithChildren) {
  return <CMSProvider>{children}</CMSProvider>;
}
