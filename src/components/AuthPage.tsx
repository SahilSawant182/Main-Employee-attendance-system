import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ClipboardList, AlertCircle, CheckCircle } from 'lucide-react';

interface AuthPageProps {
  onLogin: (credentials: { email: string; password: string }) => void;
}

interface User {
  email: string;
  password: string;
  name: string;
  role: string;
}

export function AuthPage({ onLogin }: AuthPageProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [registeredUsers, setRegisteredUsers] = useState<User[]>([
    { email: 'admin@example.com', password: 'admin123', name: 'Admin User', role: 'Administrator' },
  ]);

  // Registration Form
  const [regForm, setRegForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'Supervisor',
  });

  // Login Form
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!regForm.name.trim()) {
      setError('Name is required');
      return;
    }
    if (!regForm.email.trim()) {
      setError('Email is required');
      return;
    }
    if (!regForm.password) {
      setError('Password is required');
      return;
    }
    if (regForm.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (regForm.password !== regForm.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Check if email already exists
    if (registeredUsers.some(u => u.email === regForm.email)) {
      setError('Email already registered');
      return;
    }

    // Register user
    const newUser: User = {
      email: regForm.email,
      password: regForm.password,
      name: regForm.name,
      role: regForm.role,
    };

    setRegisteredUsers([...registeredUsers, newUser]);
    setSuccess('✓ Registration successful! Please login with your credentials.');
    
    // Clear form
    setRegForm({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'Supervisor',
    });

    // Switch to login after 2 seconds
    setTimeout(() => {
      setIsRegistering(false);
      setSuccess('');
    }, 2000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!loginForm.email.trim()) {
      setError('Email is required');
      return;
    }
    if (!loginForm.password) {
      setError('Password is required');
      return;
    }

    // Check credentials
    const user = registeredUsers.find(
      u => u.email === loginForm.email && u.password === loginForm.password
    );

    if (!user) {
      setError('Invalid email or password');
      return;
    }

    // Successfully logged in
    onLogin({ email: loginForm.email, password: loginForm.password });
  };

  if (isRegistering) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 flex items-center justify-center p-4">
        <Card className="w-4/5 border-2 shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-blue-500 rounded-lg">
                <ClipboardList className="size-6 text-white" />
              </div>
              <CardTitle className="text-2xl">AttendanceTrack Pro</CardTitle>
            </div>
            <CardTitle>Create Account</CardTitle>
            <CardDescription>Register to get started with attendance tracking</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                <AlertCircle className="size-5 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {success && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2">
                <CheckCircle className="size-5 text-green-600 mt-0.5 flex-shrink-0" />
                <p className="text-green-700 text-sm">{success}</p>
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={regForm.name}
                  onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={regForm.email}
                  onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Role *</Label>
                <select
                  value={regForm.role}
                  onChange={(e) => setRegForm({ ...regForm, role: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="Supervisor">Supervisor</option>
                  <option value="Manager">Manager</option>
                  <option value="Administrator">Administrator</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password (min 6 characters)"
                  value={regForm.password}
                  onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password *</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={regForm.confirmPassword}
                  onChange={(e) => setRegForm({ ...regForm, confirmPassword: e.target.value })}
                />
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                Create Account
              </Button>

              <p className="text-center text-sm text-slate-600">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setIsRegistering(false);
                    setError('');
                    setSuccess('');
                  }}
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                >
                  Login here
                </button>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      <Card className="w-3/5 border-2 shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-blue-500 rounded-lg">
              <ClipboardList className="size-6 text-white" />
            </div>
            <CardTitle className="text-2xl">AttendanceTrack Pro</CardTitle>
          </div>
          <CardTitle>Login</CardTitle>
          <CardDescription>Sign in to access your attendance dashboard</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
              <AlertCircle className="size-5 text-red-600 mt-0.5 flex-shrink-0" />
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="login-email">Email</Label>
              <Input
                id="login-email"
                type="email"
                placeholder="Enter your email"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="login-password">Password</Label>
              <Input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              />
            </div>

            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Login
            </Button>

            <p className="text-center text-sm text-slate-600">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setIsRegistering(true);
                  setError('');
                }}
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Register here
              </button>
            </p>
          </form>

          {/* Demo credentials info */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm">
            <p className="font-semibold text-blue-900 mb-1">Demo Credentials:</p>
            <p className="text-blue-800">Email: admin@example.com</p>
            <p className="text-blue-800">Password: admin123</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
