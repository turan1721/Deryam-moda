'use client'
import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Giris(){
  const router = useRouter()
  const [name,setName]=useState('')
  const [phone,setPhone]=useState('')

  function submit(e:any){
    e.preventDefault()
    localStorage.setItem('deryam_customer', JSON.stringify({name, phone}))
    router.push('/hesabim')
  }

  return <><Header/><section className="section">
    <div className="sectionTitle"><h2>Müşteri Girişi</h2><span>Üyelik isteğe bağlıdır</span></div>
    <div className="accountGrid">
      <div className="accountCard">
        <h3>Üye Girişi / Kayıt Ol</h3><br/>
        <form className="formGrid" onSubmit={submit}>
          <input placeholder="Ad Soyad" value={name} onChange={e=>setName(e.target.value)} required/>
          <input placeholder="Telefon" value={phone} onChange={e=>setPhone(e.target.value)} required/>
          <button className="btn btnGold">Üye Olarak Devam Et</button>
        </form>
      </div>
      <div className="accountCard">
        <span className="guestBadge">Kayıtsız Alışveriş</span>
        <h3>Üye olmadan sipariş ver</h3><br/>
        <p>Müşteri isterse hesap oluşturmadan teslimat bilgilerini girerek sipariş verebilir.</p><br/>
        <Link className="btn btnGold" href="/checkout">Kayıtsız Devam Et</Link>
      </div>
    </div>
  </section><Footer/></>
}
