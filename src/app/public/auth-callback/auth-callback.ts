import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-auth-callback',
  standalone: true,
  template: '<div class="flex items-center justify-center h-screen"><p class="text-gray-500">Procesando...</p></div>',
})
export class AuthCallback implements OnInit {
  private readonly route = inject(ActivatedRoute);

  ngOnInit(): void {
    const params = this.route.snapshot.queryParams;
    const code = params['code'];
    const state = params['state'];
    const error = params['error'];

    if (window.opener) {
      window.opener.postMessage({ accessToken: code, state, error }, window.location.origin);
    }

    window.close();
  }
}
