import { useState, type FormEvent } from 'react';
import { Shield, Lock, Palette, AlertTriangle, Sun, Moon } from 'lucide-react';
import { authApi } from '@/api/auth';
import { useAuthStore } from '@/stores/authStore';
import { useThemeStore } from '@/stores/themeStore';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import toast from 'react-hot-toast';
import './Settings.css';

export default function Settings() {
  const { logout } = useAuthStore();
  const { theme, toggle } = useThemeStore();

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }
    setPasswordLoading(true);
    try {
      await authApi.changePassword(currentPassword, newPassword, confirmPassword);
      toast.success('Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch {
      toast.error('Failed to change password. Check your current password.');
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleDeactivate = async () => {
    const password = window.prompt('Enter your password to confirm account deactivation:');
    if (!password) return;
    if (!window.confirm('Are you sure? This will deactivate your account.')) return;
    try {
      await authApi.deactivateAccount(password);
      await logout();
      toast.success('Account deactivated.');
    } catch {
      toast.error('Failed to deactivate. Check your password.');
    }
  };

  return (
    <div className="settings">
      <h1 className="settings-title">Settings</h1>

      {/* Password */}
      <Card className="settings-section">
        <div className="settings-section-header">
          <Lock size={20} />
          <h2>Change Password</h2>
        </div>
        <form className="settings-form" onSubmit={handleChangePassword}>
          <Input
            label="Current Password"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
          <Input
            label="New Password"
            type="password"
            placeholder="Min 8 characters"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <Input
            label="Confirm New Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <Button type="submit" size="sm" isLoading={passwordLoading}>
            Update Password
          </Button>
        </form>
      </Card>

      {/* Security */}
      <Card className="settings-section">
        <div className="settings-section-header">
          <Shield size={20} />
          <h2>Security</h2>
        </div>
        <div className="settings-item">
          <div>
            <strong>Two-Factor Authentication</strong>
            <p>Add an extra layer of security to your account.</p>
          </div>
          <Button variant="secondary" size="sm" disabled>
            Setup MFA
          </Button>
        </div>
      </Card>

      {/* Appearance */}
      <Card className="settings-section">
        <div className="settings-section-header">
          <Palette size={20} />
          <h2>Appearance</h2>
        </div>
        <div className="settings-item">
          <div>
            <strong>Theme</strong>
            <p>Currently using {theme} mode.</p>
          </div>
          <Button variant="secondary" size="sm" onClick={toggle}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            Switch to {theme === 'dark' ? 'Light' : 'Dark'}
          </Button>
        </div>
      </Card>

      {/* Danger */}
      <Card className="settings-section settings-danger">
        <div className="settings-section-header">
          <AlertTriangle size={20} />
          <h2>Danger Zone</h2>
        </div>
        <div className="settings-item">
          <div>
            <strong>Deactivate Account</strong>
            <p>Permanently deactivate your account. This action cannot be undone.</p>
          </div>
          <Button variant="danger" size="sm" onClick={handleDeactivate}>
            Deactivate
          </Button>
        </div>
      </Card>
    </div>
  );
}
