import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, LogOut, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { Badge } from '../../components/ui/Badge';
import { LoadingState } from '../../components/ui/LoadingState';
import { useAuth } from '../../hooks/useAuth';
import { adminService } from '../../services/admin.service';
import { authService } from '../../services/auth.service';
import { extractApiError, formatDateTime } from '../../utils/formatters';

export function AdminSettingsPage() {
  const { admin, logout, clearAuthState } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(admin);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPasswordForm,
    watch,
    formState: { errors: passwordErrors, isSubmitting: savingPassword },
  } = useForm({
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  });

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await adminService.getProfile();
      setProfile(data);
    } catch (err) {
      setError(
        extractApiError(
          err,
          'Unable to load account settings right now. Please try again.'
        )
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  async function onChangePassword(values) {
    setError('');
    setFeedback('');
    try {
      await authService.changePassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });
      resetPasswordForm();
      setShowCurrentPassword(false);
      setShowNewPassword(false);
      setShowConfirmPassword(false);
      clearAuthState('Password changed successfully. Please sign in with your new password.');
      navigate('/admin/login', { replace: true });
    } catch (err) {
      setError(extractApiError(err, 'Failed to change password. Please try again.'));
    }
  }

  async function handleLogout() {
    await logout();
    navigate('/admin/login', { replace: true });
  }

  if (loading && !profile) {
    return <LoadingState label="Loading settings..." />;
  }

  const currentPasswordValue = watch('currentPassword');
  const newPasswordValue = watch('newPassword');

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-brand-black sm:text-2xl">
            Settings
          </h1>
          <p className="mt-0.5 text-sm text-brand-charcoal">
            Review your administrator account details and manage your password.
          </p>
        </div>
        <button
          type="button"
          onClick={loadProfile}
          disabled={loading}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-brand-border bg-brand-white px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-brand-black shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-brand-black transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {feedback && (
        <AlertBanner variant="success" message={feedback} onDismiss={() => setFeedback('')} />
      )}
      {error && <AlertBanner variant="error" message={error} onDismiss={() => setError('')} />}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Account Information */}
        <section className="rounded-xl border border-brand-border bg-brand-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] space-y-5 self-start">
          <div className="border-b border-brand-border pb-3.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-black">
              Account Information
            </h2>
            <p className="mt-1 text-xs text-brand-charcoal">
              Details associated with your signed-in administrator account.
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
            <div className="min-w-0 sm:col-span-2">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal">
                Admin Email
              </dt>
              <dd className="mt-1 font-medium text-brand-black break-all">
                {profile?.email || '—'}
              </dd>
            </div>

            <div className="min-w-0 sm:col-span-2">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal">
                Last Login
              </dt>
              <dd className="mt-1 text-brand-black">{formatDateTime(profile?.lastLogin)}</dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal">
                Role
              </dt>
              <dd className="mt-1.5">
                <Badge value={profile?.role} />
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-charcoal">
                Account Status
              </dt>
              <dd className="mt-1.5">
                <Badge value={profile?.status} />
              </dd>
            </div>
          </dl>

          <div className="border-t border-brand-border pt-4">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[40px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-brand-border bg-brand-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-black hover:border-brand-black hover:bg-brand-light transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </section>

        {/* Security & Password */}
        <section className="rounded-xl border border-brand-border bg-brand-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] space-y-5">
          <div className="border-b border-brand-border pb-3.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-black">
              Security &amp; Password
            </h2>
            <p className="mt-1 text-xs text-brand-charcoal">
              Changing your password signs out active sessions across devices.
            </p>
          </div>

          <form onSubmit={handlePasswordSubmit(onChangePassword)} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="settings-current-password"
                className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
              >
                Current Password *
              </label>
              <div className="relative mt-1.5">
                <input
                  id="settings-current-password"
                  type={showCurrentPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  {...registerPassword('currentPassword', {
                    required: 'Current password is required',
                  })}
                  className={`w-full rounded-lg border bg-brand-white py-2.5 pl-3 pr-10 text-sm text-brand-black focus:outline-none transition-colors ${
                    passwordErrors.currentPassword
                      ? 'border-brand-black ring-1 ring-brand-black'
                      : 'border-brand-border focus:border-brand-black'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword((prev) => !prev)}
                  aria-label={showCurrentPassword ? 'Hide current password' : 'Show current password'}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-brand-charcoal hover:text-brand-black focus:outline-none"
                >
                  {showCurrentPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {passwordErrors.currentPassword && (
                <p className="mt-1 text-xs font-medium text-brand-black">
                  {passwordErrors.currentPassword.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="settings-new-password"
                className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
              >
                New Password *
              </label>
              <div className="relative mt-1.5">
                <input
                  id="settings-new-password"
                  type={showNewPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  {...registerPassword('newPassword', {
                    required: 'New password is required',
                    minLength: { value: 8, message: 'Minimum 8 characters required' },
                    maxLength: { value: 128, message: 'Password cannot exceed 128 characters' },
                    validate: {
                      complexity: (val) =>
                        (/[A-Z]/.test(val) &&
                          /[a-z]/.test(val) &&
                          /[0-9]/.test(val) &&
                          /[^A-Za-z0-9]/.test(val)) ||
                        'Must include uppercase, lowercase, number, and special character',
                      different: (val) =>
                        !currentPasswordValue ||
                        val !== currentPasswordValue ||
                        'New password must be different from current password',
                    },
                  })}
                  className={`w-full rounded-lg border bg-brand-white py-2.5 pl-3 pr-10 text-sm text-brand-black focus:outline-none transition-colors ${
                    passwordErrors.newPassword
                      ? 'border-brand-black ring-1 ring-brand-black'
                      : 'border-brand-border focus:border-brand-black'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-brand-charcoal hover:text-brand-black focus:outline-none"
                >
                  {showNewPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {passwordErrors.newPassword && (
                <p className="mt-1 text-xs font-medium text-brand-black">
                  {passwordErrors.newPassword.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="settings-confirm-password"
                className="block text-xs font-semibold uppercase tracking-wider text-brand-black"
              >
                Confirm New Password *
              </label>
              <div className="relative mt-1.5">
                <input
                  id="settings-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  {...registerPassword('confirmPassword', {
                    required: 'Please confirm your new password',
                    validate: (val) => val === newPasswordValue || 'Passwords do not match',
                  })}
                  className={`w-full rounded-lg border bg-brand-white py-2.5 pl-3 pr-10 text-sm text-brand-black focus:outline-none transition-colors ${
                    passwordErrors.confirmPassword
                      ? 'border-brand-black ring-1 ring-brand-black'
                      : 'border-brand-border focus:border-brand-black'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword ? 'Hide confirm new password' : 'Show confirm new password'
                  }
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-brand-charcoal hover:text-brand-black focus:outline-none"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {passwordErrors.confirmPassword && (
                <p className="mt-1 text-xs font-medium text-brand-black">
                  {passwordErrors.confirmPassword.message}
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={savingPassword}
                className="min-h-[42px] w-full sm:w-auto rounded-lg border border-brand-black bg-brand-black px-5 py-2 text-xs font-semibold uppercase tracking-wider text-brand-white hover:bg-brand-charcoal transition-colors disabled:opacity-50"
              >
                {savingPassword ? 'Updating...' : 'Change Password'}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
