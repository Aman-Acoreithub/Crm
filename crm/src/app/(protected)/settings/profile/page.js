"use client";

import { useState, useEffect } from 'react';
import ProfileUI from "@/components/ui/Profile";
import { AuthAPI } from "@/lib/api/api"; // Adjust import path based on your structure

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    position: '',
    bio: '',
    avatar: ''
  });

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch user profile from API
      const userData = await AuthAPI.profile();
      
      setUser(userData);
      setFormData({
        name: userData.name || '',
        email: userData.email || '',
        phone: userData.phone || '',
        department: userData.department || '',
        position: userData.position || '',
        bio: userData.bio || '',
        avatar: userData.avatar || `https://ui-avatars.com/api/?name=${userData.name || 'User'}&background=6366f1&color=fff`
      });
    } catch (err) {
      console.error('Error loading profile:', err);
      setError('Failed to load profile data.');
      
      // For demo purposes, create mock data
      const mockUser = {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        department: 'Engineering',
        position: 'Senior Developer',
        bio: 'Passionate full-stack developer with 5+ years of experience in building scalable web applications. Specialized in React, Node.js, and cloud technologies.',
        avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff',
        joinDate: '2023-01-15',
        lastLogin: '2024-01-20 14:30',
        role: 'Admin',
        permissions: ['Read', 'Write', 'Delete', 'Manage Users'],
        stats: {
          projects: 24,
          tasksCompleted: 187,
          efficiency: 92
        }
      };
      
      setUser(mockUser);
      setFormData({
        name: mockUser.name,
        email: mockUser.email,
        phone: mockUser.phone,
        department: mockUser.department,
        position: mockUser.position,
        bio: mockUser.bio,
        avatar: mockUser.avatar
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async () => {
    try {
      setSaving(true);
      setError(null);
      setSuccess(null);

      // Validate form data
      if (!formData.name.trim() || !formData.email.trim()) {
        throw new Error('Name and email are required');
      }

      // In real implementation, call API to update profile
      // await AuthAPI.updateProfile(formData);
      
      // For demo, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Update user state
      setUser(prev => ({
        ...prev,
        ...formData
      }));

      setSuccess('Profile updated successfully!');
      setIsEditing(false);
    } catch (err) {
      console.error('Error saving profile:', err);
      setError(err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    // Reset form data to current user data
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      department: user?.department || '',
      position: user?.position || '',
      bio: user?.bio || '',
      avatar: user?.avatar || ''
    });
    setIsEditing(false);
    setError(null);
  };

  const handleAvatarUpload = async (file) => {
    try {
      // In real implementation, upload to server
      // const uploadedUrl = await uploadAvatar(file);
      
      // For demo, create object URL
      const imageUrl = URL.createObjectURL(file);
      
      setFormData(prev => ({
        ...prev,
        avatar: imageUrl
      }));
      
      setSuccess('Avatar updated successfully!');
    } catch (err) {
      console.error('Error uploading avatar:', err);
      setError('Failed to upload avatar.');
    }
  };

  const handlePasswordChange = async (currentPassword, newPassword, confirmPassword) => {
    try {
      if (newPassword !== confirmPassword) {
        throw new Error('New passwords do not match');
      }

      if (newPassword.length < 8) {
        throw new Error('Password must be at least 8 characters long');
      }

      // In real implementation, call API to change password
      // await AuthAPI.changePassword(currentPassword, newPassword);
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSuccess('Password changed successfully!');
      return true;
    } catch (err) {
      setError(err.message || 'Failed to change password.');
      return false;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 p-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-white">Profile Management</h1>
              <p className="text-gray-400 mt-1">Manage your account settings and preferences</p>
            </div>
            <div className="text-sm text-gray-400">
              Last login: <span className="text-white">{new Date(user?.lastLogin).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </header>

      <ProfileUI
        user={user}
        isEditing={isEditing}
        saving={saving}
        error={error}
        success={success}
        formData={formData}
        onEditToggle={() => setIsEditing(!isEditing)}
        onInputChange={handleInputChange}
        onSave={handleSaveProfile}
        onCancel={handleCancelEdit}
        onAvatarUpload={handleAvatarUpload}
        onPasswordChange={handlePasswordChange}
      />
    </div>
  );
}