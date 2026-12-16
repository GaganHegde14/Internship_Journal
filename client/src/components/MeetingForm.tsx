import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  ActionGroup,
  Button,
  Form,
  FormGroup,
  TextArea,
  TextInput,
} from '@patternfly/react-core'

interface MeetingFormProps {
  onCancel: () => void
  onSave: (meeting: Meeting) => void
}

export interface Meeting {
  id: string
  title: string
  meetingDate: string
  participants: string
  discussion: string
  outcome: string
  createdAt: string
}

function MeetingForm({ onCancel, onSave }: MeetingFormProps) {
  // Closing the form discards this local draft.
  const [title, setTitle] = useState('')
  const [meetingDate, setMeetingDate] = useState('')
  const [participants, setParticipants] = useState('')
  const [discussion, setDiscussion] = useState('')
  const [outcome, setOutcome] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Keep the trimmed-value check because browser validation accepts spaces.
    if (!title.trim() || !meetingDate || !participants.trim()) return

    onSave({
      id: crypto.randomUUID(),
      title: title.trim(),
      meetingDate,
      participants: participants.trim(),
      discussion: discussion.trim(),
      outcome: outcome.trim(),
      createdAt: new Date().toISOString(),
    })
  }

  return (
    <Form noValidate={false} onSubmit={handleSubmit}>
      <FormGroup label="Meeting title" fieldId="meeting-title" isRequired>
        <TextInput
          id="meeting-title"
          isRequired
          maxLength={120}
          value={title}
          onChange={(_event, value) => setTitle(value)}
        />
      </FormGroup>
      <FormGroup label="Meeting date" fieldId="meeting-date" isRequired>
        <TextInput
          id="meeting-date"
          aria-label="Meeting date"
          isRequired
          type="date"
          value={meetingDate}
          onChange={(_event, value) => setMeetingDate(value)}
        />
      </FormGroup>
      <FormGroup label="Participants" fieldId="meeting-participants" isRequired>
        <TextInput
          id="meeting-participants"
          isRequired
          maxLength={500}
          value={participants}
          onChange={(_event, value) => setParticipants(value)}
        />
      </FormGroup>
      <FormGroup label="Discussion" fieldId="meeting-discussion">
        <TextArea
          id="meeting-discussion"
          maxLength={5000}
          value={discussion}
          onChange={(_event, value) => setDiscussion(value)}
        />
      </FormGroup>
      <FormGroup label="Outcome / next steps" fieldId="meeting-outcome">
        <TextArea
          id="meeting-outcome"
          maxLength={5000}
          value={outcome}
          onChange={(_event, value) => setOutcome(value)}
        />
      </FormGroup>
      <ActionGroup>
        <Button type="submit">Save meeting</Button>
        <Button type="button" variant="link" onClick={onCancel}>
          Cancel
        </Button>
      </ActionGroup>
    </Form>
  )
}

export default MeetingForm
