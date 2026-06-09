export interface Complaint {
  id: string
  type: "garbage_overflow" | "illegal_dumping" | "pollution" | "sanitation" | "other"
  description: string
  location: string
  submittedBy: string
  email: string
  status: "pending" | "in_progress" | "resolved"
  createdAt: string
  updatedAt: string
}

export const COMPLAINT_TYPES: Record<Complaint["type"], string> = {
  garbage_overflow: "Garbage Overflow",
  illegal_dumping: "Illegal Dumping",
  pollution: "Pollution",
  sanitation: "Sanitation",
  other: "Other",
}

export const STATUS_LABELS: Record<Complaint["status"], string> = {
  pending: "Pending",
  in_progress: "In Progress",
  resolved: "Resolved",
}

export function generateId(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let result = "EC-"
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export const SEED_COMPLAINTS: Complaint[] = [
  {
    id: "EC-A1B2C3",
    type: "garbage_overflow",
    description: "The community dumpster on Elm Street has been overflowing for three days. Waste is spilling onto the sidewalk and attracting pests.",
    location: "123 Elm Street, Downtown",
    submittedBy: "Maria Santos",
    email: "maria.santos@email.com",
    status: "resolved",
    createdAt: "2026-02-15T10:30:00Z",
    updatedAt: "2026-02-18T14:00:00Z",
  },
  {
    id: "EC-D4E5F6",
    type: "illegal_dumping",
    description: "Construction debris has been illegally dumped near the river bank behind the old factory. Includes concrete blocks and metal scraps.",
    location: "Riverside Industrial Area",
    submittedBy: "James Chen",
    email: "j.chen@email.com",
    status: "in_progress",
    createdAt: "2026-02-20T08:15:00Z",
    updatedAt: "2026-02-22T11:00:00Z",
  },
  {
    id: "EC-G7H8I9",
    type: "pollution",
    description: "Strong chemical smell coming from the drainage canal near Greenfield Park. The water has a yellowish discoloration.",
    location: "Greenfield Park, Canal Road",
    submittedBy: "Aisha Rahman",
    email: "aisha.r@email.com",
    status: "pending",
    createdAt: "2026-02-25T16:45:00Z",
    updatedAt: "2026-02-25T16:45:00Z",
  },
  {
    id: "EC-J1K2L3",
    type: "sanitation",
    description: "Public restrooms at Central Market have been out of service for over a week. No cleaning staff has been seen maintaining the area.",
    location: "Central Market, Main Square",
    submittedBy: "David Okafor",
    email: "d.okafor@email.com",
    status: "in_progress",
    createdAt: "2026-02-23T12:00:00Z",
    updatedAt: "2026-02-26T09:30:00Z",
  },
  {
    id: "EC-M4N5O6",
    type: "garbage_overflow",
    description: "Residential trash pickup has been missed for two consecutive weeks on Oak Avenue. Multiple households affected.",
    location: "Oak Avenue, Block 7-12",
    submittedBy: "Linda Park",
    email: "linda.park@email.com",
    status: "pending",
    createdAt: "2026-02-27T09:00:00Z",
    updatedAt: "2026-02-27T09:00:00Z",
  },
]

export const ADMIN_PASSWORD = "admin123"
