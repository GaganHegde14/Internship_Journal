import {
  Card,
  CardBody,
  CardTitle,
  Content,
  PageSection,
  Title,
} from '@patternfly/react-core'

function MeetingsSection() {
  return (
    <PageSection aria-labelledby="meetings-heading">
      <Card>
        <CardTitle>
          <Title headingLevel="h2" id="meetings-heading">
            Meetings
          </Title>
        </CardTitle>
        <CardBody>
          <Content>
            <p>No meetings recorded yet.</p>
            <p>Keep track of who you met, what you discussed, and the next steps.</p>
          </Content>
        </CardBody>
      </Card>
    </PageSection>
  )
}

export default MeetingsSection
