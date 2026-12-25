import { useEffect, useRef, useState } from 'react';
import { CloseIcon, FileIcon, PlusIcon } from '../../icons';
import { cn } from '../../lib/cn';
import { toISO, todayISO } from '../../lib/dates';
import { getFileName } from '../../lib/files';
import { getSessionDate } from '../../lib/sessions';
import { SESSION_STEPS } from '../../services/SessionLogic';
import { UploadNoteDialog } from '../notes/UploadNoteDialog';
import { Button, IconButton } from '../ui/Button';
import { DatePicker } from '../ui/DatePicker';
import { Field, Input, PasswordInput, Textarea } from '../ui/Field';
import { Stepper } from '../ui/Stepper';
import { Swap } from '../ui/Swap';
import { TimeSelect } from '../ui/TimeSelect';
import { PrivacyPicker } from './PrivacyPicker';
import { SessionPreview } from './SessionPreview';
import { TagsInput } from './TagsInput';

const MAX_DESCRIPTION = 5000;

const TopicStep = ({ data, errors, bind, setField }) => (
  <>
    <Field label="Title" error={errors.title}>
      <Input {...bind('title')} maxLength={120} placeholder="Calculus II midterm review" />
    </Field>
    <Field
      label="Description"
      optional
      error={errors.description}
      aside={data.description.length > MAX_DESCRIPTION * 0.9 ? `${data.description.length} / ${MAX_DESCRIPTION}` : undefined}
    >
      <Textarea {...bind('description')} rows={2} placeholder="What you'll cover, and anything people should bring" />
    </Field>
    <Field label="Topics" optional aside={`Press Enter after each, ${data.tags.length} of 5`}>
      <TagsInput tags={data.tags} onChange={(tags) => setField('tags', tags)} />
    </Field>
  </>
);

const TimeStep = ({ data, errors, bind, setField, setDate }) => {
  const date = getSessionDate(data);
  return (
    <>
      <Field label="Date" error={errors.date}>
        <DatePicker value={date ? toISO(date) : ''} onChange={setDate} min={todayISO()} />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Starts" error={errors.startTime}>
          <TimeSelect value={data.startTime} onChange={(value) => setField('startTime', value)} />
        </Field>
        <Field label="Ends" error={errors.endTime}>
          <TimeSelect
            value={data.endTime}
            onChange={(value) => setField('endTime', value)}
            scrollTo={data.startTime || '10:00'}
          />
        </Field>
      </div>
      <Field label="Place" hint="A room, a public spot, or a meeting link." error={errors.location}>
        <Input {...bind('location')} placeholder="Library, 2nd floor" />
      </Field>
    </>
  );
};

const PeopleStep = ({ data, errors, bind, setField, keepsPassword }) => (
  <>
    <PrivacyPicker
      value={data.sessionPrivacy}
      onChange={(value) => setField('sessionPrivacy', value)}
      error={errors.sessionPrivacy}
    />
    <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
      {data.sessionPrivacy === 'PRIVATE' && (
        <Field
          label={keepsPassword ? 'New password' : 'Password'}
          optional={keepsPassword}
          hint={keepsPassword ? 'Leave this empty to keep the current one.' : 'At least 6 characters, and not one of your own.'}
          error={errors.password}
        >
          <PasswordInput {...bind('password')} autoComplete="new-password" />
        </Field>
      )}
      <Field label="Room for" optional hint="Leave this empty for no limit." error={errors.maxParticipants}>
        <Input {...bind('maxParticipants')} type="number" inputMode="numeric" min="1" max="1000" placeholder="10" />
      </Field>
    </div>
  </>
);

const CheckStep = ({ data, removeNote, onAddFile }) => (
  <div>
    <p className="text-ink-soft">Share files people can read before they come. You can also do this later.</p>
    {data.uploadedNoteFilepaths.length > 0 && (
      <ul className="mt-4 divide-y divide-line rounded-lg border border-line">
        {data.uploadedNoteFilepaths.map((path, index) => (
          <li key={`${path}-${index}`} className="flex items-center gap-3 py-1 pl-3 pr-1 text-sm">
            <FileIcon className="h-4 w-4 shrink-0 text-brand-600" aria-hidden />
            <span className="min-w-0 flex-1 truncate">{getFileName(path)}</span>
            <IconButton icon={CloseIcon} label={`Remove ${getFileName(path)}`} onClick={() => removeNote(index)} />
          </li>
        ))}
      </ul>
    )}
    <Button variant="secondary" icon={PlusIcon} className="mt-4" onClick={onAddFile}>
      Add a file
    </Button>
  </div>
);

