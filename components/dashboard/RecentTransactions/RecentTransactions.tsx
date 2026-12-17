
import type { ComponentProps } from "react";
import Icon from "@/components/ui/Icon";
import TransactionItem from "@/components/transactions/TransactionItem";

type Transaction = {
  id: number;
  title: string;
  category: string;
  paymentMethod: string;
  date: string;
  amount: number;
  type: "income" | "expense";
  icon: ComponentProps<typeof Icon>["name"];
};

const transactions: Transaction[] = [
  {
    id: 1,
    title: "Salário mensal",
    category: "Salário",
    paymentMethod: "Conta principal",
    date: "25 de nov.",
    amount: 7800,
    type: "income",
    icon: "wallet",
  },
  {
    id: 2,
    title: "Mercado Natural",
    category: "Alimentação",
    paymentMethod: "Cartão Inter",
    date: "24 de nov.",
    amount: 286.4,
    type: "expense",
    icon: "transactions",
  },
  {
    id: 3,
    title: "Aluguel",
    category: "Moradia",
    paymentMethod: "Pix",
    date: "22 de nov.",
    amount: 1850,
    type: "expense",
    icon: "wallet",
  },
  {
    id: 4,
    title: "Projeto freelance",
    category: "Freelance",
    paymentMethod: "Pix",
    date: "21 de nov.",
    amount: 950,
    type: "income",
    icon: "transactions",
  },
];

export default function RecentTransactions() {
  return (
    <section className="flex flex-col">
      <header className="mb-5 flex items-center justify-between">
        <h2 className="font-semibold">O que aconteceu</h2>

        <span
          aria-disabled="true"
          className="cursor-not-allowed text-sm text-gray-400"
        >
          Ver todas →
        </span>
      </header>

      <ul>
        {transactions.map((transaction) => (
          <li key={transaction.id}>
            <TransactionItem
              title={transaction.title}
              category={transaction.category}
              paymentMethod={transaction.paymentMethod}
              date={transaction.date}
              amount={transaction.amount}
              type={transaction.type}
              icon={transaction.icon}
              showActions={false}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
