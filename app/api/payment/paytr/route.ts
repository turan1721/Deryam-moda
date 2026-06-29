import { NextResponse } from 'next/server'

export async function POST(request: Request){
  const body = await request.json()

  // V8 demo ödeme akışı:
  // Gerçek PayTR canlı entegrasyonunda merchant_id, merchant_key ve merchant_salt gerekir.
  // Canlıya geçerken burada PayTR token oluşturma ve iframe yönlendirme işlemi yapılacak.

  return NextResponse.json({
    provider: 'paytr',
    mode: 'demo',
    status: 'ready',
    message: 'PayTR demo ödeme akışı hazır. Canlı kullanım için PayTR mağaza bilgileri eklenecek.',
    redirectUrl: '/odeme-basarili?provider=paytr&order=' + (body.orderId || 'DM-DEMO')
  })
}
