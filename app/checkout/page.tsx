'use client'
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'

export default function Checkout(){
  const [done,setDone]=useState<any>(null)
  const [loading,setLoading]=useState(false)
  const [provider,setProvider]=useState('paytr')
  const [form,setForm]=useState({customer:'', phone:'', email:'', address:''})
  const [isGuest,setIsGuest]=useState(true)

  async function createOrder(e:any){
    e.preventDefault()
    setLoading(true)

    const orderRes = await fetch('/api/orders', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({
        ...form,
        total: 1399.90,
        items:['Çiçek Desenli Kruvaze Midi Elbise'],
        isGuest
      })
    })
    const order = await orderRes.json()

    const payRes = await fetch('/api/payment/' + provider, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({
        orderId: order.id,
        customer: form.customer,
        phone: form.phone,
        email: form.email,
        total: 1399.90
      })
    })

    const pay = await payRes.json()
    setDone({ order, pay })
    setLoading(false)

    if(pay.redirectUrl){
      window.location.href = pay.redirectUrl
    }
  }

  return <><Header/><section className="section">
    <div className="sectionTitle"><h2>Güvenli Ödeme</h2><span>PayTR + iyzico destekli ödeme hazırlığı</span></div>
    {done ? <div className="accountCard"><h3>Sipariş oluşturuldu ✅</h3><br/><p>Sipariş No: <b>{done.order.id}</b></p><p>Ödeme: {done.pay.provider}</p><br/><Link className="btn btnGold" href="/siparis-takip">Siparişi Takip Et</Link></div> :
    <div className="cartGrid">
      <div className="cartBox">
        <span className="guestBadge">Kayıtsız Devam Et Aktif</span>
        <h3>Teslimat Bilgileri</h3><br/>
        <label><input type="checkbox" checked={isGuest} onChange={e=>setIsGuest(e.target.checked)}/> Üye olmadan sipariş ver</label><br/><br/>
        <form className="formGrid" onSubmit={createOrder}>
          <input placeholder="Ad Soyad" value={form.customer} onChange={e=>setForm({...form,customer:e.target.value})} required/>
          <input placeholder="Telefon" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required/>
          <input placeholder="E-posta" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
          <textarea placeholder="Adres" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}></textarea>

          <h3>Ödeme Yöntemi</h3>
          <label><input type="radio" name="provider" checked={provider==='paytr'} onChange={()=>setProvider('paytr')}/> PayTR ile Öde</label>
          <label><input type="radio" name="provider" checked={provider==='iyzico'} onChange={()=>setProvider('iyzico')}/> iyzico ile Öde</label>

          <button className="btn btnGold" disabled={loading}>{loading ? 'Yönlendiriliyor...' : 'Ödemeye Geç'}</button>
        </form>
      </div>
      <div className="payBox">
        <h3>Ödeme Güvencesi</h3><br/>
        <p>✅ PayTR desteği</p>
        <p>✅ iyzico desteği</p>
        <p>✅ 3D Secure hazırlığı</p>
        <p>✅ Başarılı / başarısız ödeme sayfaları</p><br/>
        <p>Toplam: <b>1.399,90 TL</b></p>
        <p className="notice">Şu an demo modundadır. Canlı ödeme için mağaza anahtarları eklenecek.</p>
      </div>
    </div>}
  </section><Footer/></>
}
