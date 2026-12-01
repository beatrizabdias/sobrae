import {LayoutDashboard, Wallet, ArrowDownLeft, 
        SlidersHorizontal, Settings, Target, 
        TrendingUp, Menu, Leaf,  Ellipsis, X , LogOut } from "lucide-react";

type IconProps = {
  name:  "dashboard"
      | "wallet"
      | "transactions"
      | "settings"
      | "planning"
      | "goals"
      | "analytics"
      | "menu"
      | "logo"
      | "more"
      | "close"
      | "logout";
  color?: string;
};

export default function Icon({ name, color }: IconProps) {
  const icons = {
    dashboard: LayoutDashboard,
    wallet: Wallet,
    transactions: ArrowDownLeft,
    planning: SlidersHorizontal,
    settings: Settings,
    goals: Target,
    analytics:  TrendingUp,
    menu: Menu,
    logo: Leaf,
    more: Ellipsis,
    close: X,
    logout: LogOut
  };

  const IconComponent = icons[name];

  return <IconComponent className={`w-4 h-4 ${color ?? "text-gray-500"}`}/>;
}