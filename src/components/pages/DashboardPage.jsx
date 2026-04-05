import SummaryCards from '../dashboard/SummaryCards';
import BalanceTrendChart from '../dashboard/BalanceTrendChart';
import SpendingBreakdownChart from '../dashboard/SpendingBreakdownChart';

export default function DashboardPage() {
  return (
    <div>
      <SummaryCards />
      <div className="charts-row">
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>
    </div>
  );
}