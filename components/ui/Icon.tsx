import {LayoutDashboard, Wallet, ArrowDownLeft, 
        SlidersHorizontal, Settings, Target, 
        TrendingUp, Menu, Leaf,  Ellipsis, X } from "lucide-react";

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
      | "close";
  cor?: string;
};

export default function Icon({ name, cor }: IconProps) {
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
    close: X
  };

  const IconComponent = icons[name];

  return <IconComponent className={`w-4 h-4 ${cor ?? "text-gray-500"}`}/>;
}