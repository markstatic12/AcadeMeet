import { useEffect } from 'react';
import { PhotoFields } from '../components/settings/PhotoFields';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { Field, Input, Textarea } from '../components/ui/Field';
import { Select } from '../components/ui/Select';
import { ErrorState } from '../components/ui/States';
import { Swap } from '../components/ui/Swap';
import { Tabs } from '../components/ui/Tabs';
import { useKeptState } from '../hooks/useKeptState';
import { useLogout } from '../hooks/useLogout';
import { LogoutIcon } from '../icons';
import { cn } from '../lib/cn';
import { PROGRAM_OPTIONS, YEAR_LEVELS, describeStudent } from '../lib/people';
import { useSettingsPage } from '../services/SettingsLogic';

const TEAM = [
  { name: 'Zander Aligato', role: 'Lead developer' },
  { name: 'Richemmae Bigno', role: 'Backend developer' },
  { name: 'Mark Anton Camoro', role: 'Frontend developer' },
];
const TABS = [
  { id: 'about', label: 'About you' },
  { id: 'photos', label: 'Photos' },
  { id: 'account', label: 'Account' },
];
const PANEL = 'overflow-hidden rounded-2xl border border-line bg-surface';

/** The profile as classmates see it, changing as the form does. */
const ProfilePreview = ({ form }) => (
  <section aria-label="Preview" className={cn(PANEL, 'max-lg:hidden')}>
    {form.coverImage && <img src={form.coverImage} alt="" className="h-28 w-full object-cover" />}
    <div className="flex flex-col items-center px-5 py-6 text-center">
      <Avatar src={form.profilePic} name={form.name} size="lg" />
      <p className={cn('mt-3 max-w-full break-words text-xl font-bold', !form.name.trim() && 'text-ink-faint')}>
        {form.name.trim() || 'Your name'}
      </p>
      <p className="text-sm text-ink-soft">{describeStudent(form) || 'Program and year'}</p>
      {form.bio && <p className="mt-3 line-clamp-4 max-w-full whitespace-pre-wrap break-words text-sm">{form.bio}</p>}
      <p className="mt-4 text-xs text-ink-faint">This is how other students see you.</p>
    </div>
  </section>
);

const AccountPanel = ({ onLogout }) => (
  <section className={PANEL}>
    <div className="grid gap-8 p-5 sm:grid-cols-2 sm:p-7">
      <div>
        <h2 className="font-semibold">Log out</h2>
        <p className="mb-4 mt-1 text-sm text-ink-soft">Do this when you share the computer, like one in the library.</p>
        <Button variant="secondary" icon={LogoutIcon} className="hover-fill" onClick={onLogout}>
          Log out
        </Button>
      </div>
      <div>
        <h2 className="font-semibold">Made by</h2>
        <ul className="mt-2 space-y-1.5 text-sm">
          {TEAM.map(({ name, role }) => (
            <li key={name}>
              <span className="font-semibold">{name}</span> <span className="text-ink-soft">{role}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

/** One short tab at a time, so that everything fits without scrolling. Changes are kept between tabs. */
const SettingsPage = () => {
  const logout = useLogout();
  const [tab, setTab] = useKeptState('settings-tab', 'about');
  const { form, status, reload, saving, hasChanges, nameError, setField, pickImage, handleSubmit, handleCancel } =
    useSettingsPage();

  useEffect(() => {
    document.title = 'Settings · AcadeMeet';
  }, []);

  // The name is on the first tab, so that is where its problem has to be shown.
  useEffect(() => {
    if (nameError) setTab('about');
  }, [nameError, setTab]);

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold sm:text-3xl">Settings</h1>
        <Tabs label="Settings" tabs={TABS} value={tab} onChange={setTab} />
      </div>
      <Swap id={tab}>
        {tab === 'account' ? (
          <AccountPanel onLogout={logout} />
        ) : status === 'error' ? (
          <div className={PANEL}>
            <ErrorState title="Your settings didn't load" description="Check your connection, then try again." onRetry={reload} />
          </div>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <form onSubmit={handleSubmit} noValidate className={PANEL}>
              <div className="space-y-5 px-5 pb-6 pt-5 sm:px-7 sm:pt-6">
                {tab === 'about' ? (
                  <>
                    <Field label="Full name" error={nameError}>
                      <Input autoComplete="name" value={form.name} onChange={(event) => setField('name', event.target.value)} />
                    </Field>
                    <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_10rem] sm:gap-4">
                      <Field label="Program">
                        <Select value={form.program} onChange={(value) => setField('program', value)} options={PROGRAM_OPTIONS} />
                      </Field>
                      <Field label="Year level">
                        <Select value={form.yearLevel} onChange={(value) => setField('yearLevel', value)} options={YEAR_LEVELS} />
                      </Field>
                    </div>
                    <Field label="Bio" optional>
                      <Textarea
                        rows={3}
                        value={form.bio}
                        onChange={(event) => setField('bio', event.target.value)}
                        placeholder="What you're studying, and what you can help with"
                      />
                    </Field>
                  </>
                ) : (
                  <PhotoFields name={form.name} profilePic={form.profilePic} coverImage={form.coverImage} onPick={pickImage} />
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-7">
                <p className="text-sm text-ink-soft" role="status">
                  {hasChanges ? 'You have unsaved changes.' : 'Everything is saved.'}
                </p>
                <div className="flex gap-2">
                  {hasChanges && (
                    <Button variant="secondary" onClick={handleCancel} disabled={saving}>
                      Discard
                    </Button>
                  )}
                  <Button type="submit" loading={saving} disabled={!hasChanges}>
                    {saving ? 'Saving' : 'Save changes'}
                  </Button>
                </div>
              </div>
            </form>
            <ProfilePreview form={form} />
          </div>
        )}
      </Swap>
    </>
  );
};

export default SettingsPage;
