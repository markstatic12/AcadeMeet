import { AuthView } from '../components/auth/AuthView';
import { Button } from '../components/ui/Button';
import { Field, Input, PasswordInput } from '../components/ui/Field';
import { Notice } from '../components/ui/Notice';
import { useLoginPage } from '../services/AuthLogic';

const LoginPage = () => {
  const { email, password, error, loading, setEmail, setPassword, handleSubmit } = useLoginPage();

  return (
    <AuthView
      title="Welcome back"
      description="Log in to see who's studying and when."
      headline="Good company for hard subjects."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && <Notice tone="error">{error}</Notice>}
        <Field label="Email">
          <Input
            type="email"
            name="email"
            autoComplete="email"
            required
            className="h-12 px-5"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>
        <Field label="Password">
          <PasswordInput
            name="password"
            autoComplete="current-password"
            required
            className="h-12 px-5"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Field>
        <Button type="submit" loading={loading} className="h-12 w-full">
          {loading ? 'Logging in' : 'Log in'}
        </Button>
      </form>
    </AuthView>
  );
};

export default LoginPage;
