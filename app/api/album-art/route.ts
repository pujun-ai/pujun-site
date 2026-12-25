import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'edge'

export async function GET(req: NextRequest) {
  const artist = req.nextUrl.searchParams.get('artist')
  const album = req.nextUrl.searchParams.get('album')

  if (!artist || !album) return new NextResponse(null, { status: 400 })

  try {
    const query = encodeURIComponent(`${artist} ${album}`)
    const searchRes = await fetch(
      `https://itunes.apple.com/search?term=${query}&entity=album&limit=5&media=music`,
      { headers: { 'User-Agent': 'Mozilla/5.0' } }
    )
    if (!searchRes.ok) return new NextResponse(null, { status: 502 })

    const data = await searchRes.json() as { results?: { artistName?: string; collectionName?: string; artworkUrl100?: string }[] }
    const result = data.results?.[0]
    const artUrl = result?.artworkUrl100?.replace('100x100bb', '600x600bb')

    if (!artUrl) return new NextResponse(null, { status: 404 })

    const imgRes = await fetch(artUrl)
    if (!imgRes.ok) return new NextResponse(null, { status: 502 })

    return new NextResponse(imgRes.body, {
      headers: {
        'Content-Type': imgRes.headers.get('Content-Type') ?? 'image/jpeg',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch {
    return new NextResponse(null, { status: 500 })
  }
}
