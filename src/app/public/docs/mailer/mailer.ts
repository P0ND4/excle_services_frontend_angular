import { Component, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { EndpointCardComponent, type Endpoint } from '../../../shared/docs/endpoint-card/endpoint-card';

const MAILER = '/api/v1/mailer';

@Component({
  selector: 'app-mailer',
  standalone: true,
  imports: [EndpointCardComponent],
  templateUrl: './mailer.html',
})
export class Mailer {
  protected readonly gatewayUrl = `${environment.apiUrl}/api/v1/microservice/services`;

  protected emailOpen = signal(true);
  protected codeOpen = signal(true);
  protected phoneOpen = signal(true);

  protected readonly emailEndpoints: Endpoint[] = [
    {
      method: 'POST',
      path: `${MAILER}/email/send`,
      desc: 'Envía un correo electrónico a un destinatario. El campo body acepta HTML o texto plano.',
      auth: 'Clave API',
      requestBody: {
        to: 'cliente@ejemplo.com',
        subject: 'Bienvenido a nuestra plataforma',
        body: '<h1>Hola Juan</h1><p>Gracias por registrarte.</p>',
        options: {
          from: 'noreply@excleservices.com',
          replyTo: 'support@excleservices.com',
          cc: ['copia@excleservices.com'],
        },
      },
      responseBody: {
        sent: true,
        channel: 'email',
        type: 'single',
        recipient: 'cliente@ejemplo.com',
      },
    },
    {
      method: 'POST',
      path: `${MAILER}/email/send/bulk`,
      desc: 'Envía el mismo email a múltiples destinatarios en una sola solicitud.',
      auth: 'Clave API',
      requestBody: {
        recipients: ['usuario1@ejemplo.com', 'usuario2@ejemplo.com'],
        subject: 'Actualización importante',
        body: '<p>Tenemos novedades para vos.</p>',
        options: { from: 'noreply@excleservices.com', sendAsBcc: true },
      },
      responseBody: {
        sent: true,
        channel: 'email',
        type: 'bulk',
        recipientsCount: 2,
      },
    },
  ];

  protected readonly codeEndpoints: Endpoint[] = [
    {
      method: 'POST',
      path: `${MAILER}/code/generate`,
      desc: 'Genera un código de verificación numérico y lo asocia a un contexto hash. El hash sigue el formato userId:purpose:channel (ej: uuid:email-verification:email).',
      auth: 'Clave API',
      requestBody: {
        hash: '357f174b-1c1c-484f-bf59-4ac3f2e3d085:email-verification:email',
        length: 6,
        ttlSeconds: 300,
      },
      responseBody: {
        hash: '357f174b-1c1c-484f-bf59-4ac3f2e3d085:email-verification:email',
        code: '847291',
        length: 6,
        ttlSeconds: 300,
      },
    },
    {
      method: 'POST',
      path: `${MAILER}/code/validate`,
      desc: 'Valida un código contra su hash de contexto. Devuelve valid: true si el código es correcto y no expiró.',
      auth: 'Clave API',
      requestBody: {
        code: '847291',
        hash: '357f174b-1c1c-484f-bf59-4ac3f2e3d085:email-verification:email',
      },
      responseBody: { valid: true },
    },
  ];

  protected readonly phoneEndpoints: Endpoint[] = [
    {
      method: 'POST',
      path: `${MAILER}/phone/sms/send`,
      desc: 'Envía un SMS a un número de teléfono. El número debe estar en formato E.164 (ej: +573001234567).',
      auth: 'Clave API',
      requestBody: {
        to: '+573001234567',
        message: 'Tu código de verificación es 847291. Expira en 5 minutos.',
        options: { from: '+15551234567' },
      },
      responseBody: {
        sent: true,
        channel: 'phone',
        type: 'sms-single',
        recipient: '+573001234567',
      },
    },
    {
      method: 'POST',
      path: `${MAILER}/phone/sms/send/bulk`,
      desc: 'Envía el mismo SMS a múltiples números. Todos los números deben estar en formato E.164.',
      auth: 'Clave API',
      requestBody: {
        recipients: ['+573001234567', '+573009876543'],
        message: 'Recordatorio: tu reunión es hoy a las 3pm.',
        options: { from: '+15551234567' },
      },
      responseBody: {
        sent: true,
        channel: 'phone',
        type: 'sms-bulk',
        recipientsCount: 2,
      },
    },
    {
      method: 'POST',
      path: `${MAILER}/phone/whatsapp/send`,
      desc: 'Envía un mensaje de WhatsApp a un número. Requiere número en formato E.164.',
      auth: 'Clave API',
      requestBody: {
        to: '+573001234567',
        message: 'Hola! Tu pedido #1234 fue confirmado.',
        options: { from: 'whatsapp:+15551234567' },
      },
      responseBody: {
        sent: true,
        channel: 'phone',
        type: 'whatsapp-single',
        recipient: '+573001234567',
      },
    },
    {
      method: 'POST',
      path: `${MAILER}/phone/whatsapp/send/bulk`,
      desc: 'Envía el mismo mensaje de WhatsApp a múltiples números.',
      auth: 'Clave API',
      requestBody: {
        recipients: ['+573001234567', '+573009876543'],
        message: 'Tenemos una promoción especial para vos.',
        options: { from: 'whatsapp:+15551234567' },
      },
      responseBody: {
        sent: true,
        channel: 'phone',
        type: 'whatsapp-bulk',
        recipientsCount: 2,
      },
    },
    {
      method: 'POST',
      path: `${MAILER}/phone/voice-call/send`,
      desc: 'Realiza una llamada de voz automatizada con mensaje TTS. El número debe estar en formato E.164.',
      auth: 'Clave API',
      requestBody: {
        to: '+573001234567',
        message: 'Tu código de verificación es ocho cuatro siete dos nueve uno.',
        options: { from: '+15551234567' },
      },
      responseBody: {
        sent: true,
        channel: 'phone',
        type: 'voice-call-single',
        recipient: '+573001234567',
      },
    },
    {
      method: 'POST',
      path: `${MAILER}/phone/voice-call/send/bulk`,
      desc: 'Realiza llamadas de voz automatizadas a múltiples números.',
      auth: 'Clave API',
      requestBody: {
        recipients: ['+573001234567', '+573009876543'],
        message: 'Tienes una cita programada para mañana.',
        options: { from: '+15551234567' },
      },
      responseBody: {
        sent: true,
        channel: 'phone',
        type: 'voice-call-bulk',
        recipientsCount: 2,
      },
    },
  ];

  protected readonly errors = [
    { code: '400', meaning: 'Payload inválido — campos faltantes o malformados', action: 'Verifica el formato del número (E.164) y los campos requeridos' },
    { code: '401', meaning: 'Clave API inválida o vencida', action: 'Verifica que tu clave API sea correcta y esté activa' },
    { code: '402', meaning: 'Saldo insuficiente', action: 'Recarga créditos desde el panel de administración' },
    { code: '403', meaning: 'Sin acceso al servicio de mensajería', action: 'Verifica que tu token tenga el scope mailer' },
    { code: '422', meaning: 'Código de verificación inválido o expirado', action: 'Genera un nuevo código e intenta de nuevo' },
    { code: '429', meaning: 'Límite de tasa excedido', action: 'Espera antes de reintentar o solicita aumento de límite' },
    { code: '500', meaning: 'Error interno del servidor', action: 'Reintenta. Contacta soporte si persiste' },
  ];

  protected readonly rateLimits = [
    { service: 'Email', limit: '60', unit: 'req/min' },
    { service: 'SMS', limit: '90', unit: 'req/min' },
    { service: 'WhatsApp', limit: '45', unit: 'req/min' },
    { service: 'Llamadas de Voz', limit: '30', unit: 'req/min' },
  ];
}
