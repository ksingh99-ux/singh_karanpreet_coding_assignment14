import { useState } from 'react';
import { Card, Dropdown, Label, Text } from '../components';
import { projects } from '../data/portfolio';
import { CardGrid, Page, PageTitle, Row } from './PageLayout';

const WorkPage = () => {
  const [tech, setTech] = useState('');

  const allTech = Array.from(new Set(projects.flatMap((project) => project.tags))).sort();
  const shown = tech
    ? projects.filter((project) => project.tags.includes(tech))
    : projects;

  return (
    <Page>
      <PageTitle>My Work</PageTitle>
      <Text
        text="Here are the projects I have built during my Full Stack Web Development program. Use the filter to see projects by technology."
        backgroundColor="transparent"
      />

      <Row>
        <Label text="Filter by technology:" />
        <Dropdown
          placeholder="All technologies"
          options={allTech}
          onChange={(event) => setTech(event.target.value)}
        />
      </Row>

      <Text
        text={`Showing ${shown.length} of ${projects.length} projects`}
        backgroundColor="transparent"
      />

      <CardGrid>
        {shown.map((project) => (
          <Card
            key={project.title}
            title={project.title}
            text={project.description}
            imageUrl={project.image}
            link={project.link}
            linkText="View on GitHub"
            tags={project.tags}
          />
        ))}
      </CardGrid>
    </Page>
  );
};

export default WorkPage;
