"use client"

import * as XLSX from "xlsx"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function ExcelPage() {
  const [rows, setRows] = useState<any[]>([])
  const [headers, setHeaders] = useState<string[]>([])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (evt) => {
      const data = evt.target?.result
      const workbook = XLSX.read(data, { type: "binary" })
      const sheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetName]
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 })

      // Extract headers and rows
      const [headerRow, ...bodyRows] = jsonData
      setHeaders(headerRow as string[])
      setRows(bodyRows)
    }
    reader.readAsBinaryString(file)
  }

  return (
    <main className="container mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6 text-center">📊 Excel Viewer</h1>

      <div className="flex justify-center mb-8">
        <input
          type="file"
          accept=".xlsx, .xls, .csv"
          onChange={handleFileUpload}
          className="hidden"
          id="excel-input"
        />
        <label htmlFor="excel-input">
          <Button asChild>
            <span>Upload Excel File</span>
          </Button>
        </label>
      </div>

      {rows.length > 0 && (
        <div className="overflow-x-auto border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                {headers.map((h, i) => (
                  <TableHead key={i}>{h}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {(row as any[]).map((cell, cellIndex) => (
                    <TableCell key={cellIndex}>{String(cell ?? "")}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </main>
  )
}
