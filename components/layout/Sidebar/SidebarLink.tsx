import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "../../ui/Icon";

type SidebarLinkProps = {
  children: ReactNode;
  href: string;
  icon: "dashboard"
      | "wallet"
      | "transactions"
      | "settings"
      | "planning"
      | "goals"
      | "analytics";
};

export default function SidebarLink ({ children, href, icon } : SidebarLinkProps) {
  return (
    <Link href={href} className="flex  items-center gap-3 text-xs">
      <Icon name={icon}/>
      <p className="text-gray-600">{children}</p>
    </Link>
  );
}