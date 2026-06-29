import Header from '../components/Header'
import Footer from '../components/Footer'
import { getProducts } from '../lib/products'
import ProductListClient from './ProductListClient'

export default function Urunler(){
  const products = getProducts()
  return (<><Header/><section className="section"><div className="sectionTitle"><h2>Ürünler</h2><span>Arama, kategori ve fiyat filtreleme</span></div><ProductListClient products={products}/></section><Footer/></>)
}
