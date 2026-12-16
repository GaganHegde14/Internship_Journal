import { useEffect, useState } from 'react'
import { AlertVariant, Button, Card, CardBody, CardFooter, CardTitle, Content, PageSection, Stack, StackItem, Title } from '@patternfly/react-core'
import FutureTaskForm from './FutureTaskForm'
import type { FutureTask } from './FutureTaskForm'
import { createRecord, deleteRecord, listRecords } from '../api'
import ToastMessage from './ToastMessage'

function FutureTasksSection() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [tasks, setTasks] = useState<FutureTask[]>([])
  const [toast, setToast] = useState<{ message: string; variant: AlertVariant } | null>(null)

  useEffect(() => {
    listRecords<FutureTask>('tasks').then(setTasks).catch(() => undefined)
  }, [])

  async function saveFutureTask(task: FutureTask) {
    try {
      const savedTask = await createRecord<FutureTask>('tasks', task)
      setTasks((currentTasks) => [savedTask, ...currentTasks])
      setIsFormOpen(false)
      setToast({ message: 'Future task saved successfully.', variant: AlertVariant.success })
    } catch {
      setToast({ message: 'Future task could not be saved.', variant: AlertVariant.danger })
    }
  }

  async function removeFutureTask(task: FutureTask) {
    try {
      await deleteRecord('tasks', task.id)
      setTasks((currentTasks) => currentTasks.filter((item) => item.id !== task.id))
      setToast({ message: 'Future task deleted.', variant: AlertVariant.success })
    } catch {
      setToast({ message: 'Future task could not be deleted.', variant: AlertVariant.danger })
    }
  }

  return (
    <PageSection aria-labelledby="future-tasks-heading">
      {toast && <ToastMessage {...toast} onClose={() => setToast(null)} />}
      <Card>
        <CardTitle>
          <Title headingLevel="h2" id="future-tasks-heading">
            Future tasks
          </Title>
        </CardTitle>
        <CardBody>
          {isFormOpen ? (
            <FutureTaskForm onCancel={() => setIsFormOpen(false)} onSave={saveFutureTask} />
          ) : (
            <Stack hasGutter>
              <StackItem>
                <Button onClick={() => setIsFormOpen(true)}>Add future task</Button>
              </StackItem>
              {tasks.length === 0 ? (
                <StackItem>
                  <Content>
                    <Content component="p">No future tasks recorded yet.</Content>
                    <Content component="p">Keep track of upcoming work and its deadline.</Content>
                  </Content>
                </StackItem>
              ) : (
                tasks.map((task) => (
                  <StackItem key={task.id}>
                    <Card isCompact>
                      <CardTitle>{task.title}</CardTitle>
                      <CardBody>
                        <Content>
                          <Content component="p">Deadline: {task.deadline}</Content>
                          <Content component="p">Status: {task.status === 'planned' ? 'Planned' : 'Done'}</Content>
                          {task.details && <Content component="p">{task.details}</Content>}
                        </Content>
                      </CardBody>
                      <CardFooter>
                        <Button
                          variant="danger"
                          size="sm"
                          aria-label={'Delete future task ' + task.title}
                          onClick={() => void removeFutureTask(task)}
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

export default FutureTasksSection
