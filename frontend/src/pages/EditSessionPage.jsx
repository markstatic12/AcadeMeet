import { useParams } from 'react-router-dom';
import { PageHeader } from '../components/layout/PageHeader';
import { SessionForm } from '../components/sessions/SessionForm';
import { Panel } from '../components/ui/Panel';
import { ErrorState, ListSkeleton } from '../components/ui/States';
import { useEditSessionForm } from '../services/SessionLogic';

const EditSessionPage = () => {
  const { sessionId } = useParams();
  const form = useEditSessionForm(sessionId);

  return (
    <>
      {form.status !== 'ready' && <PageHeader title="Edit session" back={{ label: 'Back', onClick: form.handleBack }} />}
      {form.status === 'loading' && (
        <Panel>
          <ListSkeleton label="Loading session" />
        </Panel>
      )}
      {form.status === 'error' && (
        <Panel>
          <ErrorState
            title="We couldn't open this session"
            description="Check your connection, then try again."
            onRetry={form.reload}
          />
        </Panel>
      )}
      {form.status === 'ready' && (
        <SessionForm
          title="Edit session"
          isEditing
          form={form}
          submitLabel="Save changes"
          busyLabel="Saving changes"
          keepsPassword={form.wasPrivate}
        />
      )}
    </>
  );
};

export default EditSessionPage;
