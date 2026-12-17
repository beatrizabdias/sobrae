import { transactions } from "../transactions/transactions.mock";

export default function BalanceCard() {
  const income = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);
  const expenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);
  const balance = income - expenses;
  const currency = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <div className="
        w-full min-h-50
        bg-gray-50
        rounded-lg
        border border-gray-200
        border-l-4 border-l-green-700
        flex flex-col justify-between
        px-5 py-6">
      <p className=
        "text-[10px] text-gray-500 [word-spacing:4px]"
      >
      SALDO DO MÊS · DEZEMBRO DE 2026
      </p>
      <h2 className="
      text-xl md:text-3xl
      font-semibold
      w-full md:max-w-95"
      >
      Você tem
      <span className="text-green-800 font-bold"> {currency.format(balance)} </span>
      sobrando.
      </h2>
      <p className="
      text-[10px]"
      >
      <span className="text-green-800 [word-spacing:5px]">8,4% </span>vs. mês passado
      </p>
    </div>
  );
}