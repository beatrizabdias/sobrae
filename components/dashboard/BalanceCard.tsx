export default function BalanceCard() {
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
      <span className="text-green-800 font-bold"> R$ 4.250,00 </span>sobrando.
      </h2>
      <p className="
      text-[10px]"
      >
      <span className="text-green-800 [word-spacing:5px]">8,4% </span>vs. mês passado
      </p>
    </div>
  );
}