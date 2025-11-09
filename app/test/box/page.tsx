"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

export default function BoxPage() {
  const [serial, setSerial] = useState("")
  const [capacity, setCapacity] = useState<number | null>(null)
  const [items, setItems] = useState(0)
  const [showDialog, setShowDialog] = useState(false)

  const handleAddItem = () => {
    if (capacity && items < capacity) {
      const newCount = items + 1
      setItems(newCount)
      if (newCount === capacity) setShowDialog(true)
    }
  }

  const handleReset = () => {
    setSerial("")
    setCapacity(null)
    setItems(0)
    setShowDialog(false)
  }

  const progress = capacity ? (items / capacity) * 100 : 0

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 space-y-6">
      <h1 className="text-3xl font-bold">📦 Box Filling Tracker</h1>

      <div className="w-full max-w-md space-y-4">
        <div className="space-y-2">
          <Label htmlFor="serial">Box Serial Number</Label>
          <Input
            id="serial"
            placeholder="e.g. BX-2025"
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="capacity">Box Capacity (items)</Label>
          <Input
            id="capacity"
            type="number"
            placeholder="Enter number of items"
            value={capacity ?? ""}
            onChange={(e) => setCapacity(Number(e.target.value))}
          />
        </div>

        <div className="space-y-2 pt-4">
          <Label>Progress</Label>
          <Progress value={progress} />
          <p className="text-center text-sm text-muted-foreground">
            {items}/{capacity ?? 0} items
          </p>
        </div>

        <Button
          className="w-full"
          onClick={handleAddItem}
          disabled={!capacity || !serial || items >= (capacity ?? 0)}
        >
          Add Item
        </Button>
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Box is Full 🎉</DialogTitle>
          </DialogHeader>
          <p>The box with serial <b>{serial}</b> has reached its full capacity.</p>
          <DialogFooter>
            <Button onClick={handleReset}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
