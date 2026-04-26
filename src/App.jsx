import { salesData } from "./data/salesData";
import KpiCard from "./components/KpiCard";
import SalesLineChart from "./components/SalesLineChart";
import CustomerTypePieChart from "./components/CustomerTypePieChart";
import TopCustomersBarChart from "./components/TopCustomersBarChart";
import {
  getTotalSales,
  getOrderCount,
  getCustomerRatio,
  formatCurrency,
  getMonthOverMonthGrowth,
  getMonthlySales,
  getCustomerTypeSales,
  getTopCustomers,
} from "./utils/salesCalculations";

function App() {
  const totalSales = getTotalSales(salesData);
  const orderCount = getOrderCount(salesData);
  const ratio = getCustomerRatio(salesData);
  const monthlyData = getMonthlySales(salesData);
  const pieData = getCustomerTypeSales(salesData);
  const topCustomers = getTopCustomers(salesData);

  const currentMonth = "2026-06";
  const previousMonth = "2026-05";

  const growth = getMonthOverMonthGrowth(
    salesData,
    currentMonth,
    previousMonth
  );

  const growthLabel =
    growth > 0
      ? `▲ +${growth}%`
      : growth < 0
      ? `▼ ${growth}%`
      : "± 0%";

  return (
    <div className="max-w-6xl mx-auto p-10 space-y-6 bg-gray-50 min-h-screen">
      {/* タイトル */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Sales Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          売上・顧客構成・成長率を可視化した営業戦略ダッシュボード
        </p>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="総売上"
          value={formatCurrency(totalSales)}
          subText="全期間"
        />

        <KpiCard
          title="前月比"
          value={growthLabel}
          valueColor={growth >= 0 ? "text-emerald-600" : "text-red-500"}
          subText="2026-06 / 2026-05"
        />

        <KpiCard
          title="受注件数"
          value={`${orderCount}件`}
          subText="全期間"
        />

        <KpiCard
          title="新規 / 既存"
          value={`${ratio.new}% / ${ratio.existing}%`}
          subText="件数ベース"
        />
      </div>

      {/* トレンド */}
      <div>
        <h2 className="text-lg font-semibold text-gray-700 mb-2">
          トレンド
        </h2>
        <SalesLineChart data={monthlyData} />
      </div>

      {/* 構成 / 重要顧客 */}
      <div>
        <h2 className="text-lg font-semibold text-gray-700 mb-2">
          構成 / 重要顧客
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <CustomerTypePieChart data={pieData} />
          <TopCustomersBarChart data={topCustomers} />
        </div>
      </div>
    </div>
  );
}

export default App;