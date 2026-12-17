import Button from "../ui/Button";
import Icon from "../ui/Icon";

export default function TransactionsHeader() {
  return (
    <header className="
      flex flex-col min-[481px]:flex-row gap-6
      justify-center items-start md:justify-between
      w-full pt-10 pb-6">
      <div className="flex flex-col gap-1 shrink-0">
        <h1 className="text-3xl font-semibold">Lançamentos</h1>
        <p className="text-xs text-gray-500">Tudo que entrou e saiu, no seu tempo.</p>
      </div>
      <Button
      type="button"
      ariaLabel="Novo lançamento"
      disabled
      className="
      w-full md:max-w-35 h-10 rounded-lg
      border border-gray-300
      flex gap-2 justify-center items-center
      bg-green-800 hover:bg-green-150
      disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Icon name="add" color="text-white" />
        <span className="text-[9px] font-semibold text-white">Novo lançamento</span>
      </Button>
    </header>
  );
}