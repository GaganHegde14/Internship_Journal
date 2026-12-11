import { Grid, GridItem, Page, PageSection } from '@patternfly/react-core'
import FutureTasksSection from './components/FutureTasksSection'
import JournalHeader from './components/JournalHeader'
import MeetingsSection from './components/MeetingsSection'
import WorkSection from './components/WorkSection'

function App() {
  return (
    <Page sidebar={null}>
      <JournalHeader title="Personal Activity Journal" />
      <PageSection>
        {/* Each section takes one third of the wide layout. */}
        <Grid hasGutter>
          <GridItem span={12} md={4}>
            <MeetingsSection />
          </GridItem>
          <GridItem span={12} md={4}>
            <WorkSection />
          </GridItem>
          <GridItem span={12} md={4}>
            <FutureTasksSection />
          </GridItem>
        </Grid>
      </PageSection>
    </Page>
  )
}

export default App
