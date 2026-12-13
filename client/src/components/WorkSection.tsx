import { useEffect, useState } from 'react'
import { Button, Card, CardBody, CardTitle, Content, PageSection, Stack, StackItem, Title } from '@patternfly/react-core'
import WorkForm from './WorkForm'
import type { WorkEntry } from './WorkForm'
import { createRecord, listRecords } from '../api'

function WorkSection() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [entries, setEntries] = useState<WorkEntry[]>([])

  useEffect(() => {
    listRecords<WorkEntry>('work-entries').then(setEntries).catch(() => undefined)
  }, [])

  async function saveWorkEntry(entry: WorkEntry) {
    const savedEntry = await createRecord<WorkEntry>('work-entries', entry)
    setEntries((currentEntries) => [savedEntry, ...currentEntries])
    setIsFormOpen(false)
  }

  return (
    <PageSection aria-labelledby="work-heading">
      <Card>
        <CardTitle>
          <Title headingLevel="h2" id="work-heading">
            Work log
          </Title>
        </CardTitle>
        <CardBody>
          {isFormOpen ? (
            <WorkForm onCancel={() => setIsFormOpen(false)} onSave={saveWorkEntry} />
          ) : (
            <Stack hasGutter>
              <StackItem>
                <Button onClick={() => setIsFormOpen(true)}>Add work entry</Button>
              </StackItem>
              {entries.length === 0 ? (
                <StackItem>
                  <Content>
                    <Content component="p">No work entries recorded yet.</Content>
                    <Content component="p">Record what you are working on, how you approached it, and what you learned.</Content>
                  </Content>
                </StackItem>
              ) : (
                entries.map((entry) => (
                  <StackItem key={entry.id}>
                    <Card isCompact>
                      <CardTitle>{entry.title}</CardTitle>
                      <CardBody>
                        <Content>
                          <Content component="p">Date: {entry.workDate}</Content>
                          <Content component="p">Status: {entry.status === 'in_progress' ? 'In progress' : 'Done'}</Content>
                          <Content component="p">{entry.activity}</Content>
                          {entry.approach && <Content component="p">How: {entry.approach}</Content>}
                          {entry.result && <Content component="p">Result: {entry.result}</Content>}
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

export default WorkSection
