import { AuthShell } from '@/components/auth/AuthShell';
import { LogInForm } from '@/components/auth/LogInForm';
import Link from 'next/link';

export default function LogInPage() {
  return (
    <AuthShell title="Welcome to your Table." subtitle="Curation for the Modern Epicurean">
      <LogInForm />
      <Link href="/sign-up" className="text-muted-foreground text-center">
        New to Mesa? <span className="text-primary font-bold">Create Account</span>
      </Link>
    </AuthShell>
  );
}
