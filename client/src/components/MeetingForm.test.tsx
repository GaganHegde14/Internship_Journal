import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import MeetingForm from './MeetingForm'

describe('MeetingForm', () => {
  it('renders every required and optional meeting field', () => {
    render(<MeetingForm onCancel={vi.fn()} onSave={vi.fn()} />)

    expect(screen.getByRole('textbox', { name: 'Meeting title' })).toBeRequired()
    expect(screen.getByLabelText('Meeting date')).toBeRequired()
    expect(screen.getByRole('textbox', { name: 'Participants' })).toBeRequired()
    expect(screen.getByRole('textbox', { name: 'Discussion' })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Outcome / next steps' })).toBeInTheDocument()
  })

  it('sends a trimmed meeting draft when the form is valid', async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()
    render(<MeetingForm onCancel={vi.fn()} onSave={onSave} />)

    await user.type(screen.getByRole('textbox', { name: 'Meeting title' }), '  Sprint review  ')
    await user.type(screen.getByLabelText('Meeting date'), '2026-12-11')
    await user.type(screen.getByRole('textbox', { name: 'Participants' }), '  Gagan and mentor  ')
    await user.type(screen.getByRole('textbox', { name: 'Discussion' }), 'Release planning')
    await user.type(screen.getByRole('textbox', { name: 'Outcome / next steps' }), 'Confirm next milestone')
    await user.click(screen.getByRole('button', { name: 'Save meeting' }))

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Sprint review',
        meetingDate: '2026-12-11',
        participants: 'Gagan and mentor',
        discussion: 'Release planning',
        outcome: 'Confirm next milestone',
      }),
    )
  })

  it('does not save when a required value is missing', async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()
    render(<MeetingForm onCancel={vi.fn()} onSave={onSave} />)

    await user.click(screen.getByRole('button', { name: 'Save meeting' }))

    // Required-field protection keeps incomplete drafts out of storage.
    expect(onSave).not.toHaveBeenCalled()
  })

  it('calls onCancel without saving when Cancel is clicked', async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()
    const onSave = vi.fn()
    render(<MeetingForm onCancel={onCancel} onSave={onSave} />)

    await user.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(onCancel).toHaveBeenCalledOnce()
    expect(onSave).not.toHaveBeenCalled()
  })
})
