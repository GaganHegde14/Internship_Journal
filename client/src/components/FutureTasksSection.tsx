import { useEffect, useState } from 'react'
import { Button, Card, CardBody, CardTitle, Content, PageSection, Stack, StackItem, Title } from '@patternfly/react-core'
import FutureTaskForm from './FutureTaskForm'
import type { FutureTask } from './FutureTaskForm'
import { createRecord, listRecords } from '../api'

function FutureTasksSection() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [tasks, setTasks] = useState<FutureTask[]>([])

  useEffect(() => {
    listRecords<FutureTask>('tasks').then(setTasks).catch(() => undefined)
  }, [])

  async function saveFutureTask(task: FutureTask) {
    const savedTask = await createRecord<FutureTask>('tasks', task)
    setTasks((currentTasks) => [savedTask, ...currentTasks])
    setIsFormOpen(false)
  }

  return (
    <PageSection aria-labelledby="future-tasks-heading">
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
