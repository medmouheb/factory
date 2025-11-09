"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ScanChoicePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-[350px] text-center">
        <CardHeader>
          <CardTitle className="text-xl">Choisissez le type de code</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            className="w-full"
            onClick={() => router.push("/scan/barcode")}
          >
            📦 Scanner un code-barres
          </Button>

          <Button
            className="w-full"
            onClick={() => router.push("/scan/qrcode")}
            variant="secondary"
          >
            🔲 Scanner un QR code
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
