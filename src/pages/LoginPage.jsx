import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, House, LoaderCircle, Mail, LockKeyhole } from 'lucide-react';
import { supabase } from '../supabase';

export default function LoginPage({ onBack, onSignedIn, signedInEmail }) {
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    setMessage(''); setError('');
    if (!supabase) { setError('ระบบเข้าสู่ระบบยังไม่ได้เชื่อมต่อ กรุณาลองใหม่ภายหลัง'); return; }
    setBusy(true);
    try {
      if (mode === 'reset') {
        const { error: authError } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.href });
        if (authError) throw authError;
        setMessage('ส่งลิงก์เปลี่ยนรหัสผ่านไปยังอีเมลแล้ว');
      } else if (mode === 'signup') {
        const { data, error: authError } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.href } });
        if (authError) throw authError;
        if (data.session) onSignedIn();
        else setMessage('สมัครเรียบร้อยแล้ว กรุณาตรวจสอบอีเมลเพื่อยืนยันบัญชี');
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
        onSignedIn();
      }
    } catch (authError) { setError(authError.message || 'ทำรายการไม่สำเร็จ กรุณาลองอีกครั้ง'); }
    finally { setBusy(false); }
  }

  if (signedInEmail) return <section className="auth-card card"><div className="brand-mark"><House size={30} /></div><h2>คุณเข้าสู่ระบบแล้ว</h2><p className="muted">{signedInEmail}</p><button className="primary-button" onClick={onBack} type="button">กลับไปหน้าหลัก</button></section>;
  const title = mode === 'signup' ? 'Create your account' : mode === 'reset' ? 'Reset password' : 'Welcome home';
  return <section className="auth-wrap">
    <button className="back-link" onClick={onBack} type="button"><ArrowLeft size={16} /> กลับหน้าหลัก</button>
    <div className="brand-mark"><House size={30} /></div>
    <p className="brand-name">NESTORA</p><small className="brand-subtitle">SMART HOME CONTROLLER</small>
    <div className="auth-intro"><h2>{title}</h2><p>{mode === 'signup' ? 'Create an account to make your home yours.' : mode === 'reset' ? 'We’ll send you a secure reset link.' : 'Sign in to control your smart home.'}</p></div>
    <form onSubmit={submit} className="auth-form">
      <label>Email address<span className="input-wrap"><Mail size={17}/><input autoComplete="email" onChange={e => setEmail(e.target.value)} placeholder="name@example.com" required type="email" value={email}/></span></label>
      {mode !== 'reset' && <label>Password<span className="input-wrap"><LockKeyhole size={17}/><input autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength="6" onChange={e => setPassword(e.target.value)} placeholder={mode === 'signup' ? 'At least 6 characters' : 'Enter your password'} required type={showPassword ? 'text' : 'password'} value={password}/><button aria-label={showPassword ? 'Hide password' : 'Show password'} className="icon-button" onClick={() => setShowPassword(!showPassword)} type="button">{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button></span></label>}
      {error && <p className="form-message error" role="alert">{error}</p>}{message && <p className="form-message success" role="status">{message}</p>}
      <button className="primary-button" disabled={busy} type="submit">{busy ? <><LoaderCircle className="spin" size={18}/> Please wait…</> : mode === 'signup' ? 'Create account' : mode === 'reset' ? 'Send reset link' : 'Sign in'}</button>
    </form>
    {mode === 'signin' && <button className="text-button forgot" onClick={() => { setMode('reset'); setMessage(''); setError(''); }} type="button">Forgot password?</button>}
    <p className="auth-switch">{mode === 'signup' ? 'Already have an account?' : 'New to Nestora?'} <button className="text-button" onClick={() => { setMode(mode === 'signup' ? 'signin' : 'signup'); setMessage(''); setError(''); }} type="button">{mode === 'signup' ? 'Sign in' : 'Create account'}</button></p>
  </section>;
}