const STEP_VIEWS = [TopicStep, TimeStep, PeopleStep, CheckStep];

/**
 * Hosting a session, a few questions at a time beside a preview of the result. Also edits one:
 * then every step is open from the start and can be saved on its own. `form` comes from the
 * hooks in SessionLogic.
 */
export const SessionForm = ({ title, form, submitLabel, busyLabel, isEditing = false, keepsPassword = false }) => {
  const { sessionData: data, fieldErrors, setField, step, goToStep, isLastStep, isSubmitting, handleSubmit, handleBack } = form;
  const [uploadOpen, setUploadOpen] = useState(false);
  const formRef = useRef(null);
  const headingRef = useRef(null);
  const StepView = STEP_VIEWS[step];

  // After pressing a button, go to what needs fixing, or to the top of the new step.
  const lastStep = useRef(step);
  const submitted = useRef(false);
  useEffect(() => {
    const isNewStep = lastStep.current !== step;
    const direction = submitted.current || isNewStep;
    lastStep.current = step;
    submitted.current = false;
    if (!direction) return;
    const invalid = formRef.current.querySelector('[aria-invalid="true"]');
    (invalid ?? (isNewStep ? headingRef.current : null))?.focus({ preventScroll: !invalid });
  }, [step, fieldErrors]);

  const previous = useRef({ step, from: 'next' });
  if (previous.current.step !== step) previous.current = { step, from: step > previous.current.step ? 'next' : 'back' };

  const bind = (name) => ({ name, value: data[name], onChange: (event) => setField(name, event.target.value) });

  return (
    <>
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <h1 className="text-2xl font-bold sm:pb-3 sm:text-3xl">{title}</h1>
        <Stepper
          labels={SESSION_STEPS.map(({ label }) => label)}
          step={step}
          onStep={goToStep}
          openAll={isEditing}
          className="w-full max-w-md max-sm:-mx-3 max-sm:w-auto"
        />
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
        <form
          ref={formRef}
          noValidate
          onSubmit={(event) => {
            submitted.current = true;
            handleSubmit(event);
          }}
          className="flex flex-col overflow-x-clip rounded-2xl border border-line bg-surface sm:min-h-[27rem]"
        >
          <Swap id={step} from={previous.current.from} className="flex-1 p-5 sm:px-7">
            <h2 ref={headingRef} tabIndex={-1} className="mb-3 text-xl font-semibold outline-none">
              {SESSION_STEPS[step].title}
            </h2>
            <div className="space-y-4">
              <StepView
                {...form}
                data={data}
                errors={fieldErrors}
                bind={bind}
                keepsPassword={keepsPassword}
                onAddFile={() => setUploadOpen(true)}
              />
            </div>
          </Swap>
          <div className="flex justify-between gap-2 border-t border-line px-5 py-4 sm:px-7">
            <Button
              variant="secondary"
              onClick={step === 0 || isEditing ? handleBack : () => goToStep(step - 1)}
              disabled={isSubmitting}
            >
              {step === 0 || isEditing ? 'Cancel' : 'Back'}
            </Button>
            {isEditing || isLastStep ? (
              <Button key="save" type="submit" loading={isSubmitting}>
                {isSubmitting ? busyLabel : submitLabel}
              </Button>
            ) : (
              <Button key="next" type="submit" className="min-w-28">
                Next
              </Button>
            )}
          </div>
        </form>
        <SessionPreview data={data} step={step} className={cn(!isLastStep && 'max-lg:hidden')} />
      </div>
      <UploadNoteDialog open={uploadOpen} onClose={() => setUploadOpen(false)} onUploaded={form.addNote} />
    </>
  );
};
