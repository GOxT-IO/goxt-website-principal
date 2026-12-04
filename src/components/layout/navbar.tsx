"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "next-themes";
import { Brand } from "@/components/venture-lab/brand";

const navItems = [
  { title: "Instituciones", href: "/instituciones" },
  { title: "Empresas", href: "/empresas" },
  { title: "Emprendedores", href: "/emprendedores" },
  { title: "Método", href: "/metodo" },
  { title: "Portafolio", href: "/portafolio" },
  { title: "Red", href: "/red" },
  { title: "Blog", href: "/blog" },
];

const DEMO_URL = "/diagnostico";

const DemoButton = ({ className }: { className?: string }) => (
  <a
    href={DEMO_URL}
    className={cn(
      "inline-flex h-9 w-fit items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-85",
      className
    )}
  >
    Conversemos
  </a>
);

const ThemeToggle = ({ className }: { className?: string }) => {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <span className={cn("w-9 h-9", className)} />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      className={cn(
        "relative w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-muted",
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
            transition={{ duration: 0.2 }}
            className="absolute"
          >
            <Sun size={16} />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
            transition={{ duration: 0.2 }}
            className="absolute"
          >
            <Moon size={16} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};

export default function Navbar() {
  const [sticky, setSticky] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setSticky(window.scrollY >= 50);
  }, []);

  const handleResize = useCallback(() => {
    if (window.innerWidth >= 768) setIsOpen(false);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [handleScroll, handleResize]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className={cn(
        "inset-x-0 z-50 sticky top-0 h-16 flex items-center border-b transition-colors duration-300",
        sticky ? "bg-background/80 backdrop-blur-lg border-border" : "bg-background border-transparent"
      )}
    >
      <div className="w-full max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="relative block w-[194px]">
          <Image
            src="/assets/brand/goxt-venture-lab-horizontal-negro.svg"
            alt="GOXT Venture Lab"
            width={194}
            height={26}
            className="dark:opacity-0 transition-opacity duration-300"
            style={{ width: "194px", height: "26px" }}
            priority
          />
          <Image
            src="/assets/brand/goxt-venture-lab-horizontal-blanco.svg"
            alt="GOXT Venture Lab"
            width={194}
            height={26}
            className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-300"
            style={{ width: "194px", height: "26px" }}
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <NavigationMenu className="max-lg:hidden">
          <NavigationMenuList className="flex gap-0">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.title}>
                <NavigationMenuLink
                  href={item.href}
                  className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-transparent focus:bg-transparent transition"
                >
                  {item.title}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* CTA + Mobile Menu */}
        <div className="flex gap-3 items-center">
          <ThemeToggle className="max-sm:hidden" />
          <DemoButton className="hidden lg:flex" />

          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger>
                <span className="rounded-full border border-border p-2 block">
                  <Menu width={20} height={20} />
                  <span className="sr-only">Menú</span>
                </span>
              </SheetTrigger>
              <SheetContent
                showCloseButton={false}
                side="right"
                className="w-full sm:w-96 p-0 border-l-0"
              >
                <div className="flex items-center justify-between p-6">
                  <Link href="/" className="relative block w-[209px]">
                    <Image
                      src="/assets/brand/goxt-venture-lab-horizontal-negro.svg"
                      alt="GOXT Venture Lab"
                      width={209}
                      height={28}
                      className="dark:opacity-0 transition-opacity duration-300"
                      style={{ width: "209px", height: "28px" }}
                    />
                    <Image
                      src="/assets/brand/goxt-venture-lab-horizontal-blanco.svg"
                      alt="GOXT Venture Lab"
                      width={209}
                      height={28}
                      className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-300"
                      style={{ width: "209px", height: "28px" }}
                    />
                  </Link>
                  <SheetClose>
                    <span className="rounded-full border border-border p-2.5 block">
                      <X width={16} height={16} />
                    </span>
                  </SheetClose>
                </div>
                <div className="flex flex-col gap-12 px-6 pb-6 overflow-y-auto">
                  <div className="flex flex-col gap-8">
                    <SheetTitle className="sr-only">Menú</SheetTitle>
                    <NavigationMenu
                      orientation="vertical"
                      className="items-start flex-none"
                    >
                      <NavigationMenuList className="flex flex-col items-start gap-3">
                        {navItems.map((item) => (
                          <NavigationMenuItem key={item.title}>
                            <NavigationMenuLink
                              href={item.href}
                              className="flex items-center text-2xl font-semibold tracking-tight transition-all p-0 hover:bg-transparent focus:bg-transparent text-muted-foreground hover:text-foreground hover:translate-x-2"
                            >
                              {item.title}
                            </NavigationMenuLink>
                          </NavigationMenuItem>
                        ))}
                      </NavigationMenuList>
                    </NavigationMenu>
                    <DemoButton />
                  </div>
                  <p className="text-sm text-muted-foreground mt-auto">
                    © 2026 <Brand />
                  </p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
