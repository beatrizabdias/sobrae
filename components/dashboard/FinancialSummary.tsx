import Button from "../ui/Button";
import Icon from "../ui/Icon";
import { transactions } from "../transactions/transactions.mock";

export default function FinancialSummary() {
  const incomeTransactions = transactions.filter(
    (transaction) => transaction.type === "income",
  );
  const expenseTransactions = transactions.filter(
    (transaction) => transaction.type === "expense",
  );
  const income = incomeTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );
  const expenses = expenseTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );
  const saved = income - expenses;
  const savedPercentage = income > 0 ? (saved / income) * 100 : 0;
  const currency = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <div className="grid grid-cols-2 border-b border-b-gray-300 lg:grid-cols-4">
      <div className="flex flex-col flex-1 gap-2 border-r border-b border-gray-300 py-6 pl-3 justify-center lg:border-b-0">
        <p className="text-[9px] tracking-wider">ENTROU ESTE MêS</p>
        <p className="text-xs font-bold">{currency.format(income)}</p>
        <div className="flex items-center">
          <Icon name="income"></Icon>
          <p className="text-[9px]">
            de {incomeTransactions.length} {incomeTransactions.length === 1 ? "fonte" : "fontes"}
          </p>
        </div>
      </div>
      <div className="flex flex-col flex-1 gap-2 border-b border-gray-300 py-6 pl-3 justify-center lg:border-b-0 lg:border-r">
        <p className="text-[9px] tracking-wider">SAIU ESTE MêS</p>
        <p className="text-xs font-bold">{currency.format(expenses)}</p>
        <div className="flex items-center">
          <Icon name="expense"></Icon>
          <p className="text-[9px]">{expenseTransactions.length} lançamentos</p>
        </div>
      </div>
      <div className="flex flex-col flex-1 gap-2 border-r border-gray-300 py-6 pl-3 justify-center">
        <p className="text-[9px] tracking-wider">VOCÊ GUARDOU</p>
        <p className="text-xs font-bold">{currency.format(saved)}</p>
        <p className="text-[9px]">
          {savedPercentage.toFixed(1).replace(".", ",")}% da sua renda
        </p>
      </div>
      <div className="flex-1 flex flex-col justify-center items-end">
        <Button
        type="button"
        ariaLabel="Abrir Novo Lançamento"
        className="
        max-w-40 h-10 lg:w-40 rounded-lg
        border border-gray-300
        flex gap-2 justify-center items-center
        p-2 m-2
        hover:bg-green-50"
        >
          <Icon name="add" color="text-green-900"></Icon>
          <p className="text-[9px] font-semibold text-green-900">Novo lançamento</p>
        </Button>
      </div>
    </div>
  );
}