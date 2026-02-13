import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { ErrorMessage } from '../shared/ErrorMessage';
import { validators } from '../../lib/utils/validators';
import { ROUTES } from '../../config/routes';

export const LoginForm = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [generalErrors, setGeneralErrors] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Validation en temps réel de l'email
  useEffect(() => {
    if (formData.email.length > 0) {
      if (!validators.email(formData.email)) {
        setErrors(prev => ({ ...prev, email: 'Format d\'email invalide' }));
      } else {
        setErrors(prev => ({ ...prev, email: '' }));
      }
    } else {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  }, [formData.email]);

  // Validation en temps réel du mot de passe
  useEffect(() => {
    if (formData.password.length > 0) {
      const passwordValidation = validators.password(formData.password);
      if (!passwordValidation.valid) {
        setErrors(prev => ({ ...prev, password: passwordValidation.message || '' }));
      } else {
        setErrors(prev => ({ ...prev, password: '' }));
      }
    } else {
      setErrors(prev => ({ ...prev, password: '' }));
    }
  }, [formData.password]);

  const validate = (): boolean => {
    const newErrors = { email: '', password: '' };
    const validationErrors: string[] = [];
    let isValid = true;

    // Validation email
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis';
      validationErrors.push('L\'email est requis');
      isValid = false;
    } else if (!validators.email(formData.email)) {
      newErrors.email = 'Format d\'email invalide';
      validationErrors.push('Le format de l\'email est invalide');
      isValid = false;
    }

    // Validation password
    if (!formData.password) {
      newErrors.password = 'Le mot de passe est requis';
      validationErrors.push('Le mot de passe est requis');
      isValid = false;
    } else {
      const passwordValidation = validators.password(formData.password);
      if (!passwordValidation.valid) {
        newErrors.password = passwordValidation.message || '';
        validationErrors.push(...passwordValidation.errors);
        isValid = false;
      }
    }

    setErrors(newErrors);
    setGeneralErrors(validationErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset des erreurs générales
    setGeneralErrors([]);
    
    if (!validate()) return;

    setIsLoading(true);
    try {
      await login(formData);
      navigate(ROUTES.DASHBOARD);
    } catch (error) {
      console.error('Login error:', error);
      
      // Gestion des erreurs de l'API
      let errorMessage = 'Une erreur est survenue lors de la connexion';
      
      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'object' && error !== null && 'response' in error) {
        const apiError = error as { response?: { data?: { message?: string } } };
        errorMessage = apiError.response?.data?.message || errorMessage;
      }
      
      setGeneralErrors([errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {generalErrors.length > 0 && (
        <ErrorMessage 
          errors={generalErrors} 
          title="Erreur de connexion" 
        />
      )}

      <Input
        type="email"
        label="Email"
        placeholder="votre@email.com"
        value={formData.email}
        onChange={(e) => {
          setFormData({ ...formData, email: e.target.value });
          if (generalErrors.length > 0) setGeneralErrors([]);
        }}
        error={errors.email}
        required
      />

      <Input
        type="password"
        label="Mot de passe"
        placeholder="••••••••"
        value={formData.password}
        onChange={(e) => {
          setFormData({ ...formData, password: e.target.value });
          if (generalErrors.length > 0) setGeneralErrors([]);
        }}
        error={errors.password}
        showPasswordToggle
        required
      />

      <Button type="submit" className="w-full" isLoading={isLoading}>
        Se connecter
      </Button>

      <div className="text-center">
        <p className="text-sm text-gray-600">
          Pas encore de compte ?{' '}
          <Link to={ROUTES.REGISTER} className="text-blue-600 hover:text-blue-700 font-medium">
            S'inscrire
          </Link>
        </p>
      </div>
    </form>
  );
};