import { UpdatePasswordForm } from "../../../components/settings/update-password-form";
import { MfaCard } from "../../../components/settings/mfa-card";

export default function SettingsPage() {
  return (
    <div className="container mx-auto">
      <div className="space-y-4 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Account Settings</h1>
        <p className="text-muted-foreground">Manage your account and security settings.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <UpdatePasswordForm />
        </div>
        <div>
          <MfaCard />
        </div>
      </div>
    </div>
  );
}
