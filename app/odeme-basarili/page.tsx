import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'

export default function OdemeBasarili({ searchParams }: { searchParams:any }){
  return <><Header/><section className="section">
    <div className="accountCard">
      <h2>Ödeme Başarılı ✅</h2><br/>
      <p>Ödeme sağlayıcısı: <b>{searchParams.provider || 'demo'}</b></p>
      <p>Sipariş No: <b>{searchParams.order || 'DM-DEMO'}</b></p>
      <p>Siparişiniz hazırlanıyor durumuna alınmıştır.</p><br/>
      <Link className="btn btnGold" href="/siparis-takip">Siparişi Takip Et</Link>
    </div>
  </section><Footer/></>
}
