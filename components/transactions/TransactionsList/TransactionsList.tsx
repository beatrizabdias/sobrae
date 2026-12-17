import TransactionItem from "@/components/transactions/TransactionItem";
import { transactions } from "@/components/transactions/transactions.mock";
import TransactionsListHeader from "./TransactionsListHeader";

export default function TransactionsList() {
  return (
    <section aria-labelledby="transactions-list-heading">
      <h2 id="transactions-list-heading" className="sr-only">
        Lançamentos
      </h2>
      <TransactionsListHeader />

      <ul>
        {transactions.map((transaction) => (
          <li key={transaction.id}>
            <TransactionItem {...transaction} />
          </li>
        ))}
      </ul>
    </section>
  );
}