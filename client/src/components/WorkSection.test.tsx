import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import WorkSection from './WorkSection'

const savedEntry = {
  id: 'work-1',
  title: 'API work',
  workDate: '2026-12-13',
  status: 'in_progress' as const,
  activity: 'Built the route',
  approach: '',
  result: '',
  createdAt: '2026-12-13T10:00:00.000Z',
}

describe('WorkSection', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (_url: string, options?: RequestInit) => ({
        ok: true,
        json: async () => (options?.method === 'POST' ? { item: savedEntry } : { items: [] }),
      })),
    )
  })

  afterEach(() => vi.unstubAllGlobals())

  it('saves and displays a work entry with a success toast', async () => {
    const user = userEvent.setup()
    render(<WorkSection />)

    await user.click(screen.getByRole('button', { name: 'Add work entry' }))
    await user.type(screen.getByRole('textbox', { name: 'Work title' }), 'API work')
    await user.type(screen.getByLabelText('Work date'), '2026-12-13')
    await user.type(screen.getByRole('textbox', { name: 'What I did / am doing' }), 'Built the route')
    await user.click(screen.getByRole('button', { name: 'Save work entry' }))

    await waitFor(() => expect(screen.getByText('API work')).toBeInTheDocument())
    expect(screen.getByText('Work entry saved successfully.')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Delete work entry API work' }))
    await waitFor(() => expect(screen.queryByText('API work')).not.toBeInTheDocument())
    expect(screen.getByText('Work entry deleted.')).toBeInTheDocument()
  })

  it('shows an error toast when the API save fails', async () => {
    const user = userEvent.setup()
    render(<WorkSection />)
    vi.mocked(fetch).mockRejectedValueOnce(new Error('offline'))

    await user.click(screen.getByRole('button', { name: 'Add work entry' }))
    await user.type(screen.getByRole('textbox', { name: 'Work title' }), 'API work')
    await user.type(screen.getByLabelText('Work date'), '2026-12-13')
    await user.type(screen.getByRole('textbox', { name: 'What I did / am doing' }), 'Built the route')
    await user.click(screen.getByRole('button', { name: 'Save work entry' }))

    await waitFor(() => expect(screen.getByText('Work entry could not be saved.')).toBeInTheDocument())
  })
})
