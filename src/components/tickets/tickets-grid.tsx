import { getTickets } from "@/utils/service";
import React, { FC } from "react";
import TicketCard from "./ticket-card";

const TicketsGrid: FC = async () => {
  // await new Promise((res) => setTimeout(res, 10000));

  const { tickets } = await getTickets();

  // ticket'ların benzersiz kategorilerinden oluşan bir dizi oluştur
  const categories = [...new Set(tickets?.map((ticket) => ticket.category))];

  console.log(categories);

  return (
    <div className="text-white">
      {categories.map((category, key) => {
        const categoryTickets = tickets
          ?.filter((ticket) => ticket.category === category)
          .sort(
            (b, a) =>
              new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          );

        console.log(categoryTickets);

        return (
          <div key={key} className="mb-8">
            <div className="flex mb-4 items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-100 flex items-center gap-2">
                <div className="w-1 h-6 bg-blue-500 rounded-full" />
                {category}
              </h2>

              <span className="bg-blue-600/20 text-sm py-1 px-2 rounded-md">
                {categoryTickets.length} tickets
              </span>
            </div>

            <div className="grid md:grid-cols lg:grid-cols-3 gap-3">
              {categoryTickets.map((ticket) => (
                <TicketCard ticket={ticket} key={ticket._id} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TicketsGrid;
