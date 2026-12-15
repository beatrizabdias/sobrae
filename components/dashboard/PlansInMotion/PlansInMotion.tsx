import Link from "next/link";
import PlanProgressiveItem from "./PlanProgressItem";

type Plan = {
  id: number;
  number: number;
  name: string;
  targetDate: string;
  progress: number;
  savedAmount: number;
  remainingAmount: number;
};

const plans: Plan[] = [
  {
    id: 1,
    number: 1,
    name: "Reserva de emergência",
    targetDate: "Dez. 2026",
    progress: 69,
    savedAmount: 12400,
    remainingAmount: 5600,
  },
  {
    id: 2,
    number: 2,
    name: "Viagem para Europa",
    targetDate: "Jun. 2027",
    progress: 35,
    savedAmount: 3500,
    remainingAmount: 6500,
  },
];

export default function PlansInMotion() {
  return (
    <section className="w-full flex flex-col gap-8">
      <div className="flex justify-between">
        <h2 className="font-semibold">Planos em Movimento</h2>

        <Link
          href="/planning"
          className="text-sm text-green-700"
        >
          Ver planos →
        </Link>
      </div>

      {plans.map((plan) => (
        <PlanProgressiveItem
          key={plan.id}
          number={plan.number}
          name={plan.name}
          targetDate={plan.targetDate}
          progress={plan.progress}
          savedAmount={plan.savedAmount}
          remainingAmount={plan.remainingAmount}
        />
      ))}
    </section>
  );
}