"use server"
import Ticket from "@/app/api/models/ticket"
import connectMongo from "./connect-mongo"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache";



// bu fonksiyon sadece server tarafında çalışacak

// server action: içerisinde doğrudan veritabanı sorguları yapabildiğimiz server fonksiyonları
// action fonksiyonu sadece formData parametresi alıyor. id değerini formData'ya verdik
export async function createTicketAction(formData: FormData) {
    // eğer düzenleme modunda ise formdaki id değerini alırız
    const id = formData.get("id")

    // form içerisinden gerekli verileri al
    const rawData = {
        title: formData.get("title"),
        description: formData.get("description"),
        category: formData.get("category"),
        priority: formData.get("priority"),
        progress: formData.get("progress"),
        status: formData.get("status"),
    }

    // veritabanına doğrudan erişim
    await connectMongo()

    id ? // düzenleme modundaysak
        await Ticket.findByIdAndUpdate(id, rawData)
        : // oluşturma modundaysak
        await Ticket.create(rawData)

    revalidatePath("/");
    revalidatePath("/tickets");

    // ticket sayfasına yönlendir
    redirect("/tickets")


}


// api isteği at (opsiyon 1)
// fetch("/tickets", { method: "POST" })