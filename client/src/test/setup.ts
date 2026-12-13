import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Remove each rendered tree so tests cannot affect one another.
afterEach(() => {
  cleanup()
})
