import BalanceCard from "@/components/dashboard/BalanceCard";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import FinancialChart from "@/components/dashboard/FinancialChart";
import FinancialSummary from "@/components/dashboard/FinancialSummary";
import PlansInMotion from "@/components/dashboard/PlansInMotion/PlansInMotion";
import RecentTransactions from "@/components/dashboard/RecentTransactions/RecentTransactions";

export default function DashboardPage() {
  return (
    <div className="mb-10 flex w-full flex-col gap-10 px-3 md:px-8">
      <DashboardHeader/>
      <div className="flex flex-col gap-0">
        <BalanceCard/>
        <FinancialSummary/>
      </div>
      <FinancialChart/>
      <div className="flex flex-col gap-7 xl:flex-row xl:gap-5">
        <div className="min-w-0 flex-1">
          <RecentTransactions />
        </div>

        <div className="min-w-0 flex-1">
          <PlansInMotion />
        </div>
      </div>
    </div>
  )
}