import { transactions } from "./transactions.mock";

export default function TransactionsSummary() {
  const income = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const currency = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <section aria-labelledby="transactions-summary-heading" className="
      w-full content-center
      py-7">
      <h2 id="transactions-summary-heading" className="sr-only">
        Resumo de lançamentos
      </h2>
      <dl className="
        grid grid-cols-2 gap-y-4
        text-xs
        md:flex md:justify-start md:gap-35">
        <div className="flex flex-col items-start">
          <dt className="mb-1 text-gray-600">Neste mês</dt>
          <dd className="font-semibold tracking-wider">
            {transactions.length} lançamentos
          </dd>
        </div>
        <div className="flex flex-col items-start">
          <dt className="mb-1 text-gray-600">Entradas</dt>
          <dd className="font-semibold tracking-wider text-green-800">
            {currency.format(income)}
          </dd>
        </div>
        <div className="flex flex-col items-start">
          <dt className="mb-1 text-gray-600">Saídas</dt>
          <dd className="font-semibold tracking-wider">
            - {currency.format(expenses)}
          </dd>
        </div>
      </dl>
    </section>
  );
}