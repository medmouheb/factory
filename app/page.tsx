// app/page.tsx
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-200 p-6">
      <Card className="max-w-md w-full text-center shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-slate-800">
            👋 Welcome to Our Factory
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-slate-600">
            We build reliable industrial solutions with cutting-edge technology.
          </p>
          <div className="flex justify-center space-x-3">
            <Button asChild>
              <Link href="/scan">test scan</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/test/box">box</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/test/clients">clients</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/test/clients-map">clients-map</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/test/excel">excel</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
