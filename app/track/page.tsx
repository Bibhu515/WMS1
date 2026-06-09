"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Search, MapPin, Calendar, User, Mail, FileText, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SiteHeader } from "@/components/site-header"
import { StatusBadge } from "@/components/status-badge"
import { useComplaints } from "@/components/complaint-provider"
import { COMPLAINT_TYPES, type Complaint } from "@/lib/complaints"
import { cn } from "@/lib/utils"

const statusSteps: { key: Complaint["status"]; label: string }[] = [
  { key: "pending", label: "Pending" },
  { key: "in_progress", label: "In Progress" },
  { key: "resolved", label: "Resolved" },
]

function getStepIndex(status: Complaint["status"]): number {
  return statusSteps.findIndex((s) => s.key === status)
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export default function TrackPage() {
  const searchParams = useSearchParams()
  const { getComplaintById } = useComplaints()

  const [searchId, setSearchId] = useState("")
  const [complaint, setComplaint] = useState<Complaint | undefined>()
  const [searched, setSearched] = useState(false)

  // Auto-search from URL param
  useEffect(() => {
    const idParam = searchParams.get("id")
    if (idParam) {
      setSearchId(idParam)
      setComplaint(getComplaintById(idParam))
      setSearched(true)
    }
  }, [searchParams, getComplaintById])

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = searchId.trim().toUpperCase()
    if (!trimmed) return
    setComplaint(getComplaintById(trimmed))
    setSearched(true)
  }

  const currentStep = complaint ? getStepIndex(complaint.status) : -1

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 px-4 py-12 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Search className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-balance text-2xl font-bold text-foreground md:text-3xl">
              Track Your Complaint
            </h1>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Enter your complaint ID to view the current status and details.
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex gap-3">
            <Input
              placeholder="Enter complaint ID (e.g. EC-A1B2C3)"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="flex-1 font-mono"
              aria-label="Complaint ID"
            />
            <Button type="submit">Search</Button>
          </form>

          {searched && !complaint && (
            <div className="mt-8 flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
                <AlertCircle className="h-6 w-6 text-destructive" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">No Complaint Found</h2>
              <p className="text-sm text-muted-foreground">
                {"We couldn't find a complaint with that ID. Please double-check and try again."}
              </p>
            </div>
          )}

          {complaint && (
            <div className="mt-8 space-y-6">
              {/* Status Progress */}
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-foreground">Status</h2>
                  <StatusBadge status={complaint.status} />
                </div>

                <div className="flex items-center justify-between" role="progressbar" aria-valuenow={currentStep + 1} aria-valuemin={1} aria-valuemax={3}>
                  {statusSteps.map((step, index) => {
                    const isActive = index <= currentStep
                    const isCurrent = index === currentStep
                    return (
                      <div key={step.key} className="flex flex-1 items-center">
                        <div className="flex flex-col items-center gap-1.5">
                          <div
                            className={cn(
                              "flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors",
                              isActive
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-card text-muted-foreground",
                              isCurrent && "ring-2 ring-primary/30 ring-offset-2 ring-offset-card"
                            )}
                          >
                            {index + 1}
                          </div>
                          <span
                            className={cn(
                              "text-xs font-medium",
                              isActive ? "text-primary" : "text-muted-foreground"
                            )}
                          >
                            {step.label}
                          </span>
                        </div>
                        {index < statusSteps.length - 1 && (
                          <div
                            className={cn(
                              "mx-2 h-0.5 flex-1 rounded-full transition-colors",
                              index < currentStep ? "bg-primary" : "bg-border"
                            )}
                          />
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Complaint Details */}
              <div className="rounded-xl border border-border bg-card p-6">
                <h2 className="mb-4 text-lg font-semibold text-foreground">
                  Complaint Details
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <FileText className="h-4 w-4 text-primary" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Complaint ID</p>
                      <p className="font-mono text-sm font-semibold text-foreground">{complaint.id}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <FileText className="h-4 w-4 text-primary" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Type</p>
                      <p className="text-sm text-foreground">{COMPLAINT_TYPES[complaint.type]}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <MapPin className="h-4 w-4 text-primary" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Location</p>
                      <p className="text-sm text-foreground">{complaint.location}</p>
                    </div>
                  </div>

                  <div>
                    <p className="mb-1 text-xs font-medium text-muted-foreground">Description</p>
                    <p className="rounded-lg bg-secondary/50 p-3 text-sm text-foreground leading-relaxed">
                      {complaint.description}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <User className="h-4 w-4 text-primary" />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">Submitted By</p>
                        <p className="text-sm text-foreground">{complaint.submittedBy}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Mail className="h-4 w-4 text-primary" />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">Email</p>
                        <p className="text-sm text-foreground">{complaint.email}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Calendar className="h-4 w-4 text-primary" />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">Submitted</p>
                        <p className="text-sm text-foreground">{formatDate(complaint.createdAt)}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Calendar className="h-4 w-4 text-primary" />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">Last Updated</p>
                        <p className="text-sm text-foreground">{formatDate(complaint.updatedAt)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
