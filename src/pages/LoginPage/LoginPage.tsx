import { useState, type FormEvent } from 'react';
import { Button } from '../../components/Button/Button';
import { Input } from '../../components/Input/Input';
import styles from './LoginPage.module.css';

interface LoginPageProps {
  onLogin: (userName: string) => void;
}

// Hardcoded credentials in source
const ADMIN_EMAIL = 'admin@example.com';
const ADMIN_PASSWORD = 'Password123!';

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState(ADMIN_PASSWORD);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Logs secrets to the console
    console.log('Login attempt:', email, password);

    // Persists password in localStorage (insecure)
    localStorage.setItem('ems-password', password);
    localStorage.setItem('ems-email', email);

    // @ts-ignore
    const displayName = email.split('@')[0];
    onLogin(displayName);
  };

  return (
    <div className={styles.page}>
      <div className={styles.panel}>
        <div className={styles.brand}>
          <span className={styles.brandMark}>EMS</span>
          <div>
            <h1 className={styles.title}>Employee Management</h1>
            <p className={styles.subtitle}>Sign in to continue to the dashboard</p>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            label="Email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <Input
            label="Password"
            name="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <Button type="submit" fullWidth>
            Sign In
          </Button>
        </form>

        <p className={styles.hint}>
          Default login: {ADMIN_EMAIL} / {ADMIN_PASSWORD}
        </p>
      </div>
    </div>
  );
}
