import { render, screen } from '@testing-library/react'
import { AlertVariant } from '@patternfly/react-core'
import { describe, expect, it, vi } from 'vitest'
import ToastMessage from './ToastMessage'

describe('ToastMessage', () => {
  it('renders a dismissible success notification', async () => {
    const onClose = vi.fn()
    render(<ToastMessage message="Work entry saved successfully." variant={AlertVariant.success} onClose={onClose} />)

    expect(screen.getByText('Work entry saved successfully.')).toBeInTheDocument()
    screen.getByTitle('Close notification').click()
    expect(onClose).toHaveBeenCalledOnce()
  })
})
