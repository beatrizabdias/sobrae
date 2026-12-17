import { ChevronDown } from "lucide-react";
import Button from "../ui/Button";
import Icon from "../ui/Icon";

export default function TransactionsFilters() {
  return (
    <section
      aria-labelledby="transactions-filters-heading"
      className="mt-6 pb-8"
    >
      <h2 id="transactions-filters-heading" className="sr-only">
        Filtros de lançamentos
      </h2>

      <fieldset
        disabled
        className="
          grid grid-cols-2 gap-2
          md:flex md:px-5"
      >
        <legend className="sr-only">
          Filtros indisponíveis nesta versão
        </legend>

        <div className="relative col-span-2 flex-3">
          <label htmlFor="transaction-search" className="sr-only">
            Buscar lançamento
          </label>
          <span
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2"
          >
            <Icon name="search" color="text-gray-400" />
          </span>
          <input
            id="transaction-search"
            type="text"
            placeholder="Buscar lançamento"
            className="
              w-full h-10
              border border-gray-300
              pl-9 pr-4 text-xs
              disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        <div className="relative text-gray-600">
          <label htmlFor="transaction-type" className="sr-only">
            Tipo
          </label>
          <select
            id="transaction-type"
            name="type"
            defaultValue=""
            className="appearance-none flex-1 w-full h-10 border border-gray-300 bg-white px-3 text-xs pl-6 pr-6 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="" disabled>
              Todas
            </option>
            <option value="income">Entrada</option>
            <option value="expense">Saída</option>
          </select>
          <ChevronDown
            aria-hidden="true"
            className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
            size={16}
          />
        </div>

        <div className="relative text-gray-600">
          <label htmlFor="transaction-category" className="sr-only">
            Categoria
          </label>
          <select
            id="transaction-category"
            name="category"
            defaultValue=""
            className="appearance-none flex-1 w-full h-10 border border-gray-300 bg-white px-3 text-xs disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="" disabled>
              Todas
            </option>
            <option value="food">Alimentação</option>
            <option value="health">Saúde</option>
            <option value="home">Casa</option>
            <option value="transport">Transporte</option>
          </select>
          <ChevronDown
            aria-hidden="true"
            className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
            size={16}
          />
        </div>

        <div>
          <label htmlFor="transaction-month" className="sr-only">
            Mês
          </label>
          <input
            id="transaction-month"
            name="month"
            type="month"
            defaultValue="2026-12"
            className="flex-1 w-full h-10 border border-gray-300 bg-white px-3 text-xs text-gray-600 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        <Button
          type="button"
          ariaLabel="Filtrar lançamentos"
          disabled
          className="flex-1 w-full h-10 rounded-lg border border-gray-300 flex gap-2 justify-center items-center bg-gray-300 hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="text-xs font-bold text-black tracking-wider">
            Filtrar
          </span>
        </Button>
      </fieldset>
    </section>
  );
}