import { statusColors } from "@/utils/constants";
import React, { FC } from "react";

interface Props {
  status: "Pending" | "In Progress" | "Resolved";
}

const StatusBadge: FC<Props> = ({ status }) => {
  const color = statusColors[status];

  return (
    <div className={`text-white px-3 py-1 text-xs rounded-full ${color}`}>
      {status}
    </div>
  );
};

export default StatusBadge;
