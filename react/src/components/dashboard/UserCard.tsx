import type { UserProfileData } from '../../types/user.types';
import { Avatar } from '../ui/Avatar';
import { Card, CardBody } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { formatters } from '../../lib/utils/formatters';

interface UserCardProps {
  user: UserProfileData;
  onClick?: () => void;
}

export const UserCard = ({ user, onClick }: UserCardProps) => {
  return (
    <Card hover onClick={onClick}>
      <CardBody>
        <div className="flex items-start gap-4">
          <Avatar fallback={user.email} size="lg" />
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{user.email}</h3>
            <p className="text-sm text-gray-600 mt-1">
              Inscrit le {formatters.date(user.created_at)}
            </p>
            <div className="mt-2">
              <Badge variant="success">Actif</Badge>
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};