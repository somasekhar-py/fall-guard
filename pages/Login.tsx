import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validate = () => {
    let isValid = true;
    if (!email) {
      setEmailError('Email is required');
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email');
      isValid = false;
    } else {
      setEmailError('');
    }

    if (!password) {
      setPasswordError('Password is required');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      isValid = false;
    } else {
      setPasswordError('');
    }
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center bg-background-light dark:bg-background-dark overflow-hidden transition-colors duration-300">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] h-[60%] w-[60%] rounded-full bg-primary/20 dark:bg-primary/20 blur-[120px] animate-pulse"></div>
        <div className="absolute -bottom-[10%] -right-[10%] h-[60%] w-[60%] rounded-full bg-danger-red/15 dark:bg-danger-red/15 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="relative z-10 flex h-full min-h-screen w-full flex-col justify-center px-6 py-12">
        <div className="flex w-full flex-1 flex-col justify-center max-w-sm mx-auto animate-fade-in-up">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center size-16 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-6 shadow-glow backdrop-blur-sm">
                <span className="material-symbols-outlined text-4xl text-primary">shield_with_heart</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">Welcome Back</h1>
            <p className="text-base text-slate-500 dark:text-slate-400">Please enter your details to sign in.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className={`material-symbols-outlined text-xl transition-colors ${emailError ? 'text-danger-red' : 'text-slate-400 dark:text-slate-500 group-focus-within:text-primary'}`}>mail</span>
                </div>
                <input 
                  id="email" 
                  name="email" 
                  type="email" 
                  placeholder="Email Address" 
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  className={`w-full bg-white dark:bg-component-dark border ${emailError ? 'border-danger-red focus:border-danger-red focus:ring-danger-red/50' : 'border-slate-200 dark:border-white/10 focus:border-primary focus:ring-primary/50'} text-slate-900 dark:text-white rounded-xl pl-12 pr-4 py-4 text-base focus:outline-none focus:ring-1 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-sm`}
                />
              </div>
              {emailError && <p className="text-xs text-danger-red ml-1 animate-fade-in-up" style={{ animationDuration: '0.3s' }}>{emailError}</p>}
            </div>
            
            <div className="space-y-1">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className={`material-symbols-outlined text-xl transition-colors ${passwordError ? 'text-danger-red' : 'text-slate-400 dark:text-slate-500 group-focus-within:text-primary'}`}>lock</span>
                </div>
                <input 
                  id="password" 
                  name="password" 
                  type="password" 
                  placeholder="Password" 
                  value={password}
                  onChange={(e) => {
                     setPassword(e.target.value);
                     if (passwordError) setPasswordError('');
                  }}
                  className={`w-full bg-white dark:bg-component-dark border ${passwordError ? 'border-danger-red focus:border-danger-red focus:ring-danger-red/50' : 'border-slate-200 dark:border-white/10 focus:border-primary focus:ring-primary/50'} text-slate-900 dark:text-white rounded-xl pl-12 pr-4 py-4 text-base focus:outline-none focus:ring-1 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-sm`}
                />
              </div>
               {passwordError && <p className="text-xs text-danger-red ml-1 animate-fade-in-up" style={{ animationDuration: '0.3s' }}>{passwordError}</p>}
            </div>

            <div className="flex items-center justify-between pt-2">
               <label className="flex items-center gap-2 cursor-pointer group select-none">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-primary bg-transparent focus:ring-offset-0 focus:ring-primary/50" />
                  <span className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-300 transition-colors">Remember me</span>
               </label>
              <button type="button" className="text-sm font-medium text-primary hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Forgot Password?</button>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className={`flex w-full items-center justify-center rounded-xl h-14 bg-primary text-white text-lg font-bold tracking-wide shadow-glow transition-all active:scale-[0.98] hover:bg-blue-600 disabled:opacity-70 disabled:cursor-not-allowed`}
            >
              {isLoading ? (
                <div className="size-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-background-light dark:bg-background-dark text-slate-500">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <button className="flex items-center justify-center gap-2 h-12 bg-white dark:bg-component-dark border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors active:scale-95 shadow-sm">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                <span className="text-sm font-medium text-slate-700 dark:text-white">Google</span>
             </button>
             <button className="flex items-center justify-center gap-2 h-12 bg-white dark:bg-component-dark border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors active:scale-95 shadow-sm">
                <span className="material-symbols-outlined text-slate-900 dark:text-white text-xl">apple</span>
                <span className="text-sm font-medium text-slate-700 dark:text-white">Apple</span>
             </button>
          </div>
        </div>

        <div className="mt-auto pt-8 text-center pb-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <p className="text-base text-slate-500 dark:text-slate-400">
            Don't have an account?{' '}
            <button onClick={() => navigate('/signup')} className="font-semibold text-primary hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Sign Up</button>
          </p>
        </div>
      </div>
    </div>
  );
};