import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import {
  Button,
  HeroImage,
  Img,
  Table,
  TableHeader,
  TableRow,
  Text,
} from '../components';
import { profile } from '../data/portfolio';
import { Page, Panel, Row, SectionTitle } from './PageLayout';

const About = styled.div`
  display: grid;
  grid-template-columns: 240px 1fr;
  align-items: center;
  gap: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    justify-items: center;
  }
`;

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <>
      <HeroImage
        title={profile.name}
        text={`${profile.role} | ${profile.school}`}
        imageUrl="/images/hero.svg"
        backgroundColor="#0d47a1"
      />
      <Page>
        <SectionTitle>Basic Information</SectionTitle>
        <Panel>
          <About>
            <Img src="/images/avatar.svg" alt="KS initials avatar" width="220px" />
            <div>
              {profile.about.map((paragraph, index) => (
                <Text key={index} text={paragraph} backgroundColor="transparent" />
              ))}
              <Row>
                <Button label="View My Work" onClick={() => navigate('/work')} />
                <Button
                  label="My Skills"
                  backgroundColor="#2e7d32"
                  onClick={() => navigate('/skills')}
                />
                <Button
                  label="GitHub Profile"
                  backgroundColor="#24292f"
                  onClick={() =>
                    window.open(profile.github, '_blank', 'noopener,noreferrer')
                  }
                />
              </Row>
            </div>
          </About>
        </Panel>

        <SectionTitle>Quick Facts</SectionTitle>
        <Table>
          <TableHeader columns={['Detail', 'Information']} />
          <tbody>
            {profile.facts.map(([label, value]) => (
              <TableRow key={label} cells={[label, value]} />
            ))}
          </tbody>
        </Table>
      </Page>
    </>
  );
};

export default HomePage;
