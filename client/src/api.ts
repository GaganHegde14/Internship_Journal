export async function createRecord<T>(resource: string, record: unknown): Promise<T> {
  const response = await fetch('/api/' + resource, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record),
  })

  if (!response.ok) throw new Error('Unable to save this entry')
  const result = (await response.json()) as { item: T }
  return result.item
}

export async function listRecords<T>(resource: string): Promise<T[]> {
  const response = await fetch('/api/' + resource)
  if (!response.ok) throw new Error('Unable to load entries')
  const result = (await response.json()) as { items: T[] }
  return result.items
}

export async function deleteRecord(resource: string, id: string): Promise<void> {
  const response = await fetch('/api/' + resource + '/' + id, { method: 'DELETE' })
  if (!response.ok) throw new Error('Unable to delete this entry')
}
