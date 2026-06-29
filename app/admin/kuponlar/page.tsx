'use client'
import { useEffect, useState } from 'react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

export default function Kuponlar(){
  const [coupons,setCoupons]=useState<any[]>([])
  const [form,setForm]=useState({code:'', type:'percent', value:''})

  async function load(){ const r=await fetch('/api/coupons'); setCoupons(await r.json()) }
  useEffect(()=>{ load() },[])

  async function add(e:any){
    e.preventDefault()
    await fetch('/api/coupons',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)})
    setForm({code:'', type:'percent', value:''})
    load()
  }

  async function toggle(c:any){
    await fetch('/api/coupons',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:c.code, active:!c.active})})
    load()
  }

  async function remove(code:string){
    await fetch('/api/coupons?code='+code,{method:'DELETE'})
    load()
  }

  return <><Header/><section className="section">
    <div className="sectionTitle"><h2>Kupon Yönetimi</h2><span>Kampanya ve indirimler</span></div>
    <div className="accountGrid">
      <div className="accountCard">
        <h3>Yeni Kupon</h3><br/>
        <form className="formGrid" onSubmit={add}>
          <input placeholder="Kupon kodu örn: YAZ10" value={form.code} onChange={e=>setForm({...form,code:e.target.value})} required/>
          <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
            <option value="percent">Yüzde İndirim</option>
            <option value="amount">TL İndirim</option>
            <option value="shipping">Kargo Kampanyası</option>
          </select>
          <input placeholder="Değer örn: 10" value={form.value} onChange={e=>setForm({...form,value:e.target.value})}/>
          <button className="btn btnGold">Kupon Ekle</button>
        </form>
      </div>
      <div className="accountCard">
        <h3>Aktif Kuponlar</h3><br/>
        <table className="table">
          <thead><tr><th>Kod</th><th>Tip</th><th>Değer</th><th>Durum</th><th></th></tr></thead>
          <tbody>{coupons.map(c=><tr key={c.code}><td>{c.code}</td><td>{c.type}</td><td>{c.value}</td><td>{c.active ? 'Aktif' : 'Pasif'}</td><td><button onClick={()=>toggle(c)}>Aç/Kapat</button> <button onClick={()=>remove(c.code)}>Sil</button></td></tr>)}</tbody>
        </table>
      </div>
    </div>
  </section><Footer/></>
}
