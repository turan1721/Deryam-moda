import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'

export default function OdemeHatali(){
  return <><Header/><section className="section">
    <div className="accountCard">
      <h2>Ödeme Başarısız ❌</h2><br/>
      <p>Ödeme sırasında bir sorun oluştu. Tekrar deneyebilir veya WhatsApp destekten bize ulaşabilirsiniz.</p><br/>
      <Link className="btn btnGold" href="/checkout">Tekrar Dene</Link>
    </div>
  </section><Footer/></>
}
