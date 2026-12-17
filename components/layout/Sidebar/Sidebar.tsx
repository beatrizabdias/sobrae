import type { RefObject,  KeyboardEvent } from "react";
import { useEffect, useRef } from "react";
import SidebarLink from "./SidebarLink";
import SidebarLogo from "./SidebarLogo";
import SidebarUser from "./SidebarUser";


type SidebarProps = {
  isSidebarOpen: boolean;
  isDesktop: boolean;
  onClose: () => void;
  sidebarRef: RefObject<HTMLElement | null>;
}

export default function Sidebar({
  isSidebarOpen,
  onClose,
  isDesktop,
  sidebarRef,
} : SidebarProps) {

  const links = [
    {
      label: "Visão geral",
      href: "/dashboard",
      icon: "dashboard",
      disabled: false,
    },
    {
      label: "Lançamentos",
      href: "/transactions",
      icon: "transactions",
      disabled: false,
    },
    {
      label: "Contas",
      href: "/accounts",
      icon: "wallet",
      disabled: true,
    },
    {
      label: "Planejamento",
      href: "/planning",
      icon: "planning",
      disabled: true,
    },
    {
      label: "Objetivos",
      href: "/goals",
      icon: "goals",
      disabled: true,
    },
    {
      label: "Análises",
      href: "/analytics",
      icon: "analytics",
      disabled: true,
    },
    {
      label: "Configurações",
      href: "/settings",
      icon: "settings",
      disabled: true,
    },
  ] as const;

  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (isDesktop || !isSidebarOpen) return;

    if (event.key !== "Tab") return;

    const focusableElements =
    sidebarRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
    );

    if (!focusableElements?.length) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (
      !event.shiftKey && document.activeElement === lastElement
    ) {
      event.preventDefault();
      firstElement.focus();
    }

  }

  useEffect(() => {
    if (isDesktop) return;

    if (isSidebarOpen) {
      firstLinkRef.current?.focus();
    }
  }, [isSidebarOpen, isDesktop]);

  return (
    <aside
      ref={sidebarRef}
      tabIndex={-1}
      inert={!isDesktop && !isSidebarOpen}
      role={!isDesktop && isSidebarOpen ? "dialog" : undefined}
      aria-modal={!isDesktop && isSidebarOpen ? true : undefined}
      aria-label={!isDesktop && isSidebarOpen ? "Menu de navegação" : undefined}
      onKeyDown={handleKeyDown}
      id="sidebar-menu"
      className={`
      fixed left-0 top-0 z-50
      w-55 h-screen max-h-screen overflow-y-auto
      flex flex-col justify-between
      border-r border-gray-200
      pl-6 pt-10 pb-5
      shrink-0 bg-white
      transition-transform duration-400 ease-in-out
      ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      md:sticky md:top-0 md:self-start md:translate-x-0
      `}
      >
      <nav aria-label="Navegação principal" className="flex flex-col gap-6">
        <div className="mb-5">
          <SidebarLogo onClose={onClose} />
        </div>

        <div className="flex flex-col gap-7">
          {links.slice(0, -1).map((link) => (
            <SidebarLink
              key={link.href}
              href={link.href}
              icon={link.icon}
              onClose={onClose}
              disabled={link.disabled}
              ref={link.href === "/dashboard" ? firstLinkRef : undefined}
            >
              {link.label}
            </SidebarLink>
          ))}
        </div>
      </nav>

      <div className="flex flex-col gap-5">
        <nav aria-label="Configurações e conta">
          <SidebarLink
            href={links[links.length - 1].href}
            icon={links[links.length - 1].icon}
            onClose={onClose}
            disabled={links[links.length - 1].disabled}
          >
            {links[links.length - 1].label}
          </SidebarLink>
        </nav>
        <hr className="border-gray-200 mr-4"/>
        <SidebarUser />
      </div>
    </aside>

  );
}