import { ProfileForm } from "@/components/profile/profile-form";
import { GoalForm } from "@/components/profile/goal-form";
import { demoProfile, demoGoal } from "@/lib/demo-data";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Profil & Target</h1>
      <ProfileForm profile={demoProfile} />
      <GoalForm currentGoal={demoGoal} />
    </div>
  );
}
