import { Ticket } from "@/types";
import React, { FC } from "react";
import PriorityBadge from "./priority-badge";
import DeleteButton from "./delete-button";
import Link from "next/link";
import { Calendar } from "lucide-react";
import StatusBadge from "./status-badge";
import { dateFormat } from "@/utils/constants";
import ProgressBar from "./progress-bar";

interface Props {
  ticket: Ticket;
}

const TicketCard: FC<Props> = ({ ticket }) => {
  // ticket son 24 saatte mi oluşturuldu
  const isRecent =
    new Date(ticket.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000);

  // tarih formatla
  const createdAt = new Date(ticket.createdAt).toLocaleDateString(
    "en",
    dateFormat
  );

  const updatedAt = new Date(ticket.updatedAt).toLocaleDateString(
    "en",
    dateFormat
  );

  return (
    <div className="group bg-zinc-800 rounded-xl shadow-sm hover:shadow-md shadow-zinc-900/20 transition border border-zinc-700 hover:border-zinc-600 overflow-hidden">
      <div className="p-4  pb-3">
        {/* header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <PriorityBadge priority={ticket.priority} />
            {isRecent && (
              <div className="bg-green-100 text-green-800 px-2 text-xs py-1 rounded-full">
                New
              </div>
            )}
          </div>

          <div className="opacity-0 group-hover:opacity-100 transition">
            <DeleteButton id={ticket._id} />
          </div>
        </div>

        {/* content */}
        <Link href={`/ticket/${ticket._id}`} className="block">
          <h3 className="font-semibold text-gray-100 mb-2 line-clamp-1 group-hover:text-blue-400 trasition">
            {ticket.title}
          </h3>
          <p className="text-gray-300 text-sm line-clamp-2 mb-3">
            {ticket.description}
          </p>
        </Link>

        {/* category */}
        <div className="mb-3">
          <span className="bg-gray-700 text-gray-400 text-xs px-2 py-1 rounded-md">
            {ticket.category}
          </span>
        </div>

        {/*  progress */}
        <div className="mb-3">
          <ProgressBar progress={ticket.progress} />
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-zinc-800/50 border-t border-zinc-700">
        <div className="flex items-center justify-between">
          {/* date */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Calendar className="size-3" />
              <span>Created At: {createdAt}</span>
            </div>

            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Calendar className="size-3" />
              <span>Updated At: {updatedAt}</span>
            </div>
          </div>

          {/* status */}
          <StatusBadge status={ticket.status} />
        </div>
      </div>
    </div>
  );
};

export default TicketCard;
