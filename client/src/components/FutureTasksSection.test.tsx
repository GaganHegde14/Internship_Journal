import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import FutureTasksSection from './FutureTasksSection'

const savedTask = {
  id: 'task-1',
  title: 'Prepare demo',
  details: 'Prepare examples',
  deadline: '2026-12-20',
  status: 'planned' as const,
  createdAt: '2026-12-13T10:00:00.000Z',
}

describe('FutureTasksSection', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (_url: string, options?: RequestInit) => ({
        ok: true,
        json: async () => (options?.method === 'POST' ? { item: savedTask } : { items: [] }),
      })),
    )
  })

  afterEach(() => vi.unstubAllGlobals())

  it('saves and displays a future task with a success toast', async () => {
    const user = userEvent.setup()
    render(<FutureTasksSection />)

    await user.click(screen.getByRole('button', { name: 'Add future task' }))
    await user.type(screen.getByRole('textbox', { name: 'Task title' }), 'Prepare demo')
    await user.type(screen.getByLabelText('Deadline'), '2026-12-20')
    await user.click(screen.getByRole('button', { name: 'Save future task' }))

    await waitFor(() => expect(screen.getByText('Prepare demo')).toBeInTheDocument())
    expect(screen.getByText('Future task saved successfully.')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Delete future task Prepare demo' }))
    await waitFor(() => expect(screen.queryByText('Prepare demo')).not.toBeInTheDocument())
    expect(screen.getByText('Future task deleted.')).toBeInTheDocument()
  })

  it('shows an error toast when the API save fails', async () => {
    const user = userEvent.setup()
    render(<FutureTasksSection />)
    vi.mocked(fetch).mockRejectedValueOnce(new Error('offline'))

    await user.click(screen.getByRole('button', { name: 'Add future task' }))
    await user.type(screen.getByRole('textbox', { name: 'Task title' }), 'Prepare demo')
    await user.type(screen.getByLabelText('Deadline'), '2026-12-20')
    await user.click(screen.getByRole('button', { name: 'Save future task' }))

    await waitFor(() => expect(screen.getByText('Future task could not be saved.')).toBeInTheDocument())
  })
})
