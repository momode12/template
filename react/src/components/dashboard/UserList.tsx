import type { UserProfileData } from '../../types/user.types';
import { UserCard } from './UserCard';
import { LoadingSpinner } from '../shared/LoadingSpinner';
import { ErrorMessage } from '../shared/ErrorMessage';
import { EmptyState } from './EmptyState';

interface UserListProps {
  users: UserProfileData[];
  isLoading: boolean;
  error: string | null;
  onUserClick?: (user: UserProfileData) => void;
}

export const UserList = ({ users, isLoading, error, onUserClick }: UserListProps) => {
  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage errors={[error]} />;
  }

  if (users.length === 0) {
    return <EmptyState message="Aucun utilisateur trouvé" />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {users.map((user) => (
        <UserCard key={user.id} user={user} onClick={() => onUserClick?.(user)} />
      ))}
    </div>
  );
};