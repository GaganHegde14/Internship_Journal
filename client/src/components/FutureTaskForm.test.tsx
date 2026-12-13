import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import FutureTaskForm from './FutureTaskForm'

describe('FutureTaskForm', () => {
  it('submits a planned future task', async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()
    render(<FutureTaskForm onCancel={vi.fn()} onSave={onSave} />)

    await user.type(screen.getByRole('textbox', { name: 'Task title' }), 'Prepare demo')
    await user.type(screen.getByLabelText('Deadline'), '2026-12-20')
    await user.type(screen.getByRole('textbox', { name: 'Details' }), 'Prepare examples')
    await user.click(screen.getByRole('button', { name: 'Save future task' }))

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Prepare demo',
        deadline: '2026-12-20',
        status: 'planned',
        details: 'Prepare examples',
      }),
    )
  })
})
