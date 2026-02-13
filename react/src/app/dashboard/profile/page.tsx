'use client';

import { PageTransition } from '../../../components/shared/PageTransition';
import { UserProfile } from '../../../components/dashboard/UserProfile';
import { Card, CardHeader, CardBody } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { useProfile } from '../../../hooks/useProfile';
import { LoadingSpinner } from '../../../components/shared/LoadingSpinner';

export default function ProfilePage() {
  const { profile, isLoading } = useProfile();

  if (isLoading || !profile) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mon Profil</h1>
          <p className="text-gray-600 mt-1">Gérez vos informations personnelles</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <UserProfile user={profile} />
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold">Actions rapides</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full">
                    Modifier le profil
                  </Button>
                  <Button variant="outline" className="w-full">
                    Changer le mot de passe
                  </Button>
                  <Button variant="danger" className="w-full">
                    Supprimer le compte
                  </Button>
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold">Sécurité</h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Authentification 2FA</span>
                    <span className="text-xs text-gray-500">Désactivée</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Sessions actives</span>
                    <span className="text-xs text-gray-500">1</span>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}