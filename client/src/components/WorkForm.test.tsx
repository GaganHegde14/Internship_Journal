import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import WorkForm from './WorkForm'

describe('WorkForm', () => {
  it('submits the blueprint fields', async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()
    render(<WorkForm onCancel={vi.fn()} onSave={onSave} />)

    await user.type(screen.getByRole('textbox', { name: 'Work title' }), '  API work  ')
    await user.type(screen.getByLabelText('Work date'), '2026-12-13')
    await user.type(screen.getByRole('textbox', { name: 'What I did / am doing' }), 'Built the route')
    await user.type(screen.getByRole('textbox', { name: 'How I did it' }), 'Used Express')
    await user.type(screen.getByRole('textbox', { name: 'Result / learning' }), 'Learned routing')
    await user.click(screen.getByRole('button', { name: 'Save work entry' }))

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'API work',
        workDate: '2026-12-13',
        status: 'in_progress',
        activity: 'Built the route',
      }),
    )
  })
})
