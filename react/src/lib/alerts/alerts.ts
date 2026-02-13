import Swal from 'sweetalert2';
import swalConfig from '../../config/swall.config';

export const alerts = {
  success: (message: string, title = 'Succès') => {
    return swalConfig.fire({
      icon: 'success',
      title,
      text: message,
      timer: 3000,
      showConfirmButton: false,
    });
  },

  error: (message: string, title = 'Erreur') => {
    return swalConfig.fire({
      icon: 'error',
      title,
      text: message,
    });
  },

  confirm: async (message: string, title = 'Êtes-vous sûr ?') => {
    const result = await swalConfig.fire({
      icon: 'warning',
      title,
      text: message,
      showCancelButton: true,
      confirmButtonText: 'Oui',
      cancelButtonText: 'Annuler',
    });
    return result.isConfirmed;
  },

  loading: (message = 'Chargement...') => {
    return Swal.fire({
      title: message,
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });
  },
};