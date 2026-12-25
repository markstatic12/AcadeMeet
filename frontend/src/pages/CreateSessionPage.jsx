import { useEffect } from 'react';
import { SessionForm } from '../components/sessions/SessionForm';
import { useSessionForm } from '../services/SessionLogic';

const CreateSessionPage = () => {
  const form = useSessionForm();

  useEffect(() => {
    document.title = 'Host a session · AcadeMeet';
  }, []);

  return <SessionForm title="Host a session" form={form} submitLabel="Create session" busyLabel="Creating session" />;
};

export default CreateSessionPage;
