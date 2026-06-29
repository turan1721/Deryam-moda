import Link from 'next/link'
import ShopActions from './ShopActions'

export default function ProductCard({ p }: { p:any }){
  return <article className="product">
    <Link href={`/urun/${p.id}`}>
      <div className="pimg">{p.image?.startsWith('/uploads/') ? <img src={p.image} alt={p.name}/> : p.image}</div>
    </Link>
    <div className="pbody">
      <span className="badge">{p.badge}</span>
      <h3>{p.name}</h3>
      <p className="muted">{p.category} • {p.sizes}</p>
      <p className="price">{p.price.toLocaleString('tr-TR')} TL {p.oldPrice ? <span className="old">{p.oldPrice.toLocaleString('tr-TR')} TL</span> : null}</p>
      <Link className="btn" href={`/urun/${p.id}`}>İncele</Link>
      <ShopActions product={p}/>
    </div>
  </article>
}
