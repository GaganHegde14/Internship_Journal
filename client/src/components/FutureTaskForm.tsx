import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  ActionGroup,
  Button,
  Form,
  FormGroup,
  FormSelect,
  FormSelectOption,
  TextArea,
  TextInput,
} from '@patternfly/react-core'

interface FutureTaskFormProps {
  onCancel: () => void
  onSave: (task: FutureTask) => void | Promise<void>
}

export interface FutureTask {
  id: string
  title: string
  details: string
  deadline: string
  status: 'planned' | 'done'
  createdAt: string
}

function FutureTaskForm({ onCancel, onSave }: FutureTaskFormProps) {
  // The draft stays local until task storage is connected.
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [deadline, setDeadline] = useState('')
  const [status, setStatus] = useState('planned')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim() || !deadline) return
    void onSave({
      id: crypto.randomUUID(),
      title: title.trim(),
      details: details.trim(),
      deadline,
      status: status as FutureTask['status'],
      createdAt: new Date().toISOString(),
    })
  }

  return (
    <Form noValidate={false} onSubmit={handleSubmit}>
      <FormGroup label="Task title" fieldId="task-title" isRequired>
        <TextInput
          id="task-title"
          isRequired
          maxLength={120}
          value={title}
          onChange={(_event, value) => setTitle(value)}
        />
      </FormGroup>
      <FormGroup label="Details" fieldId="task-details">
        <TextArea
          id="task-details"
          maxLength={5000}
          value={details}
          onChange={(_event, value) => setDetails(value)}
        />
      </FormGroup>
      <FormGroup label="Deadline" fieldId="task-deadline" isRequired>
        <TextInput
          id="task-deadline"
          aria-label="Deadline"
          isRequired
          type="date"
          value={deadline}
          onChange={(_event, value) => setDeadline(value)}
        />
      </FormGroup>
      <FormGroup label="Status" fieldId="task-status" isRequired>
        <FormSelect
          id="task-status"
          value={status}
          onChange={(_event, value) => setStatus(value)}
          aria-label="Status"
        >
          <FormSelectOption value="planned" label="Planned" />
          <FormSelectOption value="done" label="Done" />
        </FormSelect>
      </FormGroup>
      <ActionGroup>
        <Button type="submit">Save future task</Button>
        <Button type="button" variant="link" onClick={onCancel}>
          Cancel
        </Button>
      </ActionGroup>
    </Form>
  )
}

export default FutureTaskForm
