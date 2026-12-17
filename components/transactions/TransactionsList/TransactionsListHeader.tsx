export default function TransactionsListHeader() {
  return (
    <>
      <div className="
        grid min-w-0 w-full grid-cols-[minmax(0,1fr)_auto]
        items-center gap-3 py-4 text-xs text-gray-500
        md:hidden">
        <span>Lançamento</span>
        <span>Data / valor</span>
      </div>

      <div className="
        hidden min-w-0 w-full
        md:grid md:grid-cols-[minmax(0,2fr)_100px_140px_70px]
        md:items-center md:gap-3
        py-5 text-xs text-gray-500">
        <span>Descrição</span>
        <span>Data</span>
        <span>Valor</span>
        <span aria-hidden="true"></span>
      </div>
    </>
  );
}