import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa] px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            <span className="text-primary">DIET</span> SEKARANG
          </CardTitle>
          <CardDescription>Mode Demo — klik masuk untuk langsung masuk</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="demo@dietsekarang.com" defaultValue="demo@dietsekarang.com" disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" defaultValue="demodemo" disabled />
            </div>
            <Link href="/dashboard">
              <Button className="w-full bg-primary text-dark hover:bg-primary-dark font-semibold">
                Masuk (Demo)
              </Button>
            </Link>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Belum punya akun?{" "}
            <Link href="/register" className="text-primary font-semibold hover:underline">Daftar</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
