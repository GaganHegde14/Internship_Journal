import { useMemo, useState } from 'react'
import {
  Button,
  Card,
  CardBody,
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

  function saveMeeting(meeting: Meeting) {
    const updatedMeetings = [meeting, ...meetings]
    setMeetings(updatedMeetings)
    localStorage.setItem(meetingsStorageKey, JSON.stringify(updatedMeetings))
    setIsFormOpen(false)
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
                    <Content component="p">No meetings found.</Content>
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
