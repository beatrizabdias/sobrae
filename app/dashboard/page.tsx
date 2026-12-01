"use client";
import Header from "@/components/layout/Header/Header";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import Button from "@/components/ui/Button";
import { useEffect, useState } from "react";


export default function Dashboard () {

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
      <main className="flex-1">
        <Header 
          onToggle={handleToggleSidebar}
          isSidebarOpen={isSidebarOpen}
        >
          Dashboard
        </Header>
      </main>
    </div>
    
  
  );
}