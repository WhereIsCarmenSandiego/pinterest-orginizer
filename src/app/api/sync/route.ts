import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { getPinterestBoards, getPinterestPins } from '@/lib/pinterest'

export async function POST(request: Request) {
  try {
    const { accessToken } = await request.json()

    if (!accessToken) {
      return NextResponse.json({ error: 'No access token' }, { status: 401 })
    }

    // Fetch boards from Pinterest
    const boards = await getPinterestBoards(accessToken)

    for (const board of boards) {
      // Save board to Supabase
      await supabaseAdmin.from('boards').upsert({
        id: board.id,
        name: board.name,
        description: board.description,
        pin_count: board.pin_counts?.total || 0,
        cover_image_url: board.media?.image_cover_url,
        synced_at: new Date().toISOString(),
      } as any)

      // Fetch pins for this board
      const pins = await getPinterestPins(accessToken, board.id)

      for (const pin of pins) {
        await supabaseAdmin.from('pins').upsert({
          id: pin.id,
          title: pin.title,
          description: pin.description,
          image_url: pin.media?.images?.['600x']?.url,
          board_id: board.id,
          board_name: board.name,
          source_url: pin.link,
          saved_at: pin.created_at,
          synced_at: new Date().toISOString(),
        } as any)
      }
    }

    return NextResponse.json({ success: true, boardCount: boards.length })
  } catch (error) {
    console.error('Sync error:', error)
    return NextResponse.json({ error: 'Sync failed' }, { status: 500 })
  }
}
