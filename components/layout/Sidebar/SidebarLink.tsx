import Link from "next/link";
import type { ReactNode, Ref } from "react";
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
  ref?: Ref<HTMLAnchorElement>;
};

export default function SidebarLink ({
  children,
  href,
  icon,
  onClose,
  ref
} : SidebarLinkProps) {
  return (
    <Link
      ref={ref}
      href={href}
      className="flex  items-center gap-3 text-xs"
      onClick={onClose}
    >
      <Icon name={icon}/>
      <p className="text-gray-600">{children}</p>
    </Link>
  );
}