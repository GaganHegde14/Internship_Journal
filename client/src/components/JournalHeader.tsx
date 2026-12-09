import { Bullseye, PageSection, Title } from '@patternfly/react-core'

interface JournalHeaderProps {
  title: string
}

function JournalHeader({ title }: JournalHeaderProps) {
  return (
    <PageSection>
      <Bullseye>
        <Title headingLevel="h1">{title}</Title>
      </Bullseye> 

    </PageSection>
  )
}
// Bullseye helps in keepin it in center


export default JournalHeader
