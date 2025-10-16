import DarkModeToggle from "@/components/DarkModeToggle";
import LogoutButton from "@/components/LogoutButton";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Header = () => {
  const user = null;
  return (
    <header className="relative flex h-16 w-full items-center justify-between px-4 pt-2">
      <Link className="flex items-end gap-2" href={"/"}>
        <Image src="/logo.svg" height={35} width={35} alt="logo" priority />
        <div className="ml-2 text-3xl font-semibold">Memora</div>
      </Link>
      <div className="flex gap-4">
        {user ? (
          <LogoutButton />
        ) : (
          <>
            <Button asChild>
              <Link href={"/sign-up"} className="hidden sm:block">
                Sign Up
              </Link>
            </Button>
            <Button asChild variant={"outline"}>
              <Link href={"/login"}>Login</Link>
            </Button>
          </>
        )}
        <DarkModeToggle />
      </div>
    </header>
  );
};

export default Header;
