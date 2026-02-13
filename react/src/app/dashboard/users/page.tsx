'use client';

import { useState } from 'react';
import { PageTransition } from '../../../components/shared/PageTransition';
import { UserList } from '../../../components/dashboard/UserList';
import { Modal } from '../../../components/ui/Modal';
import { UserProfile } from '../../../components/dashboard/UserProfile';
import { Input } from '../../../components/ui/Input';
import { useUsers } from '../../../hooks/useUsers';
import { useDebounce } from '../../../hooks/useDebounce';
import type { UserProfileData } from '../../../types/user.types';

export default function UsersPage() {
  const { users, isLoading, error } = useUsers();
  const [selectedUser, setSelectedUser] = useState<UserProfileData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 300);

  const filteredUsers = users.filter((user) =>
    user.email.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Utilisateurs</h1>
            <p className="text-gray-600 mt-1">
              {users.length} utilisateur{users.length > 1 ? 's' : ''} au total
            </p>
          </div>
        </div>

        <div className="max-w-md">
          <Input
            type="search"
            placeholder="Rechercher un utilisateur..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <UserList
          users={filteredUsers}
          isLoading={isLoading}
          error={error}
          onUserClick={setSelectedUser}
        />

        <Modal
          isOpen={!!selectedUser}
          onClose={() => setSelectedUser(null)}
          title="Détails de l'utilisateur"
          size="md"
        >
          {selectedUser && <UserProfile user={selectedUser} />}
        </Modal>
      </div>
    </PageTransition>
  );
}