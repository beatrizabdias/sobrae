import type { ComponentProps } from "react";
import Icon from "@/components/ui/Icon";

export type Transaction = {
  id: number;
  title: string;
  category: string;
  paymentMethod: string;
  date: string;
  dateTime: string;
  amount: number;
  type: "income" | "expense";
  icon: ComponentProps<typeof Icon>["name"];
};

export const transactions: Transaction[] = [
  {
    id: 1,
    title: "Salário",
    category: "Salário",
    paymentMethod: "Conta principal",
    date: "15/12/2026",
    dateTime: "2026-12-15",
    amount: 3500,
    type: "income",
    icon: "income",
  },
  {
    id: 2,
    title: "Supermercado",
    category: "Alimentação",
    paymentMethod: "Cartão de crédito",
    date: "14/12/2026",
    dateTime: "2026-12-14",
    amount: 250.5,
    type: "expense",
    icon: "wallet",
  },
  {
    id: 3,
    title: "Conta de luz",
    category: "Casa",
    paymentMethod: "Conta principal",
    date: "12/12/2026",
    dateTime: "2026-12-12",
    amount: 180,
    type: "expense",
    icon: "expense",
  },
];
