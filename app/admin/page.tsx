"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { toast } from "sonner"
import {
  Leaf,
  Lock,
  LogOut,
  ClipboardList,
  Clock,
  Loader2,
  CheckCircle2,
  Eye,
  ChevronDown
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog"

import { StatusBadge } from "@/components/status-badge"
import { useComplaints } from "@/components/complaint-provider"

import {
  COMPLAINT_TYPES,
  STATUS_LABELS,
  type Complaint
} from "@/lib/complaints"

const SESSION_KEY = "ecocycle_admin_auth"

export default function AdminPage() {

  const { complaints, updateComplaintStatus } = useComplaints()

  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [passwordError, setPasswordError] = useState("")

  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null)

  useEffect(() => {
    const stored = sessionStorage.getItem(SESSION_KEY)
    if (stored === "true") setIsAuthenticated(true)
  }, [])

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (data.success) {
        setIsAuthenticated(true)
        sessionStorage.setItem(SESSION_KEY, "true")
        toast.success("Welcome Admin")
      } else {
        setPasswordError("Invalid email or password")
      }

    } catch {
      setPasswordError("Server error")
    }
  }

  function handleLogout() {
    setIsAuthenticated(false)
    sessionStorage.removeItem(SESSION_KEY)
  }

  function handleStatusChange(id: string, status: Complaint["status"]) {
    updateComplaintStatus(id, status)
    toast.success("Status updated")
  }

  const stats = useMemo(() => ({
    total: complaints.length,
    pending: complaints.filter(c => c.status === "pending").length,
    in_progress: complaints.filter(c => c.status === "in_progress").length,
    resolved: complaints.filter(c => c.status === "resolved").length
  }), [complaints])

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center">

        <div className="w-full max-w-sm">

          <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>

          <form onSubmit={handleLogin} className="space-y-4">

            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
              />
            </div>

            <div>
              <Label>Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
              />
            </div>

            {passwordError && (
              <p className="text-red-500 text-sm">{passwordError}</p>
            )}

           <Button className="w-full">Login</Button>

          <Link href="/">
          <Button variant="outline" className="w-full mt-2">
          Back to Home
             </Button>
          </Link>

          </form>

        </div>

      </div>
    )
  }

  return (

    <div className="p-6">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-2xl font-bold">Admin Dashboard</h1>

        <Button onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>

      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">

        <StatCard label="Total" value={stats.total} icon={ClipboardList}/>
        <StatCard label="Pending" value={stats.pending} icon={Clock}/>
        <StatCard label="Progress" value={stats.in_progress} icon={Loader2}/>
        <StatCard label="Resolved" value={stats.resolved} icon={CheckCircle2}/>

      </div>

      <Table>

        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>

          {complaints.map((complaint)=>(

            <TableRow key={complaint.id}>

              <TableCell>{complaint.id}</TableCell>

              <TableCell>
                {COMPLAINT_TYPES[complaint.type]}
              </TableCell>

              <TableCell>
                <StatusBadge status={complaint.status}/>
              </TableCell>

              <TableCell>
                {new Date(complaint.createdAt).toLocaleDateString()}
              </TableCell>

              <TableCell>

                <div className="flex gap-2">

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={()=>setSelectedComplaint(complaint)}
                  >
                    <Eye className="h-4 w-4"/>
                  </Button>

                  <DropdownMenu>

                    <DropdownMenuTrigger asChild>
                      <Button size="sm" variant="outline">
                        <ChevronDown className="h-4 w-4"/>
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent>

                      {(["pending","in_progress","resolved"] as Complaint["status"][])
                        .map((status)=>(
                          <DropdownMenuItem
                            key={status}
                            onClick={()=>handleStatusChange(complaint.id,status)}
                          >
                            {STATUS_LABELS[status]}
                          </DropdownMenuItem>
                        ))}

                    </DropdownMenuContent>

                  </DropdownMenu>

                </div>

              </TableCell>

            </TableRow>

          ))}

        </TableBody>

      </Table>

      <Dialog open={!!selectedComplaint} onOpenChange={()=>setSelectedComplaint(null)}>

  <DialogContent className="max-w-lg">

    <DialogHeader>
      <DialogTitle>Complaint Details</DialogTitle>
    </DialogHeader>

    {selectedComplaint && (

      <div className="space-y-4">

        <div>
          <p className="text-sm text-muted-foreground">Complaint ID</p>
          <p className="font-semibold">{selectedComplaint.id}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">Type</p>
          <p>{COMPLAINT_TYPES[selectedComplaint.type]}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">Location</p>
          <p>{selectedComplaint.location}</p>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">Description</p>
          <div className="bg-gray-100 p-3 rounded-md">
            {selectedComplaint.description}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">

          <div>
            <p className="text-sm text-muted-foreground">Submitted By</p>
            <p>{selectedComplaint.submittedBy}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Email</p>
            <p>{selectedComplaint.email}</p>
          </div>

        </div>

        <div className="grid grid-cols-2 gap-4">

          <div>
            <p className="text-sm text-muted-foreground">Submitted</p>
            <p>{new Date(selectedComplaint.createdAt).toLocaleString()}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Last Updated</p>
            <p>{new Date(selectedComplaint.updatedAt).toLocaleString()}</p>
          </div>

        </div>

      </div>

    )}

  </DialogContent>

</Dialog>

    </div>
  )
}

function StatCard({label,value,icon:Icon}:{label:string,value:number,icon:any}){

  return(

    <div className="border p-4 rounded-lg flex gap-3 items-center">

      <Icon className="h-5 w-5"/>

      <div>
        <p className="font-bold">{value}</p>
        <p className="text-sm">{label}</p>
      </div>

    </div>

  )

}