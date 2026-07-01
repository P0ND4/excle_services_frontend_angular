import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-docs-index',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './docs-index.html',
})
export class DocsIndex {
  protected activeTabExample1 = signal(0);
  protected activeTabExample2 = signal(0);
  protected readonly tabs = ['cURL', 'JavaScript', 'Python'];

  protected readonly services = [
    {
      name: 'Servicio de Identidad',
      description: 'Autenticación con OAuth (Google, Microsoft, GitHub, Apple), gestión de colaboradores, roles y permisos granulares.',
      endpointCount: 27,
      href: '/docs/identity',
      icon: 'identity',
    },
    {
      name: 'Servicio de Mensajería',
      description: 'Envío de emails, SMS, WhatsApp y llamadas de voz con plantillas. Operaciones en lote soportadas.',
      endpointCount: 14,
      href: '/docs/mailer',
      icon: 'mailer',
    },
  ];

  protected readonly gatewayUrl = 'https://gateway.excleservices.com/v1';

  protected readonly curlExample1 = `curl -X POST "https://gateway.excleservices.com/v1" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "service": "identity",
    "path": "/user/auth/login",
    "method": "POST",
    "data": {
      "email": "usuario@ejemplo.com",
      "password": "password123"
    }
  }'`;

  protected readonly jsExample1 = `const response = await fetch(
  "https://gateway.excleservices.com/v1",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer YOUR_API_KEY"
    },
    body: JSON.stringify({
      service: "identity",
      path: "/user/auth/login",
      method: "POST",
      data: {
        email: "usuario@ejemplo.com",
        password: "password123"
      }
    })
  }
);

const result = await response.json();
console.log(result);`;

  protected readonly pythonExample1 = `import requests

url = "https://gateway.excleservices.com/v1"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
}

payload = {
    "service": "identity",
    "path": "/user/auth/login",
    "method": "POST",
    "data": {
        "email": "usuario@ejemplo.com",
        "password": "password123"
    }
}

response = requests.post(url, json=payload, headers=headers)
result = response.json()
print(result)`;

  protected readonly curlExample2 = `curl -X POST "https://gateway.excleservices.com/v1" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "service": "mailer",
    "path": "/email/send",
    "method": "POST",
    "data": {
      "to": "cliente@ejemplo.com",
      "templateId": "welcome",
      "data": {
        "name": "Juan"
      }
    }
  }'`;

  protected readonly jsExample2 = `const response = await fetch(
  "https://gateway.excleservices.com/v1",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer YOUR_API_KEY"
    },
    body: JSON.stringify({
      service: "mailer",
      path: "/email/send",
      method: "POST",
      data: {
        to: "cliente@ejemplo.com",
        templateId: "welcome",
        data: {
          name: "Juan"
        }
      }
    })
  }
);

const result = await response.json();
console.log(result);`;

  protected readonly pythonExample2 = `import requests

url = "https://gateway.excleservices.com/v1"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
}

payload = {
    "service": "mailer",
    "path": "/email/send",
    "method": "POST",
    "data": {
        "to": "cliente@ejemplo.com",
        "templateId": "welcome",
        "data": {
            "name": "Juan"
        }
    }
}

response = requests.post(url, json=payload, headers=headers)
result = response.json()
print(result)`;

  protected readonly quickstartSteps = [
    {
      step: '1',
      title: 'Crea tu cuenta y suscríbete a un servicio',
      desc: 'Crea tu cuenta, luego suscríbete desde el dashboard al servicio que necesitás (identity o mailer).',
    },
    {
      step: '2',
      title: 'Obtén tu API Key',
      desc: 'Genera tu API Key desde el panel asociada al servicio al que te suscribiste.',
    },
    {
      step: '3',
      title: 'Asegurate de tener saldo',
      desc: 'El gateway deduce créditos por cada request. Recargá tu saldo desde el dashboard.',
    },
    {
      step: '4',
      title: 'Hacé requests al gateway',
      desc: 'Usá el endpoint central con tu API Key para consumir cualquier microservicio.',
    },
  ];
}
