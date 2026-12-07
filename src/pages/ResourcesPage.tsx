import { Card, Text } from '../components';
import { resources } from '../data/portfolio';
import { CardGrid, Page, PageTitle } from './PageLayout';

const ResourcesPage = () => (
  <Page>
    <PageTitle>Resources</PageTitle>
    <Text
      text="These are the resources that helped me most while learning React, Storybook, Docker and CI/CD."
      backgroundColor="transparent"
    />
    <CardGrid>
      {resources.map((resource) => (
        <Card
          key={resource.title}
          title={resource.title}
          text={resource.summary}
          imageUrl={resource.image}
          link={resource.link}
          linkText="Visit resource"
        />
      ))}
    </CardGrid>
  </Page>
);

export default ResourcesPage;
