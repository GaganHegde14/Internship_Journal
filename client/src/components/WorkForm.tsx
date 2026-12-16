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

interface WorkFormProps {
  onCancel: () => void
  onSave: (entry: WorkEntry) => void | Promise<void>
}

export interface WorkEntry {
  id: string
  title: string
  workDate: string
  status: 'in_progress' | 'done'
  activity: string
  approach: string
  result: string
  createdAt: string
}

function WorkForm({ onCancel, onSave }: WorkFormProps) {
  // The draft stays inside this form until a save flow is connected.
  const [title, setTitle] = useState('')
  const [workDate, setWorkDate] = useState('')
  const [status, setStatus] = useState('in_progress')
  const [activity, setActivity] = useState('')
  const [approach, setApproach] = useState('')
  const [result, setResult] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim() || !workDate || !activity.trim()) return
    void onSave({
      id: crypto.randomUUID(),
      title: title.trim(),
      workDate,
      status: status as WorkEntry['status'],
      activity: activity.trim(),
      approach: approach.trim(),
      result: result.trim(),
      createdAt: new Date().toISOString(),
    })
  }

  return (
    <Form noValidate={false} onSubmit={handleSubmit}>
      <FormGroup label="Work title" fieldId="work-title" isRequired>
        <TextInput
          id="work-title"
          isRequired
          maxLength={120}
          value={title}
          onChange={(_event, value) => setTitle(value)}
        />
      </FormGroup>
      <FormGroup label="Work date" fieldId="work-date" isRequired>
        <TextInput
          id="work-date"
          aria-label="Work date"
          isRequired
          type="date"
          value={workDate}
          onChange={(_event, value) => setWorkDate(value)}
        />
      </FormGroup>
      <FormGroup label="Status" fieldId="work-status" isRequired>
        <FormSelect
          id="work-status"
          value={status}
          onChange={(_event, value) => setStatus(value)}
          aria-label="Status"
        >
          <FormSelectOption value="in_progress" label="In progress" />
          <FormSelectOption value="done" label="Done" />
        </FormSelect>
      </FormGroup>
      <FormGroup label="What I did / am doing" fieldId="work-activity" isRequired>
        <TextArea
          id="work-activity"
          isRequired
          maxLength={5000}
          value={activity}
          onChange={(_event, value) => setActivity(value)}
        />
      </FormGroup>
      <FormGroup label="How I did it" fieldId="work-approach">
        <TextArea
          id="work-approach"
          maxLength={5000}
          value={approach}
          onChange={(_event, value) => setApproach(value)}
        />
      </FormGroup>
      <FormGroup label="Result / learning" fieldId="work-result">
        <TextArea
          id="work-result"
          maxLength={5000}
          value={result}
          onChange={(_event, value) => setResult(value)}
        />
      </FormGroup>
      <ActionGroup>
        <Button type="submit">Save work entry</Button>
        <Button type="button" variant="link" onClick={onCancel}>
          Cancel
        </Button>
      </ActionGroup>
    </Form>
  )
}

export default WorkForm
