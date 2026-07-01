import Swal from 'sweetalert2';

export const confirmDelete = (entityName: string): Promise<boolean> => {
  return Swal.fire({
    title: `¿Eliminar ${entityName}?`,
    text: `Esta acción es permanente y no se puede deshacer.`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#dc2626',
    cancelButtonColor: '#6b7280',
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar',
    reverseButtons: true,
  }).then((result) => result.isConfirmed);
};

export const fireSuccess = (message: string): void => {
  Swal.fire({
    title: '¡Completado!',
    text: message,
    icon: 'success',
    timer: 3000,
    showConfirmButton: false,
    toast: true,
    position: 'top-end',
  });
};

export const fireError = (message: string): void => {
  Swal.fire({
    title: 'Error',
    text: message,
    icon: 'error',
    confirmButtonColor: '#dc2626',
    confirmButtonText: 'Cerrar',
  });
};

export const fireWarning = (message: string): void => {
  Swal.fire({
    title: 'Atención',
    text: message,
    icon: 'warning',
    confirmButtonColor: '#f59e0b',
    confirmButtonText: 'Entendido',
  });
};
