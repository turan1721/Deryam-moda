'use client'
import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'

export default function Hesabim(){
  const [customer,setCustomer]=useState<any>(null)
  const [orders,setOrders]=useState<any[]>([])

  useEffect(()=>{
    const c=localStorage.getItem('deryam_customer')
    if(c) setCustomer(JSON.parse(c))
    fetch('/api/orders').then(r=>r.json()).then(setOrders)
  },[])

  return <><Header/><section className="section">
    <div className="sectionTitle"><h2>Hesabım</h2><span>Sipariş ve hesap bilgileri</span></div>
    <div className="accountGrid">
      <div className="accountCard"><h3>Müşteri Bilgileri</h3><br/>{customer ? <><p><b>Ad Soyad:</b> {customer.name}</p><p><b>Telefon:</b> {customer.phone}</p></> : <><p>Henüz giriş yapılmadı.</p><br/><Link className="btn btnGold" href="/giris">Giriş Yap</Link></>}</div>
      <div className="accountCard"><h3>Hızlı İşlemler</h3><br/><Link className="btn btnGold" href="/urunler">Alışverişe Devam</Link>{' '}<Link className="btn" href="/siparis-takip">Sipariş Takip</Link></div>
    </div>
    <br/><br/>
    <div className="panel"><h3>Siparişlerim</h3><br/><table className="table"><thead><tr><th>Sipariş No</th><th>Müşteri</th><th>Tutar</th><th>Durum</th><th>Tip</th></tr></thead><tbody>{orders.map(o=><tr key={o.id}><td>{o.id}</td><td>{o.customer}</td><td>{o.total.toLocaleString('tr-TR')} TL</td><td><span className="orderStatus">{o.status}</span></td><td>{o.isGuest ? 'Kayıtsız' : 'Üye'}</td></tr>)}</tbody></table></div>
  </section><Footer/></>
}
