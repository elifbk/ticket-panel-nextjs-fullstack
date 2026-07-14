import DashboardValue from "@/components/home/dashboard-value";
import DoughnutChart from "@/components/home/doughnut-chart";
import { getStatistics } from "@/utils/service";
import { BarChart3, PieChart, TrendingUp } from "lucide-react";
import React, { FC } from "react";

const Page: FC = async () => {
  const data = await getStatistics();

  return (
    <div className="h-full p-2 md:p-6 flex flex-col gap-8 ">
      <div>
        <h1 className="text-3xl font-bold text-gray-100 mb-2">Dashboard</h1>
        <p className="text-gray-400">
          Overview and analysis of our ticket management system.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        <div className="grid lg:grid-cols-2 gap-5">
          <div>
            <h2 className="text-gray-100 font-semibold mb-2 text-lg">
              Category Distribution
            </h2>
            <DoughnutChart values={data.ticketsByCategory} />
          </div>

          <div>
            <h2 className="text-gray-100 font-semibold mb-2 text-lg">
              Status Distribution
            </h2>
            <DoughnutChart values={data.ticketsByStatus} />
          </div>
        </div>

        <div>
          <h2 className="text-gray-100 font-semibold mb-2 text-lg">
            Ticket Trends
          </h2>

          <div className="grid md:grid-cols-3 gap-5 pb-10">
            <DashboardValue
              icon={<TrendingUp className="text-green-500" />}
              label="Today"
              value={data.ticketsCreatedToday}
            />

            <DashboardValue
              icon={<BarChart3 className="text-blue-500" />}
              label="Last 7 Days"
              value={data.ticketsCreatedLast7Days}
            />

            <DashboardValue
              icon={<PieChart className="text-purple-500" />}
              label="This Year"
              value={data.ticketsCreatedThisYear}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
