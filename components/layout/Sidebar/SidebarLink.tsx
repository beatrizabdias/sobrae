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
  disabled?: boolean;
  ref?: Ref<HTMLAnchorElement>;
};

export default function SidebarLink ({
  children,
  href,
  icon,
  onClose,
  disabled = false,
  ref
} : SidebarLinkProps) {
  const content = (
    <>
      <Icon name={icon} color={disabled ? "text-gray-400" : undefined} />
      <span className={disabled ? "text-gray-400" : "text-gray-600"}>
        {children}
      </span>
    </>
  );

  if (disabled) {
    return (
      <span
        aria-disabled="true"
        className="flex cursor-not-allowed items-center gap-3 text-xs"
      >
        {content}
      </span>
    );
  }

  return (
    <Link
      ref={ref}
      href={href}
      className="flex items-center gap-3 text-xs"
      onClick={onClose}
    >
      {content}
    </Link>
  );
}