import { useEffect,useState } from 'react';
import type { FormEvent,ReactNode } from 'react';
import { supabase,backendReady } from './lib/supabase';
import { ArrowRight, Eye, EyeOff, Sparkles } from 'lucide-react';

export default function AuthGate({children}:{children:ReactNode}){
 const [session,setSession]=useState<any>(null);
 const [ready,setReady]=useState(false);
 const [mode,setMode]=useState<'login'|'signup'|'reset'>('login');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [username,setUsername]=useState('');
 const [displayName,setDisplayName]=useState('');
 const [showPassword,setShowPassword]=useState(false);
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 const [error,setError]=useState('');
 useEffect(()=>{ if(!supabase){setReady(true);return;} let alive=true; supabase.auth.getSession().then(({data})=>{if(alive){setSession(data.session);setReady(true)}}); const {data}=supabase.auth.onAuthStateChange((_event,next)=>{setSession(next);setReady(true)}); return ()=>{alive=false;data.subscription.unsubscribe()}; },[]);
 async function submit(e:FormEvent){e.preventDefault();if(!supabase)return;setBusy(true);setError('');setMessage('');try{
  if(mode==='signup'){const {data,error}=await supabase.auth.signUp({email,password,options:{data:{username:username.trim().toLowerCase(),display_name:displayName.trim()||username.trim()}}});if(error)throw error;if(data.session){setSession(data.session);setMessage('Account created. Welcome to CHAT.')}else setMessage('Check your email to confirm your account, then sign in.');}
  else if(mode==='login'){const {data,error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;setSession(data.session);}
  else {const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin});if(error)throw error;setMessage('Password reset link sent. Check your inbox.');}
 }catch(err){setError(err instanceof Error?err.message:'Something went wrong. Please try again.')}finally{setBusy(false)}}
 if(!backendReady)return <>{children}</>;
 if(!ready)return <div className="auth-loading"><div className="brand-mark">C<span>.</span></div><p>Preparing your workspace…</p></div>;
 if(session)return <>{children}</>;
 return <div className="auth-screen"><div className="auth-glow"/><div className="auth-card"><div className="auth-brand"><div className="brand-mark">C<span>.</span></div><b>CHAT</b></div><div className="auth-kicker"><Sparkles size={13}/> YOUR SPACE TO THINK & CONNECT</div><h1>{mode==='login'?'Welcome back.':mode==='signup'?'Your people are here.':'Reset your password.'}</h1><p className="auth-sub">{mode==='login'?'Sign in to pick up where you left off.':mode==='signup'?'Create an account and make CHAT yours.':'We’ll send you a secure reset link.'}</p>
 <form onSubmit={submit}>{mode==='signup'&&<><label>Display name<input value={displayName} onChange={e=>setDisplayName(e.target.value)} placeholder="How people see you" maxLength={50}/></label><label>Username<input value={username} onChange={e=>setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g,''))} placeholder="your_username" minLength={3} maxLength={24} required/></label></>}<label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required autoComplete="email"/></label>{mode!=='reset'&&<label>Password<div className="password-field"><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters" minLength={8} required autoComplete={mode==='signup'?'new-password':'current-password'}/><button type="button" onClick={()=>setShowPassword(!showPassword)}>{showPassword?<EyeOff size={16}/>:<Eye size={16}/>}</button></div></label>}
 {mode==='login'&&<button type="button" className="forgot" onClick={()=>{setMode('reset');setError('');setMessage('')}}>Forgot password?</button>}
 {error&&<div className="auth-error">{error}</div>}{message&&<div className="auth-success">{message}</div>}
 <button className="auth-submit" disabled={busy}>{busy?'Please wait…':mode==='login'?'Sign in':mode==='signup'?'Create account':'Send reset link'} <ArrowRight size={16}/></button></form>
 <div className="auth-switch">{mode==='login'?<>New to CHAT? <button onClick={()=>{setMode('signup');setMessage('');setError('')}}>Create an account</button></>:<>Already have an account? <button onClick={()=>{setMode('login');setMessage('');setError('')}}>Sign in</button></>}</div>
 <div className="auth-foot">By continuing, you agree to use CHAT respectfully and safely.</div></div><div className="auth-side-note">THINK. TALK. CONNECT.<span>— CHAT / 001</span></div></div>
}