import Icon from "@/components/ui/Icon";
import type { ComponentProps } from "react";

type TransactionItemProps = {
  title: string;
  category: string;
  paymentMethod: string;
  date: string;
  amount: number;
  type: "income" | "expense";
  icon: ComponentProps<typeof Icon>["name"];
  dateTime?: string;
  showActions?: boolean;
};

export default function TransactionItem({
  title,
  category,
  paymentMethod,
  date,
  amount,
  type,
  icon,
  dateTime,
  showActions = true,
}: TransactionItemProps) {

  const isIncome = type === "income";

  const formattedAmount = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(amount);

  return (
    <article className={`w-full grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-gray-200 py-4 ${
      showActions
        ? "md:grid-cols-[minmax(0,2fr)_100px_140px_70px]"
        : "md:grid-cols-[minmax(0,1fr)_100px_140px]"
    }`}>

      <div className="flex items-center gap-3 min-w-0">
        <div aria-hidden="true" className={`
          flex size-9
          items-center justify-center ${
            isIncome
              ? "bg-green-50 text-green-600"
              :"bg-red-50 text-red-600"}`}
        >
          <Icon name={icon} />
        </div>

        <div className="flex min-w-0 flex-col gap-1 text-xs">
          <h3>
            <span className="sr-only">Lançamento: </span>
            {title}
          </h3>
          <p className="text-gray-500 text-[9px]">
            <span className="sr-only">Categoria: </span>
            {category}
            {" · "}
            <span className="sr-only">Método de pagamento: </span>
            {paymentMethod}
          </p>
        </div>
      </div>

      <div className="
        flex flex-col items-end gap-1
          md:contents">
        <time
          dateTime={dateTime}
          className="text-xs text-gray-400 whitespace-nowrap md:text-left"
        >
          <span className="sr-only">Data: </span>
          {date}
        </time>

        <strong className={`${isIncome ? "text-green-700" : "text-gray-900"} text-xs`}>
          <span className="sr-only">Valor: </span>
          {isIncome ? "+" : "-"} {formattedAmount}
        </strong>
      </div>

      {showActions && (
        <div className="col-span-2 flex justify-end gap-3 md:col-span-1">
          <button
            type="button"
            aria-label={`Editar lançamento: ${title}`}
            title="Edição indisponível nesta versão"
            disabled
            className="cursor-not-allowed opacity-50"
          >
            <Icon name="pencil" color="text-gray-400 hover:text-green-700" />
          </button>

          <button
            type="button"
            aria-label={`Excluir lançamento: ${title}`}
            title="Exclusão indisponível nesta versão"
            disabled
            className="cursor-not-allowed opacity-50"
          >
            <Icon name="trash" color="text-gray-400 hover:text-red-600" />
          </button>
        </div>
      )}

    </article>
  );
}