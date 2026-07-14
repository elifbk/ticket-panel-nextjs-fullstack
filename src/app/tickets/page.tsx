import TicketsGrid from "@/components/tickets/tickets-grid";
import React, { FC, Suspense } from "react";
import Loading from "./loading";

const Page: FC = () => {
  return (
    <div>
      <div>
        <h1 className="text-2xl text-gray-100 font-bold mb-2">Tickets</h1>

        <p className="text-gray-400 mb-8">
          View and manage all tickets by category.
        </p>
      </div>

      {/*
       * Normalde loader bütün sayfa içeriğinin yerine ekrana basılır
       * Eğer loader'ın sayfa içerisinde ekrana geleceği konumu ayarlamak istersek bu yöntemi kullanırız
       */}

      <Suspense fallback={<Loading />}>
        <TicketsGrid />
      </Suspense>
    </div>
  );
};

export default Page;
