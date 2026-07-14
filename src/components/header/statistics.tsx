import { getStatistics } from "@/utils/service";
import React, { FC } from "react";

const Statistics: FC = async () => {
  const { totalTickets, ticketsByStatus, averagePriority } =
    await getStatistics();
  return (
    <div className="py-4 grid grid-cols-2 md:grid-cols-4 gap-4 px-6 bg-zinc-900 border-zinc-800 text-white">
      <div className="bg-blue-900/20 text-blue-400 p-3 rounded-lg">
        <p className="text-2xl font-bold">{totalTickets || 0}</p>
        <p className="text-xs text-blue-400/70">Active Ticket</p>
      </div>

      <div className="bg-green-900/20 text-green-400 p-3 rounded-lg">
        <p className="text-2xl font-bold">{ticketsByStatus?.Resolved || 0}</p>
        <p className="text-xs text-green-400/70">Resolved</p>
      </div>

      <div className="bg-yellow-900/20 text-yellow-400 p-3 rounded-lg max-lg:hidden">
        <p className="text-2xl font-bold">{ticketsByStatus?.Pending || 0}</p>
        <p className="text-xs text-yellow-400/70">Pending</p>
      </div>

      <div className="bg-purple-900/20 text-purple-400 p-3 rounded-lg max-lg:hidden">
        <p className="text-2xl font-bold">{averagePriority || 0}</p>
        <p className="text-xs text-purple-400/70">Medium Priority</p>
      </div>
    </div>
  );
};

export default Statistics;
