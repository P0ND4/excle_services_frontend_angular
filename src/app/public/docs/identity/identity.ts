import { Component, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { EndpointCardComponent, type Endpoint, type HttpMethod } from '../../../shared/docs/endpoint-card/endpoint-card';

const IAM = '/api/v1/iam';

@Component({
  selector: 'app-identity',
  standalone: true,
  imports: [EndpointCardComponent],
  templateUrl: './identity.html',
})
export class Identity {
  protected readonly gatewayUrl = `${environment.apiUrl}/api/v1/microservice/services`;

  protected authOpen = signal(true);
  protected collaboratorsOpen = signal(true);
  protected accessOpen = signal(true);

  protected readonly authEndpoints: Endpoint[] = [
    {
      method: 'POST',
      path: `${IAM}/auth/login/local`,
      desc: 'Autentica un colaborador con email y contraseña.',
      auth: 'Clave API',
      requestBody: { email: 'colaborador@excleservices.com', password: 'Contraseña123!' },
      responseBody: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'rt_ae1234567890bcdef',
      },
    },
    {
      method: 'POST',
      path: `${IAM}/auth/login/google/token`,
      desc: 'Autentica usando Google OAuth enviando el idToken del SDK de Google.',
      auth: 'Clave API',
      requestBody: { idToken: 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjEifQ...' },
      responseBody: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'rt_ae1234567890bcdef',
      },
    },
    {
      method: 'POST',
      path: `${IAM}/auth/login/microsoft/token`,
      desc: 'Autentica usando Microsoft OAuth enviando el accessToken del SDK de Microsoft.',
      auth: 'Clave API',
      requestBody: { accessToken: 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjEifQ...' },
      responseBody: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'rt_ae1234567890bcdef',
      },
    },
    {
      method: 'POST',
      path: `${IAM}/auth/login/slack/token`,
      desc: 'Autentica usando Slack OAuth enviando el accessToken del SDK de Slack.',
      auth: 'Clave API',
      requestBody: { accessToken: 'xoxp-1234567890-...' },
      responseBody: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'rt_ae1234567890bcdef',
      },
    },
    {
      method: 'POST',
      path: `${IAM}/auth/login/github/token`,
      desc: 'Autentica usando GitHub OAuth enviando el accessToken del SDK de GitHub.',
      auth: 'Clave API',
      requestBody: { accessToken: 'gho_16C7e42F292c6912E7710c838347Ae178B4a' },
      responseBody: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'rt_ae1234567890bcdef',
      },
    },
    {
      method: 'POST',
      path: `${IAM}/auth/login/apple/token`,
      desc: 'Autentica usando Apple Sign In enviando el idToken. El campo nonce es opcional.',
      auth: 'Clave API',
      requestBody: {
        idToken: 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjEifQ...',
        nonce: 'random_nonce_value',
      },
      responseBody: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'rt_ae1234567890bcdef',
      },
    },
    {
      method: 'POST',
      path: `${IAM}/auth/apple/revoke`,
      desc: 'Revoca un token de Apple Sign In.',
      auth: 'Clave API',
      requestBody: { token: 'apple_refresh_or_access_token' },
      responseBody: { revoked: true },
    },
    {
      method: 'POST',
      path: `${IAM}/auth/refresh`,
      desc: 'Renueva el accessToken usando un refreshToken válido.',
      auth: 'Clave API',
      requestBody: { refreshToken: 'rt_ae1234567890bcdef1234567890abcdef' },
      responseBody: {
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'rt_new1234567890bcdef',
      },
    },
    {
      method: 'POST',
      path: `${IAM}/auth/logout`,
      desc: 'Cierra la sesión invalidando el refreshToken. Enviar también el accessToken en el header Authorization.',
      auth: 'Clave API',
      requestBody: { refreshToken: 'rt_ae1234567890bcdef1234567890abcdef' },
      responseBody: { logged_out: true },
    },
  ];

  protected readonly collaboratorsEndpoints: Endpoint[] = [
    {
      method: 'GET',
      path: `${IAM}/collaborators`,
      desc: 'Lista todos los colaboradores del tenant.',
      auth: 'Clave API',
      responseBody: {
        data: [
          {
            id: '357f174b-1c1c-484f-bf59-4ac3f2e3d085',
            email: 'juan@excleservices.com',
            firstName: 'Juan',
            lastName: 'Pérez',
            status: 'active',
            roles: ['admin'],
          },
        ],
      },
    },
    {
      method: 'GET',
      path: `${IAM}/collaborators/me`,
      desc: 'Obtiene el perfil del colaborador autenticado. Requiere el header x-collaborator-id con el UUID del colaborador.',
      auth: 'Clave API',
      responseBody: {
        id: '357f174b-1c1c-484f-bf59-4ac3f2e3d085',
        email: 'juan@excleservices.com',
        firstName: 'Juan',
        lastName: 'Pérez',
        status: 'active',
        roles: ['admin', 'editor'],
      },
    },
    {
      method: 'GET',
      path: `${IAM}/collaborators/357f174b-1c1c-484f-bf59-4ac3f2e3d085`,
      desc: 'Obtiene los datos de un colaborador por su UUID.',
      auth: 'Clave API',
      responseBody: {
        id: '357f174b-1c1c-484f-bf59-4ac3f2e3d085',
        email: 'juan@excleservices.com',
        firstName: 'Juan',
        lastName: 'Pérez',
        status: 'active',
        roles: ['editor'],
      },
    },
    {
      method: 'POST',
      path: `${IAM}/collaborators`,
      desc: 'Crea un nuevo colaborador. Los campos roleKeys son claves de rol existentes.',
      auth: 'Clave API',
      requestBody: {
        email: 'nuevo@excleservices.com',
        firstName: 'Ana',
        lastName: 'García',
        password: 'Contraseña123!',
        status: 'active',
        roleKeys: ['editor'],
      },
      responseBody: {
        id: '7a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d',
        email: 'nuevo@excleservices.com',
        firstName: 'Ana',
        lastName: 'García',
        status: 'active',
        roles: ['editor'],
      },
    },
    {
      method: 'POST',
      path: `${IAM}/collaborators/bulk`,
      desc: 'Crea múltiples colaboradores en una sola solicitud.',
      auth: 'Clave API',
      requestBody: {
        collaborators: [
          { email: 'usuario1@excleservices.com', firstName: 'Carlos', lastName: 'López', password: 'Contraseña123!', roleKeys: ['editor'] },
          { email: 'usuario2@excleservices.com', firstName: 'María', lastName: 'Torres', password: 'Contraseña123!', roleKeys: ['viewer'] },
        ],
      },
      responseBody: {
        created: 2,
        collaborators: [
          { id: 'uuid-1', email: 'usuario1@excleservices.com' },
          { id: 'uuid-2', email: 'usuario2@excleservices.com' },
        ],
      },
    },
    {
      method: 'PUT',
      path: `${IAM}/collaborators/357f174b-1c1c-484f-bf59-4ac3f2e3d085`,
      desc: 'Actualiza los datos de un colaborador. Todos los campos son opcionales.',
      auth: 'Clave API',
      requestBody: {
        firstName: 'Juan',
        lastName: 'Pérez Actualizado',
        email: 'juan.nuevo@excleservices.com',
        avatarUrl: 'https://cdn.excleservices.com/avatars/juan.png',
      },
      responseBody: {
        id: '357f174b-1c1c-484f-bf59-4ac3f2e3d085',
        email: 'juan.nuevo@excleservices.com',
        firstName: 'Juan',
        lastName: 'Pérez Actualizado',
      },
    },
    {
      method: 'PUT',
      path: `${IAM}/collaborators/357f174b-1c1c-484f-bf59-4ac3f2e3d085/roles`,
      desc: 'Reemplaza completamente los roles de un colaborador.',
      auth: 'Clave API',
      requestBody: { roleKeys: ['admin', 'editor'] },
      responseBody: {
        id: '357f174b-1c1c-484f-bf59-4ac3f2e3d085',
        roles: ['admin', 'editor'],
      },
    },
    {
      method: 'PATCH',
      path: `${IAM}/collaborators/357f174b-1c1c-484f-bf59-4ac3f2e3d085/status`,
      desc: 'Cambia el estado de un colaborador. Valores: active, pending, suspended.',
      auth: 'Clave API',
      requestBody: { status: 'suspended' },
      responseBody: { id: '357f174b-1c1c-484f-bf59-4ac3f2e3d085', status: 'suspended' },
    },
    {
      method: 'DELETE',
      path: `${IAM}/collaborators/357f174b-1c1c-484f-bf59-4ac3f2e3d085`,
      desc: 'Eliminación lógica (soft delete) — el colaborador queda inactivo pero recuperable.',
      auth: 'Clave API',
      responseBody: { deleted: true },
    },
    {
      method: 'DELETE',
      path: `${IAM}/collaborators/357f174b-1c1c-484f-bf59-4ac3f2e3d085/permanent`,
      desc: 'Eliminación permanente (hard delete) — no se puede recuperar.',
      auth: 'Clave API',
      responseBody: { deleted: true },
    },
  ];

  protected readonly accessEndpoints: Endpoint[] = [
    {
      method: 'GET',
      path: `${IAM}/access/permissions/tree`,
      desc: 'Obtiene el árbol jerárquico de permisos disponibles.',
      auth: 'Clave API',
      responseBody: {
        tree: [
          {
            key: 'collaborators',
            description: 'Gestión de colaboradores',
            children: [
              { key: 'collaborators.read', description: 'Ver colaboradores' },
              { key: 'collaborators.write', description: 'Crear/editar colaboradores' },
            ],
          },
        ],
      },
    },
    {
      method: 'GET',
      path: `${IAM}/access/permissions`,
      desc: 'Obtiene la lista plana de todos los permisos disponibles.',
      auth: 'Clave API',
      responseBody: {
        permissions: [
          { key: 'collaborators.read', description: 'Ver colaboradores' },
          { key: 'collaborators.write', description: 'Crear/editar colaboradores' },
        ],
      },
    },
    {
      method: 'POST',
      path: `${IAM}/access/permissions/sync`,
      desc: 'Sincroniza el árbol de permisos desde configuración. Enviar el árbol completo de permisos.',
      auth: 'Clave API',
      requestBody: {
        permissions: [
          {
            key: 'collaborators',
            description: 'Gestión de colaboradores',
            children: [{ key: 'collaborators.read', description: 'Ver colaboradores' }],
          },
        ],
      },
      responseBody: { synced: true, total: 12 },
    },
    {
      method: 'GET',
      path: `${IAM}/access/roles`,
      desc: 'Lista todos los roles con sus permisos asignados.',
      auth: 'Clave API',
      responseBody: {
        data: [
          {
            id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
            key: 'admin',
            name: 'Admin',
            description: 'Acceso completo',
            isDefault: false,
            permissionKeys: ['collaborators.read', 'collaborators.write'],
          },
        ],
      },
    },
    {
      method: 'POST',
      path: `${IAM}/access/roles`,
      desc: 'Crea un nuevo rol con permisos opcionales.',
      auth: 'Clave API',
      requestBody: {
        key: 'editor',
        name: 'Editor',
        description: 'Puede ver y editar contenido',
        isDefault: false,
        permissionKeys: ['collaborators.read'],
      },
      responseBody: {
        id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
        key: 'editor',
        name: 'Editor',
        permissionKeys: ['collaborators.read'],
      },
    },
    {
      method: 'PATCH',
      path: `${IAM}/access/roles/a1b2c3d4-e5f6-7890-abcd-ef1234567890`,
      desc: 'Actualiza los datos de un rol (sin modificar sus permisos). Todos los campos son opcionales.',
      auth: 'Clave API',
      requestBody: { name: 'Editor Senior', description: 'Editor con permisos adicionales' },
      responseBody: { id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', name: 'Editor Senior' },
    },
    {
      method: 'PUT',
      path: `${IAM}/access/roles/a1b2c3d4-e5f6-7890-abcd-ef1234567890/permissions`,
      desc: 'Reemplaza completamente los permisos de un rol.',
      auth: 'Clave API',
      requestBody: { permissionKeys: ['collaborators.read', 'collaborators.write'] },
      responseBody: {
        id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        permissionKeys: ['collaborators.read', 'collaborators.write'],
      },
    },
    {
      method: 'DELETE',
      path: `${IAM}/access/roles/a1b2c3d4-e5f6-7890-abcd-ef1234567890`,
      desc: 'Elimina un rol (solo si ningún colaborador lo tiene asignado).',
      auth: 'Clave API',
      responseBody: { deleted: true },
    },
  ];

  protected readonly errors = [
    { code: '400', meaning: 'Payload inválido o campos requeridos faltantes', action: 'Verifica el cuerpo contra el esquema de campos' },
    { code: '401', meaning: 'Token inválido, expirado o no proporcionado', action: 'Refresca el accessToken o inicia sesión nuevamente' },
    { code: '403', meaning: 'Permisos insuficientes para el recurso', action: 'Verifica que el rol tenga los permisos requeridos' },
    { code: '404', meaning: 'Colaborador, rol o recurso no encontrado', action: 'Verifica que el UUID sea correcto y que exista' },
    { code: '409', meaning: 'Conflicto — email duplicado o rol ya existe', action: 'Usa un email o key diferente' },
    { code: '429', meaning: 'Límite de tasa excedido', action: 'Espera antes de reintentar o contacta soporte' },
    { code: '500', meaning: 'Error interno del servidor', action: 'Reintenta. Si persiste, contacta soporte' },
  ];

  protected readonly rateLimits = [
    { service: 'Autenticación', limit: '60', unit: 'req/min' },
    { service: 'Colaboradores', limit: '120', unit: 'req/min' },
    { service: 'Roles y Permisos', limit: '60', unit: 'req/min' },
  ];
}
