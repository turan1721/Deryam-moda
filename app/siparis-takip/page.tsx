'use client'
import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function SiparisTakip(){
  const [orders,setOrders]=useState<any[]>([])
  const [query,setQuery]=useState('')
  useEffect(()=>{ fetch('/api/orders').then(r=>r.json()).then(setOrders) },[])
  const found = orders.find(o=>o.id.toLowerCase()===query.toLowerCase()) || orders[0]
  return <><Header/><section className="section"><div className="sectionTitle"><h2>Sipariş Takip</h2><span>Üye veya kayıtsız sipariş takibi</span></div><div className="accountCard"><div className="formGrid"><input placeholder="Sipariş numarası örn: DM-1001" value={query} onChange={e=>setQuery(e.target.value)}/></div><br/>{found && <><h3>{found.id}</h3><p><b>Müşteri:</b> {found.customer}</p><p><b>Tutar:</b> {found.total.toLocaleString('tr-TR')} TL</p><p><b>Durum:</b> <span className="orderStatus">{found.status}</span></p><p><b>Kargo:</b> {found.cargo}</p><div className="steps"><div className="step active">Sipariş Alındı</div><div className="step active">Hazırlanıyor</div><div className="step">Kargoda</div><div className="step">Teslim Edildi</div></div></>}</div></section><Footer/></>
}
