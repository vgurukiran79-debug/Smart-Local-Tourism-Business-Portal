import { ShieldCheck } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';

export function AuthPage() {
  const { loginUser, registerUser, showToast } = usePortal();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState('');

  // Register state
  const [fullName, setFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [regError, setRegError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginEmail.trim())) {
      setLoginError('Please enter a valid email address.');
      return;
    }
    if (loginPassword.length < 4) {
      setLoginError('Password must be at least 4 characters for demo sign-in.');
      return;
    }
    const res = loginUser(loginEmail, loginPassword);
    if (!res.ok) {
      setLoginError(res.error || 'Unable to sign in.');
      return;
    }
    setLoginError('');
    navigate(res.user?.role === 'Admin' ? '/admin' : '/profile');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setRegError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail.trim())) {
      setRegError('Please enter a valid email address.');
      return;
    }
    if (!/^[+\d\s-]{8,16}$/.test(phone.trim())) {
      setRegError('Please enter a valid phone number.');
      return;
    }
    if (password.length < 6) {
      setRegError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setRegError('Passwords do not match.');
      return;
    }

    const res = registerUser({ fullName, email: regEmail, phone });
    if (!res.ok) {
      setRegError(res.error || 'Registration error.');
      return;
    }
    setRegError('');
    navigate('/profile');
  };

  const fillDemo = (type: 'tourist' | 'admin') => {
    setMode('login');
    setLoginError('');
    if (type === 'admin') {
      setLoginEmail('admin@smartlocaltourism.in');
      setLoginPassword('demo1234');
    } else {
      setLoginEmail('aarav.hegde@example.com');
      setLoginPassword('demo1234');
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
        {/* Demo Disclaimer */}
        <div className="flex items-start gap-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] p-3.5 text-xs text-zinc-600">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#11382B]" />
          <div>
            <span className="font-semibold text-zinc-900">Academic Demo Mode: </span>
            Authentication is simulated locally in your browser without a real server or password
            storage.
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="mt-6 grid grid-cols-2 rounded-xl bg-stone-100 p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`rounded-lg py-2 text-sm font-semibold transition-colors ${
              mode === 'login' ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`rounded-lg py-2 text-sm font-semibold transition-colors ${
              mode === 'register' ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600'
            }`}
          >
            Create Account
          </button>
        </div>

        {mode === 'login' ? (
          <form onSubmit={handleLogin} noValidate className="mt-6 space-y-4">
            <div>
              <h1 className="font-display text-2xl font-semibold text-zinc-900">Welcome back</h1>
              <p className="mt-1 text-xs text-zinc-500">
                Access your saved wishlist, reviews, and personalised destination matcher.
              </p>
            </div>

            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-zinc-800">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#11382B] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-sm font-medium text-zinc-800">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password"
                className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#11382B] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-zinc-700">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-stone-300 accent-[#11382B]"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => setForgotOpen((prev) => !prev)}
                className="font-medium text-[#11382B] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            {forgotOpen && (
              <div className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-3.5 text-xs">
                <p className="font-medium text-zinc-800">Demo Password Reset</p>
                <div className="mt-2 flex gap-2">
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="Enter account email"
                    className="flex-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      showToast(
                        'Demo reset link simulated',
                        forgotEmail ? `Reset preview sent to ${forgotEmail}` : 'Use any demo quick-fill account below.',
                        'info'
                      );
                      setForgotOpen(false);
                    }}
                    className="rounded-lg bg-[#11382B] px-3 py-1.5 font-semibold text-white"
                  >
                    Send
                  </button>
                </div>
              </div>
            )}

            {loginError && <p className="text-xs text-red-600">{loginError}</p>}

            <button
              type="submit"
              className="w-full rounded-lg bg-[#11382B] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0c291f]"
            >
              Login
            </button>

            <div className="border-t border-stone-100 pt-4">
              <p className="text-xs font-medium text-zinc-500">Quick-fill demo accounts:</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => fillDemo('tourist')}
                  className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-zinc-800 hover:border-[#11382B]"
                >
                  Fill Tourist Demo
                </button>
                <button
                  type="button"
                  onClick={() => fillDemo('admin')}
                  className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-zinc-800 hover:border-[#11382B]"
                >
                  Fill Admin Demo
                </button>
              </div>
            </div>

            <p className="text-center text-xs text-zinc-600">
              New to Smart Local Tourism?{' '}
              <button
                type="button"
                onClick={() => setMode('register')}
                className="font-semibold text-[#11382B] hover:underline"
              >
                Create an account
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegister} noValidate className="mt-6 space-y-4">
            <div>
              <h1 className="font-display text-2xl font-semibold text-zinc-900">
                Create your traveller account
              </h1>
              <p className="mt-1 text-xs text-zinc-500">
                Save favourite Karnataka spots and share destination reviews.
              </p>
            </div>

            <div>
              <label htmlFor="reg-name" className="block text-sm font-medium text-zinc-800">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Meera Nair"
                className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#11382B] focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-email" className="block text-sm font-medium text-zinc-800">
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="meera@example.com"
                  className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#11382B] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="reg-phone" className="block text-sm font-medium text-zinc-800">
                  Phone Number
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98450 11223"
                  className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#11382B] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-pass" className="block text-sm font-medium text-zinc-800">
                  Password
                </label>
                <input
                  id="reg-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#11382B] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="reg-confirm" className="block text-sm font-medium text-zinc-800">
                  Confirm Password
                </label>
                <input
                  id="reg-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat password"
                  className="mt-1.5 w-full rounded-lg border border-stone-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm focus:border-[#11382B] focus:outline-none"
                />
              </div>
            </div>

            {regError && <p className="text-xs text-red-600">{regError}</p>}

            <button
              type="submit"
              className="w-full rounded-lg bg-[#11382B] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0c291f]"
            >
              Create Account
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
