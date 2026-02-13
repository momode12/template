import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { ErrorMessage } from '../shared/ErrorMessage';
import { validators } from '../../lib/utils/validators';
import { ROUTES } from '../../config/routes';

export const RegisterForm = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [generalErrors, setGeneralErrors] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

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

  // Validation en temps réel de la confirmation du mot de passe
  useEffect(() => {
    if (formData.confirmPassword.length > 0) {
      if (!validators.matchPasswords(formData.password, formData.confirmPassword)) {
        setErrors(prev => ({ ...prev, confirmPassword: 'Les mots de passe ne correspondent pas' }));
      } else {
        setErrors(prev => ({ ...prev, confirmPassword: '' }));
      }
    } else {
      setErrors(prev => ({ ...prev, confirmPassword: '' }));
    }
  }, [formData.password, formData.confirmPassword]);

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

  const validate = (): boolean => {
    const newErrors = { email: '', password: '', confirmPassword: '' };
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
    const passwordValidation = validators.password(formData.password);
    if (!passwordValidation.valid) {
      newErrors.password = passwordValidation.message || '';
      validationErrors.push(...passwordValidation.errors);
      isValid = false;
    }

    // Validation confirmation password
    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'La confirmation est requise';
      validationErrors.push('La confirmation du mot de passe est requise');
      isValid = false;
    } else if (!validators.matchPasswords(formData.password, formData.confirmPassword)) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
      validationErrors.push('Les mots de passe ne correspondent pas');
      isValid = false;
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
      await register(formData);
      navigate(ROUTES.DASHBOARD);
    } catch (error) {
      console.error('Register error:', error);
      
      // Gestion des erreurs de l'API
      let errorMessage = 'Une erreur est survenue lors de l\'inscription';
      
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
          title="Erreur d'inscription" 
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

      <Input
        type="password"
        label="Confirmer le mot de passe"
        placeholder="••••••••"
        value={formData.confirmPassword}
        onChange={(e) => {
          setFormData({ ...formData, confirmPassword: e.target.value });
          if (generalErrors.length > 0) setGeneralErrors([]);
        }}
        error={errors.confirmPassword}
        showPasswordToggle
        required
      />

      <Button type="submit" className="w-full" isLoading={isLoading}>
        S'inscrire
      </Button>

      <div className="text-center">
        <p className="text-sm text-gray-600">
          Déjà un compte ?{' '}
          <Link to={ROUTES.LOGIN} className="text-blue-600 hover:text-blue-700 font-medium">
            Se connecter
          </Link>
        </p>
      </div>
    </form>
  );
};