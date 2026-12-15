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
};

export default function TransactionItem({
  title,
  category,
  paymentMethod,
  date,
  amount,
  type,
  icon,
}: TransactionItemProps) {

  const isIncome = type === "income";

  const formattedAmount = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(amount);

  return (
    <article className="
      w-full
      grid grid-cols-[1fr_auto]
      md:grid-cols-[minmax(0,1fr)_100px_140px]
      items-center gap-3
      border-b border-gray-200 py-4">

      <div className="flex items-center gap-3">
        <div className={`
          flex size-9
          items-center justify-center ${
            isIncome
              ? "bg-green-50 text-green-600"
              :"bg-red-50 text-red-600"}`}
        >
          <Icon name={icon} />
        </div>

        <div className="flex flex-col text-xs gap-1">
          <h3>{title}</h3>
          <p className="text-gray-500 text-[9px]">{category} · {paymentMethod}</p>
        </div>
      </div>

      <div className="
        flex flex-col items-end gap-1
          md:contents">
        <time className="text-xs text-gray-400 whitespace-nowrap md:text-left">{date}</time>

        <strong className={`${isIncome ? "text-green-700" : "text-gray-900"} text-xs`}>
          {isIncome ? "+" : "-"} {formattedAmount}
        </strong>
      </div>

    </article>
  );
}