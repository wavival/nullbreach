"use client";

import { signOut } from "next-auth/react";
import { Button } from "@nullbreach/ui";
import { appPath } from "@/lib/paths";

export default function LogoutButton() {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => signOut({ callbackUrl: appPath("/login") })}
    >
      Sign out
    </Button>
  );
}
