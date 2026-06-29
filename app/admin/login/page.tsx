'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
export default function Login(){
  const router = useRouter(); const [user,setUser]=useState(''); const [pass,setPass]=useState(''); const [err,setErr]=useState('')
  function submit(e:any){ e.preventDefault(); if(user==='admin' && pass==='123456'){ localStorage.setItem('deryam_admin','ok'); router.push('/admin') } else setErr('Kullanıcı adı veya şifre hatalı') }
  return <div className="loginPage"><div className="loginBox"><h1>DERYAM MODA</h1><p>Yönetim Paneli Girişi</p><form className="formGrid" onSubmit={submit}><input placeholder="Kullanıcı adı" value={user} onChange={e=>setUser(e.target.value)} /><input placeholder="Şifre" type="password" value={pass} onChange={e=>setPass(e.target.value)} />{err && <div className="notice">{err}</div>}<button className="btn btnGold">Giriş Yap</button></form><br/><p><b>Demo:</b> admin / 123456</p></div></div>
}
