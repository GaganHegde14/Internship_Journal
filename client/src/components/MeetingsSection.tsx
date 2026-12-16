import { useEffect, useMemo, useState } from 'react'
import {
  Button,
  AlertVariant,
  Card,
  CardBody,
  CardFooter,
  CardTitle,
  Content,
  PageSection,
  SearchInput,
  Stack,
  StackItem,
  Title,
} from '@patternfly/react-core'
import MeetingForm from './MeetingForm'
import type { Meeting } from './MeetingForm'
import { createRecord, deleteRecord, listRecords } from '../api'
import ToastMessage from './ToastMessage'

const meetingsStorageKey = 'personal-activity-journal-meetings'

function readMeetings(): Meeting[] {
  const storedMeetings = localStorage.getItem(meetingsStorageKey)
  if (!storedMeetings) return []

  try {
    return JSON.parse(storedMeetings) as Meeting[]
  } catch {
    return []
  }
}

function MeetingsSection() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [meetings, setMeetings] = useState<Meeting[]>(readMeetings)
  const [searchText, setSearchText] = useState('')
  const [loadError, setLoadError] = useState('')
  const [toast, setToast] = useState<{ message: string; variant: AlertVariant } | null>(null)

  useEffect(() => {
    listRecords<Meeting>('meetings')
      .then(setMeetings)
      .catch(() => setLoadError('Meetings could not be loaded from the API.'))
  }, [])

  async function saveMeeting(meeting: Meeting) {
    const updatedMeetings = [meeting, ...meetings]
    try {
      const savedMeeting = await createRecord<Meeting>('meetings', meeting)
      setMeetings((currentMeetings) => [savedMeeting, ...currentMeetings])
      setToast({ message: 'Meeting saved successfully.', variant: AlertVariant.success })
    } catch {
      // Keep the temporary fallback while the API is unavailable locally.
      setMeetings(updatedMeetings)
      localStorage.setItem(meetingsStorageKey, JSON.stringify(updatedMeetings))
      setToast({ message: 'Meeting saved locally. The API is unavailable.', variant: AlertVariant.warning })
    }
    setIsFormOpen(false)
  }

  async function removeMeeting(meeting: Meeting) {
    try {
      await deleteRecord('meetings', meeting.id)
      setMeetings((currentMeetings) => currentMeetings.filter((item) => item.id !== meeting.id))
      setToast({ message: 'Meeting deleted.', variant: AlertVariant.success })
    } catch {
      setToast({ message: 'Meeting could not be deleted.', variant: AlertVariant.danger })
    }
  }

  const matchingMeetings = useMemo(() => {
    const query = searchText.trim().toLowerCase()
    return meetings
      .filter((meeting) =>
        [meeting.title, meeting.meetingDate, meeting.participants, meeting.discussion, meeting.outcome]
          .join(' ')
          .toLowerCase()
          .includes(query),
      )
      .slice(0, 3)
  }, [meetings, searchText])

  return (
    <PageSection aria-labelledby="meetings-heading">
      {toast && <ToastMessage {...toast} onClose={() => setToast(null)} />}
      <Card>
        <CardTitle>
          <Title headingLevel="h2" id="meetings-heading">
            Meetings
          </Title>
        </CardTitle>
        <CardBody>
          {isFormOpen ? (
            <MeetingForm onCancel={() => setIsFormOpen(false)} onSave={saveMeeting} />
          ) : (
            <Stack hasGutter>
              <StackItem>
                <SearchInput
                  placeholder="Search meetings"
                  value={searchText}
                  onChange={(_event, value) => setSearchText(value)}
                  onClear={() => setSearchText('')}
                />
              </StackItem>
              <StackItem>
                <Button onClick={() => setIsFormOpen(true)}>Add meeting</Button>
              </StackItem>
              {matchingMeetings.length === 0 ? (
                <StackItem>
                  <Content>
                    <Content component="p">{loadError || 'No meetings found.'}</Content>
                    <Content component="p">Keep track of who you met, what you discussed, and the next steps.</Content>
                  </Content>
                </StackItem>
              ) : (
                matchingMeetings.map((meeting) => (
                  <StackItem key={meeting.id}>
                    <Card isCompact>
                      <CardTitle>{meeting.title}</CardTitle>
                      <CardBody>
                        <Content>
                          <Content component="p">Date: {meeting.meetingDate}</Content>
                          <Content component="p">Participants: {meeting.participants}</Content>
                          {meeting.discussion && <Content component="p">Discussion: {meeting.discussion}</Content>}
                          {meeting.outcome && <Content component="p">Outcome: {meeting.outcome}</Content>}
                        </Content>
                      </CardBody>
                      <CardFooter>
                        <Button
                          variant="danger"
                          size="sm"
                          aria-label={'Delete meeting ' + meeting.title}
                          onClick={() => void removeMeeting(meeting)}
                        >
                          Delete
                        </Button>
                      </CardFooter>
                    </Card>
                  </StackItem>
                ))
              )}
            </Stack>
          )}
        </CardBody>
      </Card>
    </PageSection>
  )
}

export default MeetingsSection
