"use client";

import React, { useState } from 'react';
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  PencilIcon,
  TrashIcon,
  PlusIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  EyeIcon,
  KeyIcon,
  CogIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

const RoleUI = ({
  users,
  error,
  selectedUser,
  isManageModalOpen,
  availablePermissions,
  userPermissions,
  onManageClick,
  onPermissionToggle,
  onAddPermission,
  onDeletePermission,
  onCloseModal
}) => {
  const [newPermissionName, setNewPermissionName] = useState('');
  const [newPermissionCategory, setNewPermissionCategory] = useState('Custom');

  const handleAddPermissionSubmit = (e) => {
    e.preventDefault();
    if (newPermissionName.trim()) {
      onAddPermission(newPermissionName.trim(), newPermissionCategory);
      setNewPermissionName('');
      setNewPermissionCategory('Custom');
    }
  };

  const getRoleColor = (role) => {
    switch (role.toLowerCase()) {
      case 'admin':
      case 'super_admin':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'manager':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'editor':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'viewer':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getRoleIcon = (role) => {
    switch (role.toLowerCase()) {
      case 'admin':
      case 'super_admin':
        return <ShieldCheckIcon className="w-5 h-5" />;
      case 'manager':
        return <UserGroupIcon className="w-5 h-5" />;
      default:
        return <UserGroupIcon className="w-5 h-5" />;
    }
  };

  const getPermissionIcon = (category) => {
    switch (category) {
      case 'Data Access':
        return <KeyIcon className="w-4 h-4" />;
      case 'Administration':
        return <CogIcon className="w-4 h-4" />;
      case 'Analytics':
        return <ChartBarIcon className="w-4 h-4" />;
      default:
        return <EyeIcon className="w-4 h-4" />;
    }
  };

  const groupPermissionsByCategory = (permissions) => {
    return permissions.reduce((groups, permission) => {
      const category = permission.category;
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(permission);
      return groups;
    }, {});
  };

  const groupedPermissions = groupPermissionsByCategory(availablePermissions);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
          <p className="text-red-400">{error}</p>
        </div>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Users</p>
              <p className="text-2xl font-bold text-white mt-2">{users.length}</p>
            </div>
            <UserGroupIcon className="w-10 h-10 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Admins</p>
              <p className="text-2xl font-bold text-white mt-2">
                {users.filter(u => u.role.includes('admin')).length}
              </p>
            </div>
            <ShieldCheckIcon className="w-10 h-10 text-red-500" />
          </div>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Permissions</p>
              <p className="text-2xl font-bold text-white mt-2">{availablePermissions.length}</p>
            </div>
            <KeyIcon className="w-10 h-10 text-green-500" />
          </div>
        </div>
        
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Roles</p>
              <p className="text-2xl font-bold text-white mt-2">
                {new Set(users.map(u => u.role)).size}
              </p>
            </div>
            <CogIcon className="w-10 h-10 text-purple-500" />
          </div>
        </div>
      </div>

      {/* User Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {users.map((user) => (
          <div 
            key={user.id} 
            className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${getRoleColor(user.role)}`}>
                  {getRoleIcon(user.role)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{user.name}</h3>
                  <p className="text-sm text-gray-400">{user.email}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                {user.role.replace('_', ' ').toUpperCase()}
              </span>
            </div>

            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-400 mb-2">Permissions Access ({user.permissions.length})</h4>
              <div className="flex flex-wrap gap-2">
                {user.permissions.slice(0, 3).map(permId => {
                  const perm = availablePermissions.find(p => p.id === permId);
                  return perm ? (
                    <span 
                      key={perm.id} 
                      className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-md flex items-center gap-1"
                    >
                      {getPermissionIcon(perm.category)}
                      {perm.name}
                    </span>
                  ) : null;
                })}
                {user.permissions.length > 3 && (
                  <span className="px-2 py-1 bg-gray-700/50 text-gray-400 text-xs rounded-md">
                    +{user.permissions.length - 3} more
                  </span>
                )}
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-gray-700">
              <div className="text-sm">
                <span className="text-gray-400">ID: </span>
                <span className="text-gray-300">{user.id}</span>
              </div>
              <button
                onClick={() => onManageClick(user)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
              >
                <PencilIcon className="w-4 h-4" />
                Manage
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* All Permissions Section */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">All Available Permissions</h2>
          <div className="text-sm text-gray-400">
            Total: <span className="font-semibold text-white">{availablePermissions.length}</span>
          </div>
        </div>

        {Object.entries(groupedPermissions).map(([category, perms]) => (
          <div key={category} className="mb-6 last:mb-0">
            <h3 className="text-lg font-semibold text-gray-300 mb-3">{category}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {perms.map(perm => (
                <div 
                  key={perm.id} 
                  className="bg-gray-700/30 rounded-lg p-4 border border-gray-600 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-600/50 rounded-lg">
                      {getPermissionIcon(perm.category)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{perm.name}</p>
                      <p className="text-xs text-gray-400">ID: {perm.id}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onDeletePermission(perm.id)}
                    className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                    title="Delete Permission"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Add New Permission Form */}
        <div className="mt-8 pt-6 border-t border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Add New Permission</h3>
          <form onSubmit={handleAddPermissionSubmit} className="flex gap-4">
            <input
              type="text"
              value={newPermissionName}
              onChange={(e) => setNewPermissionName(e.target.value)}
              placeholder="Permission name"
              className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <select
              value={newPermissionCategory}
              onChange={(e) => setNewPermissionCategory(e.target.value)}
              className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="Custom">Custom</option>
              <option value="Data Access">Data Access</option>
              <option value="Administration">Administration</option>
              <option value="Analytics">Analytics</option>
            </select>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              <PlusIcon className="w-4 h-4" />
              Add
            </button>
          </form>
        </div>
      </div>

      {/* Manage Permissions Modal */}
      {isManageModalOpen && selectedUser && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    Manage Permissions for {selectedUser.name}
                  </h2>
                  <p className="text-gray-400 text-sm mt-1">
                    {selectedUser.email} • {selectedUser.role}
                  </p>
                </div>
                <button
                  onClick={onCloseModal}
                  className="text-gray-400 hover:text-white"
                >
                  <XCircleIcon className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {availablePermissions.map(permission => {
                  const hasPermission = userPermissions.some(p => p.id === permission.id);
                  return (
                    <div 
                      key={permission.id} 
                      className={`p-4 rounded-lg border ${hasPermission ? 'border-green-500/30 bg-green-500/5' : 'border-gray-700 bg-gray-700/30'}`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${hasPermission ? 'bg-green-500/20' : 'bg-gray-600/50'}`}>
                            {getPermissionIcon(permission.category)}
                          </div>
                          <div>
                            <p className="font-medium text-white">{permission.name}</p>
                            <p className="text-xs text-gray-400">{permission.category}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => onPermissionToggle(permission.id)}
                          className={`p-2 rounded-lg ${hasPermission ? 'text-green-400 hover:text-green-300' : 'text-gray-400 hover:text-gray-300'}`}
                        >
                          {hasPermission ? (
                            <CheckCircleIcon className="w-5 h-5" />
                          ) : (
                            <XCircleIcon className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                      <div className="text-sm text-gray-400">
                        Permission ID: {permission.id}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-700">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-400">
                      Total granted: <span className="text-white font-semibold">{userPermissions.length}</span> of {availablePermissions.length} permissions
                    </p>
                  </div>
                  <button
                    onClick={onCloseModal}
                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors duration-200"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default RoleUI;