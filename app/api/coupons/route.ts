import { NextResponse } from 'next/server'
import { getCoupons, saveCoupons } from '../../lib/coupons'

export async function GET(){
  return NextResponse.json(getCoupons())
}

export async function POST(request: Request){
  const body = await request.json()
  const coupons = getCoupons()
  const existing = coupons.find(c => c.code.toUpperCase() === String(body.code).toUpperCase())
  if(existing) return NextResponse.json({error:'Bu kupon zaten var'}, {status:400})

  const coupon = {
    code: String(body.code || '').toUpperCase(),
    type: body.type || 'percent',
    value: Number(body.value || 0),
    active: true
  }
  coupons.unshift(coupon)
  saveCoupons(coupons)
  return NextResponse.json(coupon)
}

export async function PUT(request: Request){
  const body = await request.json()
  const coupons = getCoupons().map(c => c.code === body.code ? {...c, active: Boolean(body.active)} : c)
  saveCoupons(coupons)
  return NextResponse.json({ok:true})
}

export async function DELETE(request: Request){
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  saveCoupons(getCoupons().filter(c => c.code !== code))
  return NextResponse.json({ok:true})
}
