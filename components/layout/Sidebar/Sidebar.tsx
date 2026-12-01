import SidebarLink from "./SidebarLink";
import SidebarLogo from "./SidebarLogo";
import SidebarUser from "./SidebarUser";


type SidebarProps = {
  isSidebarOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isSidebarOpen, onClose } : SidebarProps) {

  const links = [
    {
      label: "Visão geral",
      href: "/dashboard",
      icon: "dashboard",
    },
    {
      label: "Lançamentos",
      href: "/transactions",
      icon: "transactions",
    },
    {
      label: "Contas",
      href: "/accounts",
      icon: "wallet",
    },
    {
      label: "Planejamento",
      href: "/planning",
      icon: "planning",
    },
    {
      label: "Objetivos",
      href: "/goals",
      icon: "goals",
    },
    {
      label: "Análises",
      href: "/analytics",
      icon: "analytics",
    },
    {
      label: "Configurações",
      href: "/settings",
      icon: "settings",
    },
  ] as const;

  return (
    <aside 
      id="sidebar-menu" 
      className={`
      fixed left-0 top-0 z-50
      h-screen w-55  
      flex flex-col justify-between
      border-r border-gray-200 
      pl-6 pt-10 pb-5 
      shrink-0 bg-white
      transition-transform duration-400 ease-in-out
      ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      md:static md:translate-x-0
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