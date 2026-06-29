import { NextResponse } from 'next/server'

export async function POST(request: Request){
  const body = await request.json()

  // V8 demo ödeme akışı:
  // Gerçek iyzico canlı entegrasyonunda API key ve secret key gerekir.
  // Canlıya geçerken burada iyzico checkout form / ödeme başlatma işlemi yapılacak.

  return NextResponse.json({
    provider: 'iyzico',
    mode: 'demo',
    status: 'ready',
    message: 'iyzico demo ödeme akışı hazır. Canlı kullanım için iyzico API bilgileri eklenecek.',
    redirectUrl: '/odeme-basarili?provider=iyzico&order=' + (body.orderId || 'DM-DEMO')
  })
}
