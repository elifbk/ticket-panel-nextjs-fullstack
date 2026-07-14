"use client";
import { deleteTicket } from "@/utils/service";
import { Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { FC } from "react";

interface Props {
  id: string;
}

const DeleteButton: FC<Props> = ({ id }) => {
  const router = useRouter();

  const handleDelete = () => {
    // kullanıcıdan onay
    if (!confirm("Silmek istediğinizden emin misiniz ?")) return;

    // silmek için api isteği at
    deleteTicket(id)
      // silinen elemanın arayüzden ayrılması için bileşeni yenile
      .then(() => router.refresh());
  };

  return (
    <button
      onClick={handleDelete}
      className="text-red-500 hover:text-red-700 transition"
    >
      <Trash className="size-4" />
    </button>
  );
};

export default DeleteButton;
