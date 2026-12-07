import { useNavigate } from 'react-router-dom';
import { Button, Text } from '../components';
import { Page, PageTitle } from './PageLayout';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Page>
      <PageTitle>Page not found</PageTitle>
      <Text
        text="Sorry, the page you are looking for does not exist."
        backgroundColor="transparent"
      />
      <Button label="Back to Home" onClick={() => navigate('/')} />
    </Page>
  );
};

export default NotFoundPage;
