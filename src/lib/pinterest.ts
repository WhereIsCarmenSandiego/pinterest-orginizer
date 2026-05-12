const PINTEREST_API = 'https://api.pinterest.com/v5'

export async function getPinterestBoards(accessToken: string) {
  const res = await fetch(`${PINTEREST_API}/boards?page_size=50`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })
  const data = await res.json()
  return data.items || []
}

export async function getPinterestPins(accessToken: string, boardId: string) {
  const res = await fetch(`${PINTEREST_API}/boards/${boardId}/pins?page_size=50`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })
  const data = await res.json()
  return data.items || []
}
