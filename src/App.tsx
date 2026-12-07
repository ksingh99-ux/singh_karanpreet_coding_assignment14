import { Route, Routes } from 'react-router-dom';
import styled from 'styled-components';
import { NavBar } from './components';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import SkillsPage from './pages/SkillsPage';
import ResourcesPage from './pages/ResourcesPage';
import SetupPage from './pages/SetupPage';
import NotFoundPage from './pages/NotFoundPage';

const links = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/skills', label: 'Skills' },
  { to: '/resources', label: 'Resources' },
  { to: '/setup', label: 'Developer Setup' },
];

const Main = styled.main`
  min-height: calc(100vh - 140px);
`;

const Footer = styled.footer`
  padding: 20px;
  background-color: #1a2b49;
  color: #cfd8e3;
  font-size: 14px;
  text-align: center;

  a {
    color: #90caf9;
  }
`;

function App() {
  return (
    <>
      <NavBar brand="Karanpreet Singh" links={links} />
      <Main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/setup" element={<SetupPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Main>
      <Footer>
        &copy; {new Date().getFullYear()} Karanpreet Singh | Built with React, Storybook
        and Docker |{' '}
        <a
          href="https://github.com/ksingh99-ux"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </Footer>
    </>
  );
}

export default App;
