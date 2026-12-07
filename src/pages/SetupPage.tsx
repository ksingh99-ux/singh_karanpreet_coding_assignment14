import { Table, TableHeader, TableRow, Text } from '../components';
import {
  fontSample,
  terminalSetup,
  vscodeExtensions,
  vscodeSettings,
} from '../data/portfolio';
import { CodeBlock, Page, PageTitle, Panel, SectionTitle } from './PageLayout';

const SetupPage = () => (
  <Page>
    <PageTitle>Developer Setup</PageTitle>
    <Text
      text="This is the setup I use every day to write, test and ship code on Windows."
      backgroundColor="transparent"
    />

    <SectionTitle>VS Code Setup</SectionTitle>
    <Table>
      <TableHeader columns={['Extension', 'Why I use it']} />
      <tbody>
        {vscodeExtensions.map((item) => (
          <TableRow key={item.name} cells={[item.name, item.purpose]} />
        ))}
      </tbody>
    </Table>
    <Panel>
      <Text text="My VS Code settings.json:" backgroundColor="transparent" />
      <CodeBlock>{vscodeSettings}</CodeBlock>
    </Panel>

    <SectionTitle>Terminal Setup</SectionTitle>
    <Table>
      <TableHeader columns={['Tool', 'What I use it for']} />
      <tbody>
        {terminalSetup.map((item) => (
          <TableRow key={item.name} cells={[item.name, item.purpose]} />
        ))}
      </tbody>
    </Table>

    <SectionTitle>Preferred Editor Font</SectionTitle>
    <Panel>
      <Text
        text="My preferred editor font is Cascadia Code at size 15, with font ligatures turned on. It is a free monospaced font from Microsoft. It is easy to read, it clearly shows the difference between similar characters like 0 and O or 1 and l, and its ligatures make symbols like => and !== easier to scan."
        backgroundColor="transparent"
      />
      <CodeBlock>{fontSample}</CodeBlock>
    </Panel>
  </Page>
);

export default SetupPage;
