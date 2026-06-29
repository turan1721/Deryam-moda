import { NextResponse } from 'next/server'
import { getOrders, saveOrders } from '../../lib/orders'

export async function GET(){
  return NextResponse.json(getOrders())
}

export async function POST(request: Request){
  const body = await request.json()
  const orders = getOrders()
  const newOrder = {
    id: 'DM-' + Date.now().toString().slice(-6),
    customer: body.customer || 'Kayıtsız Müşteri',
    phone: body.phone || '',
    email: body.email || '',
    total: Number(body.total || 1399.90),
    status: 'Hazırlanıyor',
    cargo: 'Kargo takip numarası eklenecek',
    items: body.items || ['Demo Ürün'],
    createdAt: new Date().toISOString().slice(0,10),
    isGuest: Boolean(body.isGuest)
  }
  orders.unshift(newOrder)
  saveOrders(orders)
  return NextResponse.json(newOrder)
}
