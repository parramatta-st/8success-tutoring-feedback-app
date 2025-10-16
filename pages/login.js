
import { useState } from 'react';
import '../styles.css';

export default function Login() {
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState('');
  async function submit(e){ e.preventDefault(); setError(''); 
    const r = await fetch('/api/login',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({password:pwd})});
    if (r.ok){ window.location.href = '/'; } else { const t = await r.json().catch(()=>({})); setError(t.error||'Login failed'); }
  }
  return (
    <div className="container">
      <div className="card">
        <div className="brand"><img src="/logo.svg" alt="logo"/><h2>Success Tutoring</h2></div>
        <h3>Staff Login</h3>
        <form onSubmit={submit}>
          <label>Password</label>
          <input type="password" value={pwd} onChange={e=>setPwd(e.target.value)} />
          <div className="flex right" style={{marginTop:8}}><button className="primary" type="submit">Enter</button></div>
          {error && <div className="warn" style={{marginTop:8}}>{error}</div>}
        </form>
      </div>
    </div>
  );
}
