import { useState } from 'react'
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
}

function FutureTaskForm({ onCancel }: FutureTaskFormProps) {
  // The draft stays local until task storage is connected.
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [deadline, setDeadline] = useState('')
  const [status, setStatus] = useState('planned')

  return (
    <Form onSubmit={(event) => event.preventDefault()}>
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
