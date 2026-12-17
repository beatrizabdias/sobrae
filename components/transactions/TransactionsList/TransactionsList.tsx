import TransactionItem from "@/components/transactions/TransactionItem";
import TransactionsListHeader from "./TransactionsListHeader";

const transactions = [
  {
    id: 1,
    title: "Salário",
    category: "Salário",
    paymentMethod: "Conta principal",
    date: "15/12/2026",
    amount: 3500,
    type: "income" as const,
    icon: "income" as const,
  },
  {
    id: 2,
    title: "Supermercado",
    category: "Alimentação",
    paymentMethod: "Cartão de crédito",
    date: "14/12/2026",
    amount: 250.5,
    type: "expense" as const,
    icon: "wallet" as const,
  },
  {
    id: 3,
    title: "Conta de luz",
    category: "Casa",
    paymentMethod: "Conta principal",
    date: "12/12/2026",
    amount: 180,
    type: "expense" as const,
    icon: "expense" as const,
  },
];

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