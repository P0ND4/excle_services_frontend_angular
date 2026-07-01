import { Component, computed, input, signal } from '@angular/core';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface Endpoint {
  method: HttpMethod;
  path: string;
  desc: string;
  auth: string;
  requestBody?: Record<string, unknown>;
  responseBody?: Record<string, unknown>;
  examples?: { curl: string; javascript: string; python: string };
}

type TabId = 'curl' | 'javascript' | 'python';

@Component({
  selector: 'app-endpoint-card',
  standalone: true,
  imports: [],
  templateUrl: './endpoint-card.html',
})
export class EndpointCardComponent {
  readonly endpoint = input.required<Endpoint>();
  readonly baseUrl = input<string>('http://localhost:5287/api/v1/microservice/services');
  readonly service = input<string>('service');

  protected isOpen = signal(false);
  protected activeTab = signal<TabId>('curl');
  protected copied = signal(false);

  protected readonly tabs: { id: TabId; label: string }[] = [
    { id: 'curl', label: 'cURL' },
    { id: 'javascript', label: 'JavaScript' },
    { id: 'python', label: 'Python' },
  ];

  protected readonly statusCodes = [
    { code: '200', desc: 'OK' },
    { code: '201', desc: 'Created' },
    { code: '400', desc: 'Bad Request' },
    { code: '401', desc: 'Unauthorized' },
    { code: '403', desc: 'Forbidden' },
    { code: '404', desc: 'Not Found' },
    { code: '409', desc: 'Conflict' },
    { code: '429', desc: 'Rate Limited' },
  ];

  protected readonly examples = computed(() => {
    const ep = this.endpoint();
    if (ep.examples) return ep.examples;

    const base = this.baseUrl();
    const svc = this.service();
    const requiresApiKey = ['API Key', 'Clave API', 'API Key + OAuth', 'Clave API + OAuth'].includes(ep.auth);

    const gatewayPayload: Record<string, unknown> = { service: svc, path: ep.path, method: ep.method };
    if (ep.requestBody) gatewayPayload['data'] = ep.requestBody;

    const payloadJson = JSON.stringify(gatewayPayload, null, 2);
    const authCurl = requiresApiKey ? `  -H "Authorization: Bearer YOUR_API_KEY" \\\n` : '';
    const authJs = requiresApiKey ? `\n    "Authorization": "Bearer YOUR_API_KEY",` : '';
    const authPy = requiresApiKey ? `\n    "Authorization": "Bearer YOUR_API_KEY",` : '';

    return {
      curl: `curl -X POST "${base}" \\\n  -H "Content-Type: application/json" \\\n${authCurl}  -d '${payloadJson}'`,
      javascript: `const payload = ${payloadJson};\n\nconst response = await fetch("${base}", {\n  method: "POST",\n  headers: {\n    "Content-Type": "application/json",${authJs}\n  },\n  body: JSON.stringify(payload),\n});\nconst data = await response.json();`,
      python: `import requests\n\nurl = "${base}"\nheaders = {\n    "Content-Type": "application/json",${authPy}\n}\npayload = ${payloadJson}\n\nresponse = requests.post(url, json=payload, headers=headers)\ndata = response.json()`,
    };
  });

  protected methodColor(method: HttpMethod): string {
    const map: Record<HttpMethod, string> = {
      GET: 'bg-emerald-100 text-emerald-700',
      POST: 'bg-blue-100 text-blue-700',
      PUT: 'bg-amber-100 text-amber-700',
      PATCH: 'bg-purple-100 text-purple-700',
      DELETE: 'bg-red-100 text-red-700',
    };
    return map[method];
  }

  protected authColor(auth: string): string {
    if (auth === 'Clave API' || auth === 'API Key') return 'bg-gray-100 text-gray-600';
    if (auth.includes('OAuth')) return 'bg-orange-100 text-orange-700';
    if (auth === 'Sin autenticación' || auth === 'No Auth') return 'bg-green-100 text-green-700';
    return 'bg-gray-100 text-gray-600';
  }

  protected currentCode(): string {
    return this.examples()[this.activeTab()];
  }

  protected copyCode(): void {
    navigator.clipboard.writeText(this.currentCode());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }

  protected stringify(obj: unknown): string {
    return JSON.stringify(obj, null, 2);
  }
}
