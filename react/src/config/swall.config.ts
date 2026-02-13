import Swal from 'sweetalert2';

export const swalConfig = Swal.mixin({
  customClass: {
    confirmButton: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg mx-2',
    cancelButton: 'bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-lg mx-2',
  },
  buttonsStyling: false,
});

export default swalConfig;