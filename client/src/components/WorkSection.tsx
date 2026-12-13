import { useState } from 'react'
import { Button, Card, CardBody, CardTitle, Content, PageSection, Title } from '@patternfly/react-core'
import WorkForm from './WorkForm'

function WorkSection() {
  const [isFormOpen, setIsFormOpen] = useState(false)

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
            <WorkForm onCancel={() => setIsFormOpen(false)} />
          ) : (
            <>
              <Content>
                <Content component="p">No work entries recorded yet.</Content>
                <Content component="p">Record what you are working on, how you approached it, and what you learned.</Content>
              </Content>
              <Button onClick={() => setIsFormOpen(true)}>Add work entry</Button>
            </>
          )}
        </CardBody>
      </Card>
    </PageSection>
  )
}

export default WorkSection
