"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import classNames from "classnames";

import navData from "@/_data/nav-data.json";
import { Menu, X } from "lucide-react";

interface MobileHeaderProps {
  cssClasses?: string;
}

export function HeaderMobile({ cssClasses }: MobileHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <div className={classNames(cssClasses)}>
      <div className="flex w-full items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo/sileta-engineers-logo.png"
            alt="Sileta Engineers logo"
            width={142}
            height={100}
            className="h-[38px] w-auto"
          />
          <h1 className="text-[20px] text-teal">Sileta Engineers</h1>
        </Link>
        <button
          onClick={() => setIsOpen(true)}
          className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-teal desktop:hover:cursor-pointer"
          aria-label="Open menu"
        >
          <Menu size={20} color="#FFFFFF" />
        </button>
      </div>

      <div
        className={classNames(
          "fixed inset-0 z-50 h-dvh w-screen transform bg-navy/96 transition-transform duration-300 ease-in-out",
          {
            "translate-x-full": !isOpen,
          },
        )}
      >
        <div className="flex w-full py-5.5 items-center pl-7 pr-5.5 justify-end">
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="p-2 -m-2 desktop:hover:cursor-pointer"
          >
            <X size={28} color="#FFFFFF" />
          </button>
        </div>
        <nav className="px-5">
          <ul className="grid gap-3.5">
            {navData.map(({ title, url }) => (
              <li key={title}>
                <Link
                  href={url}
                  onClick={() => setIsOpen(false)}
                  className="text-paragraph text-[18px] text-white font-extralight p-2 -m-2"
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
