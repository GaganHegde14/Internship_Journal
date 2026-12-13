import { useState } from 'react'
import { Button, Card, CardBody, CardTitle, Content, PageSection, Title } from '@patternfly/react-core'
import FutureTaskForm from './FutureTaskForm'

function FutureTasksSection() {
  const [isFormOpen, setIsFormOpen] = useState(false)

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
            <FutureTaskForm onCancel={() => setIsFormOpen(false)} />
          ) : (
            <>
              <Content>
                <Content component="p">No future tasks recorded yet.</Content>
                <Content component="p">Keep track of upcoming work and its deadline.</Content>
              </Content>
              <Button onClick={() => setIsFormOpen(true)}>Add future task</Button>
            </>
          )}
        </CardBody>
      </Card>
    </PageSection>
  )
}

export default FutureTasksSection
