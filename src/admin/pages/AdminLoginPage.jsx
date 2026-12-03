import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import loginOuterBg from '../../assets/admin-login-bg.jpg';
import loginCrossMountain from '../../assets/admin-login-cross.jpg';
import { BrandLogo } from '../../components/BrandLogo';
import { AlertBanner } from '../../components/ui/AlertBanner';
import { useAuth } from '../../hooks/useAuth';
import { extractApiError } from '../../utils/formatters';

export function AdminLoginPage() {
  const { login, sessionNotice, clearSessionNotice } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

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
      await login({
        email: values.email.trim(),
        password: values.password,
      });
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setServerError(extractApiError(error, 'Unable to sign in. Please check your credentials.'));
    }
  }

  return (
    <div className="relative min-h-screen md:h-screen w-full flex items-center justify-center overflow-x-hidden md:overflow-hidden bg-[#F5F5F5] px-4 py-4 sm:px-6 sm:py-6">
      {/* Subtle monochrome outer mountain background */}
      <img
        src={loginOuterBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-30 select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-white/75 via-[#F5F5F5]/65 to-[#E5E5E5]/70"
      />

      {/* Centered Compact Split-Screen Card */}
      <div className="relative z-10 flex w-full max-w-[920px] overflow-hidden rounded-[20px] bg-brand-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.12)] md:h-[min(580px,calc(100vh-2.5rem))]">
        {/* Left Panel (36%) – Mountain & Cross Image + Tagline */}
        <div className="relative hidden md:block md:w-[36%] shrink-0 overflow-hidden bg-[#F5F5F5]">
          <img
            src={loginCrossMountain}
            alt="Monochrome mountain landscape with cross"
            className="absolute inset-0 h-full w-full object-cover object-[72%_bottom]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-brand-white/30 to-transparent"
          />

          <div className="relative z-10 flex flex-col items-center px-5 pt-20 lg:pt-24 text-center">
            <p className="font-serif italic font-medium text-[19px] lg:text-[21px] leading-[1.38] tracking-[0.01em] text-brand-black">
              Rooted in the Word.
              <br />
              United in Worship.
              <br />
              Driven by Outreach.
            </p>
            <span className="mt-4 block h-[1.5px] w-12 bg-brand-black" aria-hidden="true" />
          </div>
        </div>

        {/* Right Panel (64%) – Login Form */}
        <div className="flex w-full flex-col justify-center overflow-y-auto bg-brand-white px-6 py-6 sm:px-10 sm:py-7 md:w-[64%] lg:px-14 lg:py-8">
          <div className="mx-auto w-full max-w-[440px]">
            {/* Centered Phoenix Logo */}
            <div className="flex justify-center">
              <BrandLogo sizeClass="h-24 sm:h-28" className="-mt-4 -mb-3" />
            </div>

            {/* Heading & Supporting Copy */}
            <div className="mt-2.5">
              <h1 className="font-sans text-[26px] sm:text-[30px] lg:text-[32px] font-bold tracking-tight leading-[1.15] text-brand-black">
                Admin Sign In
              </h1>
              <p className="mt-1.5 font-sans text-[14px] lg:text-[15px] leading-[1.45] text-[#555555]">
                Access the administration panel to manage enquiries and website content.
              </p>
            </div>

            {(sessionNotice || serverError) && (
              <div className="mt-3.5 space-y-2">
                {sessionNotice && (
                  <AlertBanner variant="info" message={sessionNotice} onDismiss={clearSessionNotice} />
                )}
                {serverError && (
                  <AlertBanner
                    variant="error"
                    message={serverError}
                    onDismiss={() => setServerError('')}
                  />
                )}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3.5" noValidate>
              {/* Email Address */}
              <div>
                <label
                  htmlFor="admin-email"
                  className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-brand-black"
                >
                  <Mail className="h-3.5 w-3.5 text-brand-black" aria-hidden="true" />
                  <span>Email Address</span>
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555555]"
                    aria-hidden="true"
                  />
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    {...register('email', {
                      required: 'Email address is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email address',
                      },
                    })}
                    className={`h-[44px] lg:h-[46px] w-full rounded-[10px] border bg-brand-white pl-10 pr-4 text-sm text-brand-black placeholder:text-[#777777] focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-brand-black ring-1 ring-brand-black'
                        : 'border-[#D9D9D9] focus:border-brand-black'
                    }`}
                    placeholder="admin@wowfellowship.org"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-brand-black">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="admin-password"
                  className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.06em] text-brand-black"
                >
                  <Lock className="h-3.5 w-3.5 text-brand-black" aria-hidden="true" />
                  <span>Password</span>
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555555]"
                    aria-hidden="true"
                  />
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    aria-invalid={Boolean(errors.password)}
                    {...register('password', {
                      required: 'Password is required',
                    })}
                    className={`h-[44px] lg:h-[46px] w-full rounded-[10px] border bg-brand-white pl-10 pr-11 text-sm text-brand-black placeholder:text-[#777777] focus:outline-none transition-colors ${
                      errors.password
                        ? 'border-brand-black ring-1 ring-brand-black'
                        : 'border-[#D9D9D9] focus:border-brand-black'
                    }`}
                    placeholder="Enter password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 flex items-center px-3.5 text-[#555555] hover:text-brand-black focus:outline-none transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs font-medium text-brand-black">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Sign In Button */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-[48px] lg:h-[50px] w-full items-center justify-center gap-2 rounded-[10px] bg-brand-black px-5 text-xs font-semibold uppercase tracking-[0.08em] text-brand-white hover:bg-[#222222] transition-colors disabled:opacity-50"
                >
                  <span>{isSubmitting ? 'Signing In...' : 'Sign In'}</span>
                  {!isSubmitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                </button>
              </div>
            </form>

            {/* Return to Public Website */}
            <div className="mt-5 border-t border-[#E5E5E5] pt-4 text-center">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#555555] hover:text-brand-black transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Return to Public Website</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
