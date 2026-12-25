import { AuthView } from '../components/auth/AuthView';
import { StudentCard } from '../components/auth/StudentCard';
import { Button } from '../components/ui/Button';
import { ChoiceChips } from '../components/ui/ChoiceChips';
import { Field, Input, PasswordInput } from '../components/ui/Field';
import { Notice } from '../components/ui/Notice';
import { PROGRAMS, YEAR_LEVELS } from '../lib/people';
import { useSignupPage } from '../services/AuthLogic';

const SignupPage = () => {
  const { step, form, errors, formError, loading, lit, setField, goBack, handleSubmit } = useSignupPage();

  if (step === 1) {
    return (
      <AuthView
        lit={lit}
        title="Create your account"
        description="Step 1 of 2. You'll use these to log in."
        headline="Find people to study with."
      >
        <form key="account" onSubmit={handleSubmit} noValidate className="space-y-5">
          <Field label="Email" error={errors.email}>
            <Input
              type="email"
              name="email"
              autoComplete="email"
              autoFocus
              className="h-12 px-5"
              value={form.email}
              onChange={(event) => setField('email', event.target.value)}
            />
          </Field>
          <Field label="Password" hint="At least 6 characters." error={errors.password}>
            <PasswordInput
              name="password"
              autoComplete="new-password"
              className="h-12 px-5"
              value={form.password}
              onChange={(event) => setField('password', event.target.value)}
            />
          </Field>
          <Button type="submit" className="h-12 w-full">
            Continue
          </Button>
        </form>
      </AuthView>
    );
  }

  return (
    <AuthView
      lit={lit}
      title="Tell us who you are"
      description="Step 2 of 2. This helps classmates recognise you."
      isMidway
      preview={<StudentCard name={form.name} program={form.program} yearLevel={form.yearLevel} />}
    >
      <form key="student" onSubmit={handleSubmit} noValidate className="space-y-4 md:space-y-5">
        {formError && <Notice tone="error">{formError}</Notice>}
        <Field label="Full name" error={errors.name}>
          <Input
            name="name"
            autoComplete="name"
            autoFocus
            maxLength={100}
            className="px-5 md:h-12"
            value={form.name}
            onChange={(event) => setField('name', event.target.value)}
          />
        </Field>
        <ChoiceChips
          label="Program"
          options={PROGRAMS}
          value={form.program}
          onChange={(value) => setField('program', value)}
          error={errors.program}
        />
        <ChoiceChips
          label="Year level"
          oneRow
          options={YEAR_LEVELS}
          value={form.yearLevel}
          onChange={(value) => setField('yearLevel', value)}
          error={errors.yearLevel}
        />
        <div className="flex gap-2 pt-1">
          <Button variant="secondary" onClick={goBack} disabled={loading} className="h-12 px-6">
            Back
          </Button>
          <Button type="submit" loading={loading} className="h-12 flex-1">
            {loading ? 'Creating account' : 'Create account'}
          </Button>
        </div>
      </form>
    </AuthView>
  );
};

export default SignupPage;
