"use client";

import { useState } from "react";
import { updateProfile } from "@/actions/goals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Profile } from "@/types";

export function ProfileForm({ profile }: { profile: Profile }) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    await updateProfile(formData);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader><CardTitle>Profil</CardTitle></CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="full_name">Nama Lengkap</Label>
            <Input id="full_name" name="full_name" defaultValue={profile.full_name} required />
          </div>
          <Button type="submit" className="bg-primary text-dark hover:bg-primary-dark font-semibold" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
