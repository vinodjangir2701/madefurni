import { accountFetch } from "@/api/accountFetch";
import { ProfileForm } from "./ProfileForm";
import { PasswordForm } from "./PasswordForm";

export default async function AccountProfilePage() {
  const customer = await accountFetch("/api/account/me");

  return (
    <div className="flex max-w-xl flex-col gap-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">My Profile</h1>
        <p className="mt-1 text-sm text-ink/60">Update your personal and contact information.</p>
      </div>

      {customer && (
        <ProfileForm
          initial={{ name: customer.name, phone: customer.phone }}
          email={customer.email}
        />
      )}

      <div>
        <h2 className="font-display text-lg font-bold text-ink">Security</h2>
        <p className="mt-1 text-sm text-ink/60">Change your password.</p>
        <div className="mt-4">
          <PasswordForm />
        </div>
      </div>
    </div>
  );
}
