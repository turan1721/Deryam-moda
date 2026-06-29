import Header from '../../components/Header'
import Footer from '../../components/Footer'

export default function OdemeAyarlari(){
  return <><Header/><section className="section">
    <div className="sectionTitle"><h2>Ödeme Ayarları</h2><span>PayTR + iyzico</span></div>
    <div className="accountGrid">
      <div className="accountCard">
        <h3>PayTR</h3><br/>
        <p>Durum: <b>Demo mod hazır</b></p>
        <p>Gerekli bilgiler:</p>
        <p>Merchant ID</p>
        <p>Merchant Key</p>
        <p>Merchant Salt</p>
      </div>
      <div className="accountCard">
        <h3>iyzico</h3><br/>
        <p>Durum: <b>Demo mod hazır</b></p>
        <p>Gerekli bilgiler:</p>
        <p>API Key</p>
        <p>Secret Key</p>
        <p>Base URL</p>
      </div>
    </div>
    <div className="notice">Canlı ödeme için bu bilgiler .env.local dosyasına eklenecek. Güvenlik için panelden görünür şekilde saklanmamalı.</div>
  </section><Footer/></>
}
