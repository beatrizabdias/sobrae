type PlanProgressiveItemProps = {
  number: number;
  name: string;
  targetDate: string;
  progress: number;
  savedAmount: number;
  remainingAmount: number;
};

export default function PlanProgressiveItem({
  number,
  name,
  targetDate,
  progress,
  savedAmount,
  remainingAmount,
}: PlanProgressiveItemProps) {
  return (
    <article className="flex w-full gap-5 justify-center text-[10px]">
      <div className="
      size-8 shrink-0
      border rounded-full border-gray-500
      flex items-center justify-center">
        <p>{number}</p>
      </div>

      <div className="flex flex-col flex-1 gap-1">
        <h3 className="font-semibold">{name}</h3>
        <p className="text-gray-500">{`Alvo · ${targetDate}`}</p>
        <div className="flex items-center gap-3">
          <div
            role="progressbar"
            aria-label={`Progresso de ${name}`}
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200"
          >
            <div
              className="h-full rounded-full bg-green-700"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="font-semibold text-green-700">
            {progress}%
          </span>
        </div>
        <div className="flex gap-10 justify-between">
          <p>R$ {savedAmount},00</p>
          <p>R$ {remainingAmount},00</p>
        </div>
      </div>
    </article>
  );
}