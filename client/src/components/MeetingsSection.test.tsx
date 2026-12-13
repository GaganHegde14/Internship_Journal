import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import MeetingsSection from './MeetingsSection'
import type { Meeting } from './MeetingForm'

const storageKey = 'personal-activity-journal-meetings'

function makeMeeting(index: number): Meeting {
  return {
    id: 'meeting-' + index,
    title: 'Meeting ' + index,
    meetingDate: '2026-12-' + String(index).padStart(2, '0'),
    participants: 'Person ' + index,
    discussion: 'Discussion ' + index,
    outcome: 'Outcome ' + index,
    createdAt: '2026-12-' + String(index).padStart(2, '0') + 'T10:00:00.000Z',
  }
}

afterEach(() => {
  localStorage.clear()
  vi.unstubAllGlobals()
})

describe('MeetingsSection', () => {
  it('stores a submitted meeting and displays it', async () => {
    const user = userEvent.setup()
    render(<MeetingsSection />)

    await user.click(screen.getByRole('button', { name: 'Add meeting' }))
    await user.type(screen.getByRole('textbox', { name: 'Meeting title' }), 'Mentoring session')
    await user.type(screen.getByLabelText('Meeting date'), '2026-12-11')
    await user.type(screen.getByRole('textbox', { name: 'Participants' }), 'Gagan and mentor')
    await user.click(screen.getByRole('button', { name: 'Save meeting' }))

    expect(screen.getByText('Mentoring session')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(storageKey) ?? '[]')).toEqual([
      expect.objectContaining({ title: 'Mentoring session' }),
    ])
  })

  it('shows at most three meetings and searches across meeting text', async () => {
    // Seed four records so the display limit can be checked independently of the form.
    localStorage.setItem(storageKey, JSON.stringify([makeMeeting(1), makeMeeting(2), makeMeeting(3), makeMeeting(4)]))
    const user = userEvent.setup()
    render(<MeetingsSection />)

    expect(screen.getByText('Meeting 1')).toBeInTheDocument()
    expect(screen.getByText('Meeting 2')).toBeInTheDocument()
    expect(screen.getByText('Meeting 3')).toBeInTheDocument()
    expect(screen.queryByText('Meeting 4')).not.toBeInTheDocument()

    await user.type(screen.getByPlaceholderText('Search meetings'), 'Outcome 4')

    expect(screen.getByText('Meeting 4')).toBeInTheDocument()
    expect(screen.queryByText('Meeting 1')).not.toBeInTheDocument()
  })

  it('shows a success toast after the API saves a meeting', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (_url: string, options?: RequestInit) => ({
        ok: true,
        json: async () =>
          options?.method === 'POST'
            ? { item: makeMeeting(5) }
            : { items: [] },
      })),
    )
    const user = userEvent.setup()
    render(<MeetingsSection />)

    await user.click(screen.getByRole('button', { name: 'Add meeting' }))
    await user.type(screen.getByRole('textbox', { name: 'Meeting title' }), 'Meeting 5')
    await user.type(screen.getByLabelText('Meeting date'), '2026-12-05')
    await user.type(screen.getByRole('textbox', { name: 'Participants' }), 'Person 5')
    await user.click(screen.getByRole('button', { name: 'Save meeting' }))

    await waitFor(() => expect(screen.getByText('Meeting saved successfully.')).toBeInTheDocument())
    await user.click(screen.getByRole('button', { name: 'Delete meeting Meeting 5' }))
    await waitFor(() => expect(screen.queryByText('Meeting 5')).not.toBeInTheDocument())
    expect(screen.getByText('Meeting deleted.')).toBeInTheDocument()
  })
})
