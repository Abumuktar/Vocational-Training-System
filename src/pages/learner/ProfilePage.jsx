import { useState } from 'react';
import { Camera, User, Mail, Phone, MapPin, Save, Eye, EyeOff } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john@example.com',
    phone: user?.phone || '+234 800 000 0000',
    location: user?.location || 'Lagos, Nigeria',
    bio: user?.bio || '',
  });

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-navy-900">Profile Settings</h1>
        <p className="text-navy-500 mt-1">Manage your personal information and preferences.</p>
      </div>

      {/* Avatar */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-navy-100 flex items-center justify-center text-navy-500 text-2xl font-bold">
              {form.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-electric-500 text-white flex items-center justify-center hover:bg-electric-600 transition shadow-md">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div>
            <h2 className="font-display font-bold text-navy-900">{form.name}</h2>
            <p className="text-sm text-navy-500">{form.email}</p>
            <p className="text-xs text-electric-500 font-medium mt-1">Apprentice Plan</p>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="card p-6 mb-6">
        <h2 className="font-display font-bold text-navy-900 mb-4">Personal Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">
              <User className="w-3.5 h-3.5 inline mr-1" /> Full Name
            </label>
            <input
              type="text" value={form.name}
              onChange={(e) => update('name', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">
              <Mail className="w-3.5 h-3.5 inline mr-1" /> Email
            </label>
            <input
              type="email" value={form.email}
              onChange={(e) => update('email', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">
              <Phone className="w-3.5 h-3.5 inline mr-1" /> Phone
            </label>
            <input
              type="tel" value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">
              <MapPin className="w-3.5 h-3.5 inline mr-1" /> Location
            </label>
            <input
              type="text" value={form.location}
              onChange={(e) => update('location', e.target.value)}
              className="input-field"
            />
          </div>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-navy-700 mb-1.5">Bio</label>
          <textarea
            rows={3} value={form.bio} placeholder="Tell us about yourself..."
            onChange={(e) => update('bio', e.target.value)}
            className="input-field resize-none"
          />
        </div>
        <div className="mt-5 flex justify-end">
          <button className="btn-primary text-sm inline-flex items-center gap-2">
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>
      </div>

      {/* Learning Preferences */}
      <div className="card p-6 mb-6">
        <h2 className="font-display font-bold text-navy-900 mb-4">Learning Preferences</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-navy-900 text-sm">Email Notifications</p>
              <p className="text-xs text-navy-500">Receive updates about your learning progress</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-navy-200 peer-focus:ring-2 peer-focus:ring-electric-500 rounded-full peer peer-checked:bg-electric-500 transition after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-navy-900 text-sm">Daily Reminders</p>
              <p className="text-xs text-navy-500">Get daily learning reminders</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-navy-200 peer-focus:ring-2 peer-focus:ring-electric-500 rounded-full peer peer-checked:bg-electric-500 transition after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
            </label>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-navy-900 text-sm">Achievement Alerts</p>
              <p className="text-xs text-navy-500">Get notified when you earn a badge</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-navy-200 peer-focus:ring-2 peer-focus:ring-electric-500 rounded-full peer peer-checked:bg-electric-500 transition after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
            </label>
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="card p-6">
        <h2 className="font-display font-bold text-navy-900 mb-4">Change Password</h2>
        <div className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Current Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter current password"
                className="input-field pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">New Password</label>
            <input type="password" placeholder="Enter new password" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy-700 mb-1.5">Confirm New Password</label>
            <input type="password" placeholder="Confirm new password" className="input-field" />
          </div>
          <button className="btn-secondary text-sm">Update Password</button>
        </div>
      </div>
    </div>
  );
}
