import {LayoutDashboard, Wallet, ArrowDownLeft, ArrowUpRight,
        SlidersHorizontal, Settings, Target, Plus, Trash2, Pencil,
        TrendingUp, Menu, Leaf,  Ellipsis, X , LogOut , Search} from "lucide-react";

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
      | "logout"
      | "income"
      | "expense"
      | "add"
      | "search"
      | "pencil"
      | "trash";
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
    logout: LogOut,
    income: ArrowDownLeft,
    expense: ArrowUpRight,
    add: Plus,
    search: Search,
    pencil: Pencil,
    trash: Trash2,
  };

  const IconComponent = icons[name];

  return <IconComponent className={`w-4 h-4 ${color ?? "text-gray-500"}`}/>;
}