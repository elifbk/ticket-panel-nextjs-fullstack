import { ChartArea, House, Mail, Plus, Ticket, Users } from "lucide-react";

export const navigationItems = [
    {
        label: "Dashboard",
        href: "/",
        icon: House,
    },
    {
        label: "Tickets",
        href: "/tickets",
        icon: Ticket,
    },
    {
        label: "New Ticket",
        href: "/ticket/add",
        icon: Plus,
    },
    {
        label: "Teams",
        href: "#",
        icon: Users,
    },
    {
        label: "Inbox",
        href: "#",
        icon: Mail,
    },
    {
        label: "Statistics",
        href: "#",
        icon: ChartArea,
    },
];

export const dateFormat = {
    year: "numeric",
    month: "long",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
} as const;
// as cost tipini değil direk değerini görüyoruz

export const statusColors = {
    Pending: "bg-yellow-500",
    "In Progress": "bg-blue-500",
    Resolved: "bg-green-500",
};

export const categoryOptions = [
    "Software Issue",
    "Hardware Issue",
    "Connectivity Issue",
    "Other",
];

export const ticketOptions = [
    "Pending", "In Progress", "Resolved"
];

export const ticketPriorities = [1, 2, 3, 4]

export enum PriorityLabels {
    "Low" = 1,
    "Medium",
    "High",
    "Critical"
}