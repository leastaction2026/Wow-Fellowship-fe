import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../../components/BrandLogo';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { useAuth } from '../../hooks/useAuth';
import { extractApiError } from '../../utils/formatters';

export function AdminLoginPage() {
  const { login, sessionNotice, clearSessionNotice } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { email: '', password: '' },
  });

  const redirectTo = location.state?.from?.pathname || '/admin';

  async function onSubmit(values) {
    setServerError('');
    clearSessionNotice();
    try {
      await login(values);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setServerError(extractApiError(error, 'Unable to sign in. Please check your credentials.'));
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center bg-brand-light px-4 py-10 sm:py-12">
      <div className="mx-auto w-full max-w-md border border-brand-black bg-brand-white p-5 sm:p-8">
        <div className="border-b border-brand-border pb-5">
          <BrandLogo sizeClass="h-24 sm:h-28" className="-my-3 -ml-3" />
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-brand-black">
            Admin Sign In
          </h1>
          <p className="mt-1 text-sm text-brand-charcoal">
            Restricted access for authorized administrators of THE WoW FELLOWSHIP.
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {sessionNotice && (
            <AlertBanner variant="info" message={sessionNotice} onDismiss={clearSessionNotice} />
          )}
          {serverError && (
            <AlertBanner variant="error" message={serverError} onDismiss={() => setServerError('')} />
          )}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
          <div>
            <label htmlFor="admin-email" className="block text-xs font-semibold uppercase tracking-wider text-brand-black">
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              {...register('email', {
                required: 'Email address is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address',
                },
              })}
              className="mt-1.5 w-full border border-brand-border bg-brand-white px-3 py-2.5 text-sm text-brand-black focus:border-brand-black focus:outline-none"
              placeholder="admin@wowfellowship.org"
            />
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-brand-black">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold uppercase tracking-wider text-brand-black">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              {...register('password', {
                required: 'Password is required',
              })}
              className="mt-1.5 w-full border border-brand-border bg-brand-white px-3 py-2.5 text-sm text-brand-black focus:border-brand-black focus:outline-none"
              placeholder="Enter password"
            />
            {errors.password && (
              <p className="mt-1 text-xs font-medium text-brand-black">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full border border-brand-black bg-brand-black px-4 py-2.5 text-sm font-semibold uppercase tracking-wider text-brand-white hover:bg-brand-charcoal transition-colors disabled:opacity-50"
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 border-t border-brand-border pt-4 text-center">
          <Link to="/" className="text-xs font-medium text-brand-charcoal hover:text-brand-black">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
