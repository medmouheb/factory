"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type Client = {
  id: number
  name: string
  email: string
  city: string
  latitude: number
  longitude: number
}

// 🧩 Dummy data
const initialClients: Client[] = [
  { id: 1, name: "Alice Johnson", email: "alice@mail.com", city: "New York", latitude: 40.7128, longitude: -74.006 },
  { id: 2, name: "Bob Smith", email: "bob@mail.com", city: "Los Angeles", latitude: 34.0522, longitude: -118.2437 },
  { id: 3, name: "Charlie Brown", email: "charlie@mail.com", city: "Chicago", latitude: 41.8781, longitude: -87.6298 },
]

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>(initialClients)
  const [search, setSearch] = useState("")
  const [showDialog, setShowDialog] = useState(false)
  const [editingClient, setEditingClient] = useState<Client | null>(null)
  const [form, setForm] = useState<Omit<Client, "id">>({
    name: "",
    email: "",
    city: "",
    latitude: 0,
    longitude: 0,
  })

  // Filter clients by search
  const filtered = useMemo(() => {
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase()) ||
        c.city.toLowerCase().includes(search.toLowerCase())
    )
  }, [search, clients])

  const openDialog = (client?: Client) => {
    if (client) {
      setEditingClient(client)
      setForm({ ...client })
    } else {
      setEditingClient(null)
      setForm({ name: "", email: "", city: "", latitude: 0, longitude: 0 })
    }
    setShowDialog(true)
  }

  const handleSave = () => {
    if (editingClient) {
      // Update existing
      setClients((prev) =>
        prev.map((c) => (c.id === editingClient.id ? { ...editingClient, ...form } : c))
      )
    } else {
      // Create new
      const newClient: Client = {
        id: clients.length ? Math.max(...clients.map((c) => c.id)) + 1 : 1,
        ...form,
      }
      setClients((prev) => [...prev, newClient])
    }
    setShowDialog(false)
  }

  const handleDelete = (id: number) => {
    setClients((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">👥 Clients Management</h1>

      {/* Search bar */}
      <div className="flex items-center gap-2">
        <Input
          placeholder="Search clients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
        <Button onClick={() => openDialog()}>+ Add Client</Button>
      </div>

      {/* Clients table */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>City</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((c) => (
            <TableRow key={c.id}>
              <TableCell>{c.id}</TableCell>
              <TableCell>{c.name}</TableCell>
              <TableCell>{c.email}</TableCell>
              <TableCell>{c.city}</TableCell>
              <TableCell className="flex gap-2">
                <Button size="sm" onClick={() => openDialog(c)}>
                  Edit
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(c.id)}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Add/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingClient ? "Edit Client" : "Add Client"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-2 py-2">
            <Label>Name</Label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Label>Email</Label>
            <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Label>City</Label>
            <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            <Label>Latitude</Label>
            <Input
              type="number"
              value={form.latitude}
              onChange={(e) => setForm({ ...form, latitude: parseFloat(e.target.value) })}
            />
            <Label>Longitude</Label>
            <Input
              type="number"
              value={form.longitude}
              onChange={(e) => setForm({ ...form, longitude: parseFloat(e.target.value) })}
            />
          </div>
          <DialogFooter>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
