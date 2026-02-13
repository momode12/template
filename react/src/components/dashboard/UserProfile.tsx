import type { UserProfileData } from '../../types/user.types';
import { Card, CardHeader, CardBody } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { formatters } from '../../lib/utils/formatters';

interface UserProfileProps {
  user: UserProfileData;
}

export const UserProfile = ({ user }: UserProfileProps) => {
  return (
    <Card>
      <CardHeader>
        <h2 className="text-xl font-semibold">Profil utilisateur</h2>
      </CardHeader>
      <CardBody>
        <div className="flex flex-col items-center text-center">
          <Avatar fallback={user.email} size="xl" />
          <h3 className="mt-4 text-2xl font-bold text-gray-900">{user.email}</h3>
          <p className="text-gray-600 mt-1">ID: {user.id}</p>
          <div className="mt-4">
            <Badge variant="success">Actif</Badge>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex justify-between py-3 border-b border-gray-200">
            <span className="font-medium text-gray-700">Email</span>
            <span className="text-gray-900">{user.email}</span>
          </div>
          <div className="flex justify-between py-3 border-b border-gray-200">
            <span className="font-medium text-gray-700">Date d'inscription</span>
            <span className="text-gray-900">{formatters.date(user.created_at)}</span>
          </div>
          <div className="flex justify-between py-3">
            <span className="font-medium text-gray-700">Membre depuis</span>
            <span className="text-gray-900">{formatters.relativeTime(user.created_at)}</span>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};