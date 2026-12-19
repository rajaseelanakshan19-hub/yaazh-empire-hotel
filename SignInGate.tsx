import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth';
import { Mail, Lock, User, Globe, ArrowRight, Eye, EyeOff, Sun, Moon } from 'lucide-react';
import { auth, googleProvider, facebookProvider } from '../firebase';
import { YaazhLogo, HeritageDivider } from './TamilMotifs';
import { Language, TranslationPack } from '../i18n/translations';

interface SignInGateProps {
  backgroundImage: string;
  customLogoUrl?: string | null;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  themeT?: TranslationPack['theme'];
  t: TranslationPack['auth'];
}

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: 'si', label: 'සිංහල' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'en', label: 'English' },
];

export function SignInGate({
  backgroundImage,
  customLogoUrl,
  language,
  onLanguageChange,
  theme = 'light',
  onToggleTheme,
  themeT,
  t,
}: SignInGateProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loadingProvider, setLoadingProvider] = useState<'google' | 'facebook' | 'email' | null>(
    null
  );
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const mapAuthError = (err: unknown): string => {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code)
        : '';

    switch (code) {
      case 'auth/popup-closed-by-user':
      case 'auth/cancelled-popup-request':
        return t.errPopupClosed;
      case 'auth/operation-not-allowed':
        return t.errProviderDisabled;
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return t.errInvalidCreds;
      case 'auth/email-already-in-use':
        return t.errEmailInUse;
      case 'auth/weak-password':
        return t.errWeakPassword;
      case 'auth/account-exists-with-different-credential':
        return t.errAccountExistsDiff;
      case 'auth/popup-blocked':
        return t.errPopupBlocked;
      default:
        return err instanceof Error ? err.message : t.errGeneric;
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setNotice('');
    setLoadingProvider('google');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoadingProvider(null);
    }
  };

  const handleFacebookSignIn = async () => {
    setError('');
    setNotice('');
    setLoadingProvider('facebook');
    try {
      await signInWithPopup(auth, facebookProvider);
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoadingProvider(null);
    }
  };

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (!email.trim() || !password) {
      setError(t.errFillFields);
      return;
    }
    if (mode === 'signup' && !fullName.trim()) {
      setError(t.errFillName);
      return;
    }

    setLoadingProvider('email');
    try {
      if (mode === 'signup') {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(cred.user, { displayName: fullName.trim() });
        try {
          await sendEmailVerification(cred.user);
        } catch {
          // verification email send failure shouldn't block entry
        }
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setLoadingProvider(null);
    }
  };

  const handleForgotPassword = async () => {
    setError('');
    setNotice('');
    if (!email.trim()) {
      setError(t.errEnterEmailForReset);
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setNotice(t.resetSent);
    } catch (err) {
      setError(mapAuthError(err));
    }
  };

  return (
    <div className="min-h-screen w-full relative flex flex-col justify-between bg-[#170D08] text-[#FAF6F0] overflow-x-hidden">
      {/* Background Hotel Courtyard Backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105 opacity-45 pointer-events-none"
        style={{ backgroundImage: `url(${backgroundImage})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#170D08]/92 via-[#1F120C]/80 to-[#170D08]/96 pointer-events-none"
        aria-hidden="true"
      />

      {/* Top 3-Language Switcher Bar */}
      <header className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <YaazhLogo size="sm" customLogoUrl={customLogoUrl} />
          <span className="font-serif text-sm sm:text-base font-semibold tracking-[0.14em] text-[#E2C382] whitespace-nowrap">
            YAAZH EMPIRE HOTEL
          </span>
        </div>

        <div className="flex items-center gap-3">
          {onToggleTheme && themeT && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? themeT.switchToLight : themeT.switchToDark}
              title={theme === 'dark' ? themeT.switchToLight : themeT.switchToDark}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-[#C89D54]/35 bg-[#1B100A]/80 text-[11px] font-medium text-[#E2C382] hover:bg-[#C89D54] hover:text-[#170D08] transition-colors cursor-pointer whitespace-nowrap"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{theme === 'dark' ? themeT.lightLabel : themeT.darkLabel}</span>
            </button>
          )}

          <div
            className="flex items-center gap-1.5 text-[11px]"
            role="group"
            aria-label="Language selection"
          >
            <Globe className="w-3.5 h-3.5 text-[#C89D54] mr-1 shrink-0" />
            {LANGUAGES.map((lang, idx) => {
              const isSelected = language === lang.code;
              return (
                <div key={lang.code} className="flex items-center">
                  <button
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    className={`px-2 py-0.5 rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#C89D54] text-[#170D08] font-semibold'
                        : 'text-[#FAF6F0]/80 hover:text-[#E2C382]'
                    }`}
                  >
                    {lang.label}
                  </button>
                  {idx < LANGUAGES.length - 1 && (
                    <span className="text-[#C89D54]/35 ml-1.5" aria-hidden="true">
                      /
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Centered Sign-In Gate Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[460px] bg-[#FAF6F0] dark:bg-[#1B100A] text-[#24150E] dark:text-[#FAF6F0] rounded-sm border border-[#C89D54]/45 shadow-[0_30px_80px_rgba(0,0,0,0.55)] overflow-hidden transition-colors duration-300"
        >
          {/* Card Header */}
          <div className="bg-[#24150E] text-[#FAF6F0] px-7 pt-7 pb-6 text-center border-b border-[#C89D54]/25">
            <div className="flex justify-center mb-3">
              <YaazhLogo size="lg" customLogoUrl={customLogoUrl} />
            </div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#E2C382] font-medium">
              {t.gateKicker}
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF6F0] mt-1 [text-wrap:balance]">
              {t.gateTitle}
            </h1>
            <HeritageDivider tone="light" className="mt-3 mb-2" />
            <p className="text-xs text-[#FAF6F0]/78 leading-relaxed">
              {t.gateSubtitle}
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            {/* Social Sign-In Buttons */}
            <div className="space-y-3">
              <button
                type="button"
                disabled={loadingProvider !== null}
                onClick={handleGoogleSignIn}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 text-sm font-semibold text-[#24150E] dark:text-[#FAF6F0] bg-[#FFFFFF] dark:bg-[#26160E] border border-[#24150E]/18 dark:border-[#C89D54]/35 hover:border-[#C89D54] hover:bg-[#FAF6F0] dark:hover:bg-[#311C12] rounded-sm transition-all cursor-pointer disabled:opacity-60"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                  />
                </svg>
                <span>
                  {loadingProvider === 'google' ? t.signingIn : t.continueGoogle}
                </span>
              </button>

              <button
                type="button"
                disabled={loadingProvider !== null}
                onClick={handleFacebookSignIn}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#1877F2] hover:bg-[#1565D8] rounded-sm transition-all cursor-pointer disabled:opacity-60"
              >
                <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>
                  {loadingProvider === 'facebook' ? t.signingIn : t.continueFacebook}
                </span>
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-[#24150E]/15 dark:border-[#C89D54]/25" />
              <span className="shrink mx-3 text-[11px] uppercase tracking-[0.16em] text-[#6E5343] dark:text-[#E2C382]/80 font-medium">
                {t.orEmail}
              </span>
              <div className="flex-grow border-t border-[#24150E]/15 dark:border-[#C89D54]/25" />
            </div>

            {/* Mode Toggle: Sign In / Create Account */}
            <div className="flex p-1 bg-[#E8DDD0] dark:bg-[#140B06] rounded-sm">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError('');
                  setNotice('');
                }}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                  mode === 'signin'
                    ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08]'
                    : 'text-[#4B3427] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0]'
                }`}
              >
                {t.signInTab}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError('');
                  setNotice('');
                }}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-[#24150E] dark:bg-[#C89D54] text-[#E2C382] dark:text-[#170D08]'
                    : 'text-[#4B3427] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0]'
                }`}
              >
                {t.signUpTab}
              </button>
            </div>

            {/* Error or Notice */}
            {error && (
              <p className="text-xs text-[#9A2D24] dark:text-red-200 bg-[#9A2D24]/8 dark:bg-red-950/60 border border-[#9A2D24]/25 dark:border-red-400/35 px-3 py-2.5 rounded-sm leading-relaxed">
                {error}
              </p>
            )}
            {notice && (
              <p className="text-xs text-[#24150E] dark:text-[#E2C382] bg-[#C89D54]/20 border border-[#C89D54]/50 px-3 py-2.5 rounded-sm leading-relaxed">
                {notice}
              </p>
            )}

            {/* Email & Password Form */}
            <form onSubmit={handleEmailSubmit} className="space-y-3.5" noValidate>
              {mode === 'signup' && (
                <div>
                  <label htmlFor="gate-name" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                    {t.fullNameLabel}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="gate-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Aaravindhan Selvam"
                      className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="gate-email" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                  {t.emailLabel}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="gate-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="guest@example.com"
                    className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="gate-password" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85">
                    {t.passwordLabel}
                  </label>
                  {mode === 'signin' && (
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-[11px] font-medium text-[#9D7635] dark:text-[#E2C382] hover:text-[#24150E] dark:hover:text-[#FAF6F0] underline underline-offset-2 cursor-pointer"
                    >
                      {t.forgotPassword}
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#9D7635] dark:text-[#E2C382] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="gate-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-10 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#140B06] border border-[#24150E]/18 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E5343] dark:text-[#E7D8C5]/75 hover:text-[#24150E] dark:hover:text-[#FAF6F0] p-1 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loadingProvider !== null}
                className="w-full py-3 px-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <span>
                  {loadingProvider === 'email'
                    ? t.signingIn
                    : mode === 'signin'
                      ? t.signInEmailBtn
                      : t.createAccountBtn}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </motion.div>
      </main>

      <footer className="relative z-10 text-center py-4 px-4 text-[11px] text-[#FAF6F0]/60">
        Nallur Heritage Quarter · Jaffna, Sri Lanka
      </footer>
    </div>
  );
}
