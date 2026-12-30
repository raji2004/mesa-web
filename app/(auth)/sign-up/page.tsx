import { AuthShell } from '@/components/auth/AuthShell';
import { SignUpForm } from '@/components/auth/SignUpForm';
import Link from 'next/link';

export default function SignUpPage() {
  return (
    <AuthShell title="Welcome to your Table." subtitle="Join our community of digital epicureans.">
      <SignUpForm />
      <Link href="/log-in" className="text-muted-foreground text-center">
        Already have an account? <span className="text-primary font-bold">Log In</span>
      </Link>
    </AuthShell>
  );
}
