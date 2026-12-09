import { Page } from "@patternfly/react-core";
import JournalHeader from "./components/JournalHeader";
import MeetingsSection from "./components/MeetingsSection";

function App() {
  return (
    <Page sidebar={null}>
      <JournalHeader title="Personal Activity Journal" />
      <MeetingsSection />;{" "}
    </Page>
  );
}

export default App;
