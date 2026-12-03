import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { Badge } from '../../components/ui/Badge';
import { LoadingState } from '../../components/ui/LoadingState';
import { useAuth } from '../../hooks/useAuth';
import { adminService } from '../../services/admin.service';
import { authService } from '../../services/auth.service';
import { extractApiError, formatDateTime } from '../../utils/formatters';

export function AdminSettingsPage() {
  const { admin, updateLocalAdmin, logout, clearAuthState } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(admin);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    reset: resetProfileForm,
    formState: { errors: profileErrors, isSubmitting: savingProfile },
  } = useForm({
    defaultValues: { name: admin?.name || '' },
  });

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPasswordForm,
    watch,
    formState: { errors: passwordErrors, isSubmitting: savingPassword },
  } = useForm({
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  });

  useEffect(() => {
    let active = true;
    adminService
      .getProfile()
      .then((data) => {
        if (!active) return;
        setProfile(data);
        resetProfileForm({ name: data.name });
      })
      .catch((err) => {
        if (active) setError(extractApiError(err, 'Failed to load profile.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [resetProfileForm]);

  async function onUpdateProfile(values) {
    setError('');
    setFeedback('');
    try {
      const updated = await adminService.updateProfile({ name: values.name.trim() });
      setProfile(updated);
      updateLocalAdmin({ name: updated.name });
      setFeedback('Display name updated successfully.');
    } catch (err) {
      setError(extractApiError(err, 'Failed to update profile.'));
    }
  }

  async function onChangePassword(values) {
    setError('');
    setFeedback('');
    try {
      await authService.changePassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });
      resetPasswordForm();
      clearAuthState('Password changed successfully. Please sign in with your new password.');
      navigate('/admin/login', { replace: true });
    } catch (err) {
      setError(extractApiError(err, 'Failed to change password.'));
    }
  }

  async function handleLogout() {
    await logout();
    navigate('/admin/login', { replace: true });
  }

  if (loading && !profile) {
    return <LoadingState label="Loading settings..." />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-brand-black">
          Admin Profile &amp; Settings
        </h1>
        <p className="mt-1 text-sm text-brand-charcoal">
          Manage your display name, account security, password, and active session.
        </p>
      </div>

      {feedback && <AlertBanner variant="success" message={feedback} onDismiss={() => setFeedback('')} />}
      {error && <AlertBanner variant="error" message={error} onDismiss={() => setError('')} />}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Profile Card */}
        <section className="border border-brand-border bg-brand-white p-6 space-y-5">
          <div className="border-b border-brand-border pb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-brand-black">
              Account Profile
            </h2>
          </div>

          <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
            <div className="min-w-0">
              <dt className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal">Email</dt>
              <dd className="mt-1 font-medium text-brand-black break-all">{profile?.email}</dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal">Last Login</dt>
              <dd className="mt-1 text-brand-black">{formatDateTime(profile?.lastLogin)}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal">Role</dt>
              <dd className="mt-1">
                <Badge value={profile?.role} />
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal">Status</dt>
              <dd className="mt-1">
                <Badge value={profile?.status} />
              </dd>
            </div>
          </dl>

          <form onSubmit={handleProfileSubmit(onUpdateProfile)} className="space-y-4 border-t border-brand-border pt-4" noValidate>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-brand-black">
                Display Name
              </label>
              <input
                type="text"
                {...registerProfile('name', {
                  required: 'Display name is required',
                  minLength: { value: 2, message: 'At least 2 characters required' },
                })}
                className="mt-1.5 w-full border border-brand-border px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none"
              />
              {profileErrors.name && (
                <p className="mt-1 text-xs font-medium text-brand-black">{profileErrors.name.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={savingProfile}
              className="border border-brand-black bg-brand-black px-5 py-2 text-xs font-semibold uppercase tracking-wider text-brand-white hover:bg-brand-charcoal disabled:opacity-50"
            >
              {savingProfile ? 'Updating...' : 'Update Display Name'}
            </button>
          </form>
        </section>

        {/* Password & Session */}
        <section className="border border-brand-border bg-brand-white p-6 space-y-5">
          <div className="border-b border-brand-border pb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-brand-black">
              Security &amp; Password
            </h2>
            <p className="mt-1 text-xs text-brand-charcoal">
              Changing your password revokes all active refresh sessions across devices.
            </p>
          </div>

          <form onSubmit={handlePasswordSubmit(onChangePassword)} className="space-y-4" noValidate>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-brand-black">
                Current Password
              </label>
              <input
                type="password"
                autoComplete="current-password"
                {...registerPassword('currentPassword', {
                  required: 'Current password is required',
                })}
                className="mt-1 w-full border border-brand-border px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none"
              />
              {passwordErrors.currentPassword && (
                <p className="mt-1 text-xs font-medium text-brand-black">
                  {passwordErrors.currentPassword.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-brand-black">
                New Password
              </label>
              <input
                type="password"
                autoComplete="new-password"
                {...registerPassword('newPassword', {
                  required: 'New password is required',
                  minLength: { value: 8, message: 'Minimum 8 characters required' },
                  validate: {
                    complexity: (val) =>
                      (/[A-Z]/.test(val) &&
                        /[a-z]/.test(val) &&
                        /[0-9]/.test(val) &&
                        /[^A-Za-z0-9]/.test(val)) ||
                      'Must include uppercase, lowercase, number, and special character',
                  },
                })}
                className="mt-1 w-full border border-brand-border px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none"
              />
              {passwordErrors.newPassword && (
                <p className="mt-1 text-xs font-medium text-brand-black">
                  {passwordErrors.newPassword.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-brand-black">
                Confirm New Password
              </label>
              <input
                type="password"
                autoComplete="new-password"
                {...registerPassword('confirmPassword', {
                  required: 'Please confirm your new password',
                  validate: (val) => val === watch('newPassword') || 'Passwords do not match',
                })}
                className="mt-1 w-full border border-brand-border px-3 py-2 text-sm text-brand-black focus:border-brand-black focus:outline-none"
              />
              {passwordErrors.confirmPassword && (
                <p className="mt-1 text-xs font-medium text-brand-black">
                  {passwordErrors.confirmPassword.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={savingPassword}
                className="min-h-[42px] w-full sm:w-auto border border-brand-black bg-brand-black px-5 py-2 text-xs font-semibold uppercase tracking-wider text-brand-white hover:bg-brand-charcoal disabled:opacity-50"
              >
                {savingPassword ? 'Updating...' : 'Change Password'}
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 border border-brand-border bg-brand-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-black hover:border-brand-black"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
