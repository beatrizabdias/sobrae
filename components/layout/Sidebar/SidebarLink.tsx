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
  onClose: () => void;
};

export default function SidebarLink ({ children, href, icon , onClose} : SidebarLinkProps) {
  return (
    <Link href={href} className="flex  items-center gap-3 text-xs" onClick={onClose}>
      <Icon name={icon}/>
      <p className="text-gray-600">{children}</p>
    </Link>
  );
}