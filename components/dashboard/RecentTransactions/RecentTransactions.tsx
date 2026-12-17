
import Link from "next/link";
import TransactionItem from "@/components/transactions/TransactionItem";
import { transactions } from "@/components/transactions/transactions.mock";

export default function RecentTransactions() {
  return (
    <section className="flex flex-col">
      <header className="mb-5 flex items-center justify-between">
        <h2 className="font-semibold">O que aconteceu</h2>

        <Link href="/transactions" className="text-sm text-green-700">
          Ver todas →
        </Link>
      </header>

      <ul>
        {transactions.slice(0, 3).map((transaction) => (
          <li key={transaction.id}>
            <TransactionItem
              title={transaction.title}
              category={transaction.category}
              paymentMethod={transaction.paymentMethod}
              date={transaction.date}
              dateTime={transaction.dateTime}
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
