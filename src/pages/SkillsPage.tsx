import { useState } from 'react';
import {
  RadioButton,
  Table,
  TableFooter,
  TableHeader,
  TableRow,
  Text,
} from '../components';
import { skills, skillsDescription, tools } from '../data/portfolio';
import { Page, PageTitle, Panel, Row, SectionTitle } from './PageLayout';

const filters = [
  { value: 'All', label: 'All' },
  { value: 'Language', label: 'Languages' },
  { value: 'Framework / Library', label: 'Frameworks / Libraries' },
];

const SkillsPage = () => {
  const [category, setCategory] = useState('All');
  const shown =
    category === 'All' ? skills : skills.filter((s) => s.category === category);

  return (
    <Page>
      <PageTitle>Skills</PageTitle>

      <SectionTitle>Description</SectionTitle>
      <Panel>
        {skillsDescription.map((paragraph, index) => (
          <Text key={index} text={paragraph} backgroundColor="transparent" />
        ))}
      </Panel>

      <SectionTitle>Languages and Frameworks</SectionTitle>
      <Row role="radiogroup" aria-label="Filter skills">
        {filters.map((filter) => (
          <RadioButton
            key={filter.value}
            label={filter.label}
            name="skill-filter"
            value={filter.value}
            defaultChecked={filter.value === 'All'}
            onChange={(event) => setCategory(event.target.value)}
          />
        ))}
      </Row>
      <Table>
        <TableHeader columns={['Skill', 'Category', 'Where I used it']} />
        <tbody>
          {shown.map((skill) => (
            <TableRow
              key={skill.name}
              cells={[skill.name, skill.category, skill.usedIn]}
            />
          ))}
        </tbody>
        <TableFooter text={`${shown.length} skills shown`} colSpan={3} />
      </Table>

      <SectionTitle>Tools</SectionTitle>
      <Table>
        <TableHeader columns={['Tool', 'What I use it for']} />
        <tbody>
          {tools.map((tool) => (
            <TableRow key={tool.name} cells={[tool.name, tool.purpose]} />
          ))}
        </tbody>
      </Table>
    </Page>
  );
};

export default SkillsPage;
