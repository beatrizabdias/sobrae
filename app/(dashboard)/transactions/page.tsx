import TransactionsHeader from "@/components/transactions/TransactionsHeader";
import TransactionsSummary from "@/components/transactions/TransactionsSummary";
import TransactionsFilters from "@/components/transactions/TransactionsFilters";
import TransactionsList from "@/components/transactions/TransactionsList/TransactionsList";

export default function TransactionsPage() {
  return (
    <main className="px-6 mb-5">
      <div
        className="relative w-full after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-gray-200"
      >
        <TransactionsHeader />
      </div>
      <div
        className="relative w-full after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-gray-200"
      >
        <TransactionsSummary />
      </div>
      <div
        className="relative w-full after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-gray-200"
      >
        <TransactionsFilters />
      </div>
      <TransactionsList />
    </main>
  );
}