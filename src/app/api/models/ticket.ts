import mongoose, { Schema } from "mongoose"

// veri tipi tanımla
export interface ITicket {
    title: string,
    description: string,
    category: "Software Issue" | "Hardware Issue" | "Connectivity Issue" | "Other",
    priority: number,
    progress: number,
    status: "Pending" | "In Progress" | "Resolved"
}

// ticket verisi için şema
const ticketSchema = new Schema<ITicket>({
    title: {
        type: String,
        required: [true, "Title is required"]
    },
    description: {
        type: String,
        required: [true, "Description is required"]
    },
    category: {
        type: String,
        required: [true, "Category is required"],
        enum: ["Software Issue", "Hardware Issue", "Connectivity Issue", "Other"]
    },
    priority: {
        type: Number,
        required: [true, "Priority is required"],
        enum: [1, 2, 3, 4]
    },
    progress: {
        type: Number,
        required: [true, "Progress is required"],
        min: 0,
        max: 100
    },
    status: {
        type: String,
        required: [true, "Status is required"],
        enum: ["Pending", "In Progress", "Resolved"]
    },
}, {
    timestamps: true,
    versionKey: false,

})

// ticket verisini yönetmek için model oluştur
// eğer daha önceden oluşturulan bir ticket modeli varsa yenisini oluşturmak yerine onu kullan
const Ticket = mongoose.models.Ticket || mongoose.model<ITicket>("Ticket", ticketSchema)

export default Ticket