export type StatisticsResponse = {
    message: string,
    totalTickets: number,
    ticketsByCategory: {
        "Software Issue": number,
        "Hardware Issue": number,
        "Connectivity Issue": number,
        "Other": number
    },
    ticketsByStatus: {
        "Pending": number,
        "In Progress": number,
        "Resolved": number
    },
    completedTickets: number,
    completionRate: number,
    criticalTicket: number,
    averagePriority: number,
    ticketsCreatedToday: number,
    ticketsCreatedLast7Days: number,
    ticketsCreatedThisYear: number
}

export type Ticket = {
    _id: string,
    title: string,
    description: string,
    category: "Software Issue" | "Hardware Issue" | "Connectivity Issue" | "Other",
    priority: number,
    progress: number,
    status: "Pending" | "In Progress" | "Resolved",
    createdAt: string,
    updatedAt: string
}

export type TicketsResponse = {
    message: string,
    tickets: Ticket[]
}

export type TicketResponse = {
    message: string,
    ticket: Ticket
}