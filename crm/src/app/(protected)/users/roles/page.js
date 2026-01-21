"use client";

import { useState, useEffect } from 'react';
import RoleUI from "@/components/ui/Role";
import { roleApi, allUsersApi, admins } from "@/lib/api/api";

export default function RolesPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);
  const [availablePermissions, setAvailablePermissions] = useState([
    { id: 1, name: 'Read Data', category: 'Data Access' },
    { id: 2, name: 'Write Data', category: 'Data Access' },
    { id: 3, name: 'Delete Data', category: 'Data Access' },
    { id: 4, name: 'User Management', category: 'Administration' },
    { id: 5, name: 'Content Management', category: 'Administration' },
    { id: 6, name: 'Settings Access', category: 'Administration' },
    { id: 7, name: 'Dashboard View', category: 'Analytics' },
    { id: 8, name: 'Reports Access', category: 'Analytics' },
  ]);
  const [userPermissions, setUserPermissions] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadUsersData();
  }, []);

  const loadUsersData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // In real implementation, you would fetch from API
      // For demo, creating mock data
      const mockUsers = [
        {
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
          role: 'admin',
          permissions: [1, 2, 3, 4, 5, 6, 7, 8]
        },
        {
          id: 2,
          name: 'Jane Smith',
          email: 'jane@example.com',
          role: 'manager',
          permissions: [1, 2, 4, 7]
        },
        {
          id: 3,
          name: 'Bob Johnson',
          email: 'bob@example.com',
          role: 'user',
          permissions: [1, 7]
        },
        {
          id: 4,
          name: 'Alice Brown',
          email: 'alice@example.com',
          role: 'editor',
          permissions: [1, 2, 5, 7]
        },
        {
          id: 5,
          name: 'Charlie Wilson',
          email: 'charlie@example.com',
          role: 'viewer',
          permissions: [1]
        },
        {
          id: 6,
          name: 'Diana Prince',
          email: 'diana@example.com',
          role: 'super_admin',
          permissions: [1, 2, 3, 4, 5, 6, 7, 8]
        },
      ];
      
      // For real API calls, uncomment below:
      // const [usersData, adminsData] = await Promise.all([
      //   allUsersApi.getAllUsers(),
      //   admins.getAllAdmin()
      // ]);
      
      // const combinedUsers = [
      //   ...adminsData.map(admin => ({ ...admin, role: 'admin' })),
      //   ...usersData.map(user => ({ ...user, role: 'user' }))
      // ];
      
      setUsers(mockUsers);
    } catch (err) {
      console.error('Error loading users:', err);
      setError('Failed to load user data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleManageClick = async (user) => {
    try {
      setSelectedUser(user);
      
      // In real implementation, fetch user permissions from API
      // const permissions = await roleApi.getUserPermissions(user.id);
      
      // For demo, use user's permissions array
      const userPerms = availablePermissions.filter(perm => 
        user.permissions.includes(perm.id)
      );
      
      setUserPermissions(userPerms);
      setIsManageModalOpen(true);
    } catch (err) {
      console.error('Error loading user permissions:', err);
      setError('Failed to load user permissions.');
    }
  };

  const handlePermissionToggle = async (permissionId) => {
    try {
      if (!selectedUser) return;
      
      const isCurrentlyGranted = userPermissions.some(p => p.id === permissionId);
      
      if (isCurrentlyGranted) {
        // Remove permission
        // await roleApi.revokePermission(selectedUser.id, permissionId);
        setUserPermissions(prev => prev.filter(p => p.id !== permissionId));
        
        // Update user in users list
        setUsers(prev => prev.map(user => 
          user.id === selectedUser.id 
            ? { 
                ...user, 
                permissions: user.permissions.filter(id => id !== permissionId) 
              }
            : user
        ));
      } else {
        // Add permission
        // await roleApi.grantPermission(selectedUser.id, permissionId);
        const permissionToAdd = availablePermissions.find(p => p.id === permissionId);
        if (permissionToAdd) {
          setUserPermissions(prev => [...prev, permissionToAdd]);
          
          // Update user in users list
          setUsers(prev => prev.map(user => 
            user.id === selectedUser.id 
              ? { 
                  ...user, 
                  permissions: [...user.permissions, permissionId] 
                }
              : user
          ));
        }
      }
    } catch (err) {
      console.error('Error updating permission:', err);
      setError('Failed to update permission.');
    }
  };

  const handleAddPermission = async (permissionName, permissionCategory) => {
    try {
      const newPermission = {
        id: availablePermissions.length + 1,
        name: permissionName,
        category: permissionCategory || 'Custom'
      };
      
      setAvailablePermissions(prev => [...prev, newPermission]);
    } catch (err) {
      console.error('Error adding permission:', err);
      setError('Failed to add new permission.');
    }
  };

  const handleDeletePermission = async (permissionId) => {
    try {
      setAvailablePermissions(prev => prev.filter(p => p.id !== permissionId));
      setUserPermissions(prev => prev.filter(p => p.id !== permissionId));
      
      // Update all users to remove this permission
      setUsers(prev => prev.map(user => ({
        ...user,
        permissions: user.permissions.filter(id => id !== permissionId)
      })));
    } catch (err) {
      console.error('Error deleting permission:', err);
      setError('Failed to delete permission.');
    }
  };

  const handleCloseModal = () => {
    setIsManageModalOpen(false);
    setSelectedUser(null);
    setUserPermissions([]);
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
              <h1 className="text-2xl font-bold text-white">Role Management</h1>
              <p className="text-gray-400 mt-1">Manage user roles and permissions</p>
            </div>
            <div className="text-sm text-gray-400">
              Total Users: <span className="font-semibold text-white">{users.length}</span>
            </div>
          </div>
        </div>
      </header>

      <RoleUI
        users={users}
        error={error}
        selectedUser={selectedUser}
        isManageModalOpen={isManageModalOpen}
        availablePermissions={availablePermissions}
        userPermissions={userPermissions}
        onManageClick={handleManageClick}
        onPermissionToggle={handlePermissionToggle}
        onAddPermission={handleAddPermission}
        onDeletePermission={handleDeletePermission}
        onCloseModal={handleCloseModal}
      />
    </div>
  );
}