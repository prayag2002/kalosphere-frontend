import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { authApi } from '@/api/auth';
import AuthLayout from '@/components/layout/AuthLayout';
import Button from '@/components/ui/Button';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      return;
    }
    authApi
      .verifyEmail(token)
      .then(() => setStatus('success'))
      .catch(() => setStatus('error'));
  }, [token]);

  if (status === 'loading') {
    return (
      <AuthLayout title="Verifying email...">
        <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
          <LoadingSpinner size={40} />
        </div>
      </AuthLayout>
    );
  }

  if (status === 'success') {
    return (
      <AuthLayout title="Email verified!" subtitle="Your account is now active.">
        <div className="auth-form">
          <div className="auth-success-banner">
            Your email has been verified successfully. You can now sign in.
          </div>
          <Link to="/login">
            <Button style={{ width: '100%' }}>Go to Login</Button>
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Verification failed" subtitle="The link may be invalid or expired.">
      <div className="auth-form">
        <div className="auth-error-banner">
          We couldn&apos;t verify your email. Please try requesting a new verification link.
        </div>
        <Link to="/login">
          <Button variant="secondary" style={{ width: '100%' }}>Go to Login</Button>
        </Link>
      </div>
    </AuthLayout>
  );
}
