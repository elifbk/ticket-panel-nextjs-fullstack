import Form from "@/components/form";
import { Ticket } from "@/types";
import { getTicketById } from "@/utils/service";
import React, { FC } from "react";

interface Props {
  params: Promise<{
    mode: string;
  }>;
}

const Page: FC<Props> = async ({ params }) => {
  // url'deki parametreye eriş
  const { mode } = await params;

  // aldığımız parametreye göre formun hangi modda çalışacağını belirle
  const isEditMode = mode !== "add" ? true : false;

  // güncellenecek eleman
  let editItem: Ticket | null = null;

  // eğer güncelleme modundaysa güncellenecek ticket' al
  if (isEditMode) {
    editItem = (await getTicketById(mode)).ticket;
  }

  return (
    <div className="flex flex-col gap-3">
      <h1 className="font-bold text-2xl text-zinc-500">
        {isEditMode ? "Update the ticket" : "Create a ticket"}
      </h1>

      <Form isEditMode={isEditMode} editItem={editItem} />
    </div>
  );
};

export default Page;
