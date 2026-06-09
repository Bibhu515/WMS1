"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import { type Complaint, SEED_COMPLAINTS } from "@/lib/complaints"

interface ComplaintContextType {
  complaints: Complaint[]
  addComplaint: (complaint: Complaint) => void
  updateComplaintStatus: (id: string, status: Complaint["status"]) => void
  getComplaintById: (id: string) => Complaint | undefined
}

const ComplaintContext = createContext<ComplaintContextType | null>(null)

const STORAGE_KEY = "ecocycle_complaints"

export function ComplaintProvider({ children }: { children: ReactNode }) {
  const [complaints, setComplaints] = useState<Complaint[]>(SEED_COMPLAINTS)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored) as Complaint[]
        if (Array.isArray(parsed) && parsed.length > 0) {
          setComplaints(parsed)
        }
      }
    } catch {
      // If parsing fails, keep seed data
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints))
    }
  }, [complaints, hydrated])

  const addComplaint = useCallback((complaint: Complaint) => {
    setComplaints((prev) => [complaint, ...prev])
  }, [])

  const updateComplaintStatus = useCallback((id: string, status: Complaint["status"]) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status, updatedAt: new Date().toISOString() } : c
      )
    )
  }, [])

  const getComplaintById = useCallback(
    (id: string) => complaints.find((c) => c.id === id),
    [complaints]
  )

  return (
    <ComplaintContext.Provider value={{ complaints, addComplaint, updateComplaintStatus, getComplaintById }}>
      {children}
    </ComplaintContext.Provider>
  )
}

export function useComplaints() {
  const context = useContext(ComplaintContext)
  if (!context) {
    throw new Error("useComplaints must be used within a ComplaintProvider")
  }
  return context
}
