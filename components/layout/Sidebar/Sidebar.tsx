import SidebarLink from "./SidebarLink";
import SidebarLogo from "./SidebarLogo";
import SidebarUser from "./SidebarUser";

export default function Sidebar() {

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
    <aside className="flex h-screen w-55 flex-col justify-between border-r border-gray-200 pl-6 pt-10 pb-5 hidden md:flex shrink-0">
      <nav className="flex flex-col gap-6">
        <div className="mb-5">
          <SidebarLogo />
        </div>

        <div className="flex flex-col gap-7">
          {links.slice(0, -1).map((link) => (
            <SidebarLink
              key={link.href}
              href={link.href}
              icon={link.icon}
            >
              {link.label}
            </SidebarLink>
          ))}
        </div>
      </nav>

      <div className="flex flex-col gap-5">
        <nav>
          <SidebarLink
            href={links[links.length - 1].href}
            icon={links[links.length - 1].icon}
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