export const validators = {
  email: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  required: (value: string): boolean => {
    return value.trim().length > 0;
  },

  password: (password: string): { valid: boolean; message?: string; errors: string[] } => {
    const errors: string[] = [];
    
    if (password.length < 6) {
      errors.push("Le mot de passe doit contenir au moins 6 caractères");
    }
    
    if (!/[A-Z]/.test(password)) {
      errors.push("Au moins une lettre majuscule requise");
    }
    
    if (!/[a-z]/.test(password)) {
      errors.push("Au moins une lettre minuscule requise");
    }
    
    if (!/[0-9]/.test(password)) {
      errors.push("Au moins un chiffre requis");
    }
    
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push("Au moins un caractère spécial requis (!@#$%^&*...)");
    }
    
    return {
      valid: errors.length === 0,
      message: errors.length > 0 ? errors[0] : undefined,
      errors
    };
  },

  matchPasswords: (password: string, confirmPassword: string): boolean => {
    return password === confirmPassword && password.length > 0;
  }
};

export default validators;