"use client";

import type { ReactNode } from "react";

import {
  useEffect,
  useState,
  useRef,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";

import Header from "@/components/layout/Header/Header";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import Button from "@/components/ui/Button";

const DESKTOP_QUERY = "(min-width: 768px)";

function subscribeToDesktop(callback: () => void) {
  const mediaQuery = window.matchMedia(DESKTOP_QUERY);

  mediaQuery.addEventListener("change", callback);

  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getServerDesktopSnapshot() {
  return false;
}

type DashboardLayoutClientProps = {
  children: ReactNode;
};

export default function DashboardLayoutClient ({
  children,
}: DashboardLayoutClientProps) {

  const pathname = usePathname();
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const shouldRestoreFocus = useRef(false);

  const titles: Record<string, string> = {
    "/dashboard": "Visão Geral",
    "/transactions": "Lançamentos",
    "/accounts": "Contas",
    "/planning": "Planejamento",
    "/goals": "Objetivos",
    "/analytics": "Análises",
    "/settings": "Configurações",
  };

  const title = titles[pathname] ?? "Sobraê";

  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    getDesktopSnapshot,
    getServerDesktopSnapshot,
  );
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  function handleToggleSidebar(){
    setIsSidebarOpen((prev) => !prev);
  }

  function handleCloseSidebar() {
    shouldRestoreFocus.current = true;
    setIsSidebarOpen(false);
  }

  useEffect(() => {
    if (!isSidebarOpen && shouldRestoreFocus.current) {
      if (!isDesktop) {
        menuToggleRef.current?.focus();
      }

      shouldRestoreFocus.current = false;
    }
  }, [isSidebarOpen, isDesktop]);

  useEffect(() => {
    if (!isSidebarOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handleCloseSidebar();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSidebarOpen]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (isSidebarOpen && !isDesktop) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isSidebarOpen, isDesktop]);

  return (
    <div className="flex">
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          onClose={handleCloseSidebar}
          isDesktop={isDesktop}
          sidebarRef={sidebarRef}
          />

          {isSidebarOpen && (
          <Button
            type="button"
            onClick={handleCloseSidebar}
            className="fixed inset-0 z-40 bg-black/30 md:hidden"
            ariaLabel="Fechar menu lateral"
          >
            <></>
          </Button>
        )}
        <div
          inert={!isDesktop && isSidebarOpen}
          className="flex min-w-0 flex-1 flex-col">
          <Header
            onToggle={handleToggleSidebar}
            isSidebarOpen={isSidebarOpen}
            menuToggleRef={menuToggleRef}
          >
            {title}
          </Header>
        <main className="flex-1">
          {children}
        </main>
        </div>
    </div>
  );
}