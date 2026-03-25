import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Shield, User, Key, Mail } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { useUpdateProfile, useChangePassword } from "@workspace/api-client-react";

const profileSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "New password must be at least 6 characters"),
});

type ProfileData = z.infer<typeof profileSchema>;
type PasswordData = z.infer<typeof passwordSchema>;

export default function Profile() {
  const { user, token, setCredentials } = useAuth();
  const { toast } = useToast();

  const profileForm = useForm<ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: user?.username || "",
      email: user?.email || "",
    },
  });

  const passwordForm = useForm<PasswordData>({
    resolver: zodResolver(passwordSchema),
  });

  const updateProfileMut = useUpdateProfile({
    mutation: {
      onSuccess: (updatedUser) => {
        if (token) setCredentials(token, updatedUser);
        toast({ title: "Profile updated successfully" });
      },
      onError: (err: any) => {
        toast({ variant: "destructive", title: "Update failed", description: err.message });
      },
    },
  });

  const changePwdMut = useChangePassword({
    mutation: {
      onSuccess: () => {
        toast({ title: "Password changed successfully" });
        passwordForm.reset();
      },
      onError: (err: any) => {
        toast({ variant: "destructive", title: "Failed to change password", description: err.message });
      },
    },
  });

  if (!user) return null;

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-display font-bold text-foreground mb-8">Account Settings</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Profile Information Card */}
          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 border-b border-border bg-muted/30">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-semibold">Personal Info</h2>
                  <p className="text-sm text-muted-foreground mt-0.5">Update your contact details</p>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1">
              <div className="mb-6 flex items-center gap-2 px-4 py-3 bg-secondary rounded-lg border border-border">
                <Shield className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-secondary-foreground">
                  Current Role: <span className="capitalize text-primary ml-1">{user.role}</span>
                </span>
              </div>

              <form onSubmit={profileForm.handleSubmit((d) => updateProfileMut.mutate({ data: d }))} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5 flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" /> Username
                  </label>
                  <input
                    {...profileForm.register("username")}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
                  />
                  {profileForm.formState.errors.username && (
                    <p className="text-sm text-destructive mt-1">{profileForm.formState.errors.username.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" /> Email
                  </label>
                  <input
                    type="email"
                    {...profileForm.register("email")}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
                  />
                  {profileForm.formState.errors.email && (
                    <p className="text-sm text-destructive mt-1">{profileForm.formState.errors.email.message}</p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={updateProfileMut.isPending}
                    className="px-5 py-2.5 rounded-xl font-semibold bg-primary text-primary-foreground shadow-md hover:shadow-lg hover:bg-primary/90 transition-all duration-200 disabled:opacity-50"
                  >
                    {updateProfileMut.isPending ? "Saving..." : "Save Profile"}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Security Card */}
          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 border-b border-border bg-muted/30">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-rose-500/10 rounded-lg text-rose-500">
                  <Key className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-semibold">Security</h2>
                  <p className="text-sm text-muted-foreground mt-0.5">Manage your password</p>
                </div>
              </div>
            </div>

            <div className="p-6 flex-1">
              <form onSubmit={passwordForm.handleSubmit((d) => changePwdMut.mutate({ data: d }))} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Current Password</label>
                  <input
                    type="password"
                    {...passwordForm.register("currentPassword")}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
                  />
                  {passwordForm.formState.errors.currentPassword && (
                    <p className="text-sm text-destructive mt-1">{passwordForm.formState.errors.currentPassword.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">New Password</label>
                  <input
                    type="password"
                    {...passwordForm.register("newPassword")}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
                  />
                  {passwordForm.formState.errors.newPassword && (
                    <p className="text-sm text-destructive mt-1">{passwordForm.formState.errors.newPassword.message}</p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={changePwdMut.isPending}
                    className="px-5 py-2.5 rounded-xl font-semibold bg-foreground text-background shadow-md hover:shadow-lg hover:bg-foreground/90 transition-all duration-200 disabled:opacity-50"
                  >
                    {changePwdMut.isPending ? "Updating..." : "Update Password"}
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </AppLayout>
  );
}
