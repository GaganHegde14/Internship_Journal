import { useEffect, useState } from 'react'
import { AlertVariant, Button, Card, CardBody, CardFooter, CardTitle, Content, PageSection, Stack, StackItem, Title } from '@patternfly/react-core'
import WorkForm from './WorkForm'
import type { WorkEntry } from './WorkForm'
import { createRecord, deleteRecord, listRecords } from '../api'
import ToastMessage from './ToastMessage'

function WorkSection() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [entries, setEntries] = useState<WorkEntry[]>([])
  const [toast, setToast] = useState<{ message: string; variant: AlertVariant } | null>(null)

  useEffect(() => {
    listRecords<WorkEntry>('work-entries').then(setEntries).catch(() => undefined)
  }, [])

  async function saveWorkEntry(entry: WorkEntry) {
    try {
      const savedEntry = await createRecord<WorkEntry>('work-entries', entry)
      setEntries((currentEntries) => [savedEntry, ...currentEntries])
      setIsFormOpen(false)
      setToast({ message: 'Work entry saved successfully.', variant: AlertVariant.success })
    } catch {
      setToast({ message: 'Work entry could not be saved.', variant: AlertVariant.danger })
    }
  }

  async function removeWorkEntry(entry: WorkEntry) {
    try {
      await deleteRecord('work-entries', entry.id)
      setEntries((currentEntries) => currentEntries.filter((item) => item.id !== entry.id))
      setToast({ message: 'Work entry deleted.', variant: AlertVariant.success })
    } catch {
      setToast({ message: 'Work entry could not be deleted.', variant: AlertVariant.danger })
    }
  }

  return (
    <PageSection aria-labelledby="work-heading">
      {toast && <ToastMessage {...toast} onClose={() => setToast(null)} />}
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
                      <CardFooter>
                        <Button
                          variant="danger"
                          size="sm"
                          aria-label={'Delete work entry ' + entry.title}
                          onClick={() => void removeWorkEntry(entry)}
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

export default WorkSection
