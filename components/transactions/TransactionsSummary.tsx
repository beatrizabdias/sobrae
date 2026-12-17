export default function TransactionsSummary() {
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
          <dd className="font-semibold tracking-wider">7 lançamentos</dd>
        </div>
        <div className="flex flex-col items-start">
          <dt className="mb-1 text-gray-600">Entradas</dt>
          <dd className="font-semibold tracking-wider text-green-800">
            R$ 8.750,00
          </dd>
        </div>
        <div className="flex flex-col items-start">
          <dt className="mb-1 text-gray-600">Saídas</dt>
          <dd className="font-semibold tracking-wider">- R$ 4.469,50</dd>
        </div>
      </dl>
    </section>
  );
}