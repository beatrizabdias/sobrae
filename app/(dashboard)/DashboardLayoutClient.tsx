"use client";

import { ReactNode, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import Header from "@/components/layout/Header/Header";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import Button from "@/components/ui/Button";

type DashboardLayoutClientProps = {
  children: ReactNode;
};

export default function Dashboard ({
  children,
 }: DashboardLayoutClientProps) {

  const pathname = usePathname();
  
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

  const [isSidebarOpen, setIsSidebarOpen] = useState(false); 

  function handleToggleSidebar(){
    setIsSidebarOpen((prev) => !prev);
  }

  function handleCloseSidebar(){
    setIsSidebarOpen(false);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handleCloseSidebar();
      }
    }

    if (isSidebarOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSidebarOpen]);

  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  return (
    <div className="flex">
        <Sidebar isSidebarOpen={isSidebarOpen} onClose={handleCloseSidebar} />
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
        <div className="flex min-w-0 flex-1 flex-col">
          <Header 
            onToggle={handleToggleSidebar}
            isSidebarOpen={isSidebarOpen}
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