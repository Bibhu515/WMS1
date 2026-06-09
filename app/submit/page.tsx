"use client"

import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Leaf, CheckCircle2, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SiteHeader } from "@/components/site-header"
import { useComplaints } from "@/components/complaint-provider"
import { generateId, COMPLAINT_TYPES, type Complaint } from "@/lib/complaints"

interface FormErrors {
  submittedBy?: string
  email?: string
  type?: string
  location?: string
  description?: string
}

export default function SubmitPage() {
  const { addComplaint } = useComplaints()
  const [submittedId, setSubmittedId] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    submittedBy: "",
    email: "",
    type: "",
    location: "",
    description: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  function validate(): FormErrors {
    const newErrors: FormErrors = {}
    if (!formData.submittedBy.trim()) newErrors.submittedBy = "Full name is required."
    if (!formData.email.trim()) {
      newErrors.email = "Email is required."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address."
    }
    if (!formData.type) newErrors.type = "Please select a complaint type."
    if (!formData.location.trim()) newErrors.location = "Location is required."
    if (!formData.description.trim()) {
      newErrors.description = "Description is required."
    } else if (formData.description.trim().length < 20) {
      newErrors.description = "Description must be at least 20 characters."
    }
    return newErrors
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    setIsSubmitting(true)

    // Simulate a short delay for realism
    setTimeout(() => {
      const id = generateId()
      const now = new Date().toISOString()
      const complaint: Complaint = {
        id,
        type: formData.type as Complaint["type"],
        description: formData.description.trim(),
        location: formData.location.trim(),
        submittedBy: formData.submittedBy.trim(),
        email: formData.email.trim(),
        status: "pending",
        createdAt: now,
        updatedAt: now,
      }

      addComplaint(complaint)
      setSubmittedId(id)
      toast.success("Complaint submitted successfully! Kindly save tracking id")
      setIsSubmitting(false)
    }, 600)
  }

  function handleCopyId() {
    if (submittedId) {
      navigator.clipboard.writeText(submittedId)
      toast.success("Complaint ID copied to clipboard!")
    }
  }

  if (submittedId) {
    return (
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex flex-1 items-center justify-center px-4 py-16">
          <div className="mx-auto w-full max-w-md text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <h1 className="mt-6 text-2xl font-bold text-foreground">Complaint Submitted</h1>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Your complaint has been filed successfully. Use the ID below to track its progress.
            </p>
            <div className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-border bg-card p-4">
              <span className="font-mono text-lg font-bold text-primary">{submittedId}</span>
              <button
                onClick={handleCopyId}
                className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                aria-label="Copy complaint ID"
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button asChild>
                <Link href={`/track?id=${submittedId}`}>Track Complaint</Link>
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setSubmittedId(null)
                  setFormData({ submittedBy: "", email: "", type: "", location: "", description: "" })
                  setErrors({})
                }}
              >
                Submit Another
              </Button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 px-4 py-12 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <Leaf className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-balance text-2xl font-bold text-foreground md:text-3xl">
              Submit a Complaint
            </h1>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Report an environmental or waste management issue in your area. All
              fields are required.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 rounded-xl border border-border bg-card p-6 md:p-8"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="submittedBy">Full Name</Label>
                <Input
                  id="submittedBy"
                  placeholder="e.g. Maria Santos"
                  value={formData.submittedBy}
                  onChange={(e) =>
                    setFormData({ ...formData, submittedBy: e.target.value })
                  }
                  aria-invalid={!!errors.submittedBy}
                  aria-describedby={errors.submittedBy ? "submittedBy-error" : undefined}
                />
                {errors.submittedBy && (
                  <p id="submittedBy-error" className="text-sm text-destructive">
                    {errors.submittedBy}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="text-sm text-destructive">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Complaint Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value) =>
                  setFormData({ ...formData, type: value })
                }
              >
                <SelectTrigger id="type" aria-invalid={!!errors.type} aria-describedby={errors.type ? "type-error" : undefined}>
                  <SelectValue placeholder="Select a complaint type" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(COMPLAINT_TYPES).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.type && (
                <p id="type-error" className="text-sm text-destructive">
                  {errors.type}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="e.g. 123 Elm Street, Downtown"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                aria-invalid={!!errors.location}
                aria-describedby={errors.location ? "location-error" : undefined}
              />
              {errors.location && (
                <p id="location-error" className="text-sm text-destructive">
                  {errors.location}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe the issue in detail (at least 20 characters)..."
                rows={5}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                aria-invalid={!!errors.description}
                aria-describedby={errors.description ? "description-error" : undefined}
              />
              {errors.description && (
                <p id="description-error" className="text-sm text-destructive">
                  {errors.description}
                </p>
              )}
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Complaint"}
            </Button>
          </form>
        </div>
      </main>
    </div>
  )
}
