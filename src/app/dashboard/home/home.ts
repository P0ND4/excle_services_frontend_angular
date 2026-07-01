import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AuthStateService } from '../../../lib/services/auth-state.service';
import { UserServiceService } from '../../../lib/services/user-service.service';
import { HistoryService } from '../../../lib/services/history.service';
import type { UserServiceResponse } from '../../../lib/types/user-service.types';
import type { HistoryItemDto } from '../../../lib/types/history';

const STATUS_ACTIVE = 1;

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    @if (authState.isLoading()) {
      <div class="flex items-center justify-center min-h-[60vh]">
        <div class="text-center">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p class="mt-4 text-gray-600">Cargando datos del dashboard...</p>
        </div>
      </div>
    } @else if (authState.user(); as user) {
      <div class="space-y-8">
        <!-- Header -->
        <div>
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 class="text-3xl font-bold text-slate-900">Hola, {{ userName() }}!</h1>
              <p class="text-slate-600 mt-2">Bienvenido a tu panel de control de ExCleServices</p>
              @if (user.companyName) {
                <p class="text-sm text-slate-500 mt-1">Empresa: {{ user.companyName }}</p>
              }
            </div>
            <div class="flex items-center space-x-4">
              <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                {{ user.userType === 'empresa' ? 'Cuenta Empresa' : 'Cuenta Personal' }}
              </span>
            </div>
          </div>
        </div>

        <!-- Stat cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Balance card -->
          <div class="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-slate-500">Créditos disponibles</p>
                @if (user.isExonerated) {
                  <span class="inline-flex items-center mt-1 px-3 py-1 rounded-full text-sm font-bold bg-amber-50 text-amber-700 border border-amber-200">
                    Exonerado
                  </span>
                } @else {
                  <p class="text-2xl font-bold text-slate-900 mt-1">\${{ user.balance }}</p>
                }
              </div>
              <div class="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center ring-1 ring-emerald-100">
                <svg class="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
            </div>
            @if (!user.isExonerated) {
              <div class="mt-4">
                @if (user.emailVerified) {
                  <a routerLink="/dashboard/top-ups"
                     class="w-full flex items-center justify-center px-4 py-2 border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                    Comprar más créditos
                  </a>
                } @else {
                  <button (click)="router.navigate(['/verify-email'])"
                    class="w-full flex items-center justify-center space-x-2 px-4 py-2 border border-amber-200/70 rounded-xl text-sm font-semibold text-amber-800 bg-amber-50/80 hover:bg-amber-100 transition-colors">
                    <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/>
                    </svg>
                    <span>Verificar email para comprar</span>
                  </button>
                }
              </div>
            }
          </div>

          <!-- Active services card -->
          <div class="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-slate-500">Servicios activos</p>
                <p class="text-2xl font-bold text-slate-900 mt-1">{{ activeServices().length }}</p>
              </div>
              <div class="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center ring-1 ring-sky-100">
                <svg class="w-6 h-6 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
                </svg>
              </div>
            </div>
            <div class="mt-4">
              @if (user.emailVerified) {
                <a routerLink="/dashboard/services"
                   class="w-full flex items-center justify-center px-4 py-2 border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                  Ver todos los servicios
                </a>
              } @else {
                <button (click)="router.navigate(['/verify-email'])"
                  class="w-full flex items-center justify-center space-x-2 px-4 py-2 border border-amber-200/70 rounded-xl text-sm font-semibold text-amber-800 bg-amber-50/80 hover:bg-amber-100 transition-colors">
                  <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/>
                  </svg>
                  <span>Verificar email para acceder</span>
                </button>
              }
            </div>
          </div>

          <!-- Support card -->
          <div class="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-slate-500">Soporte activo</p>
                <p class="text-2xl font-bold text-slate-900 mt-1">24/7</p>
              </div>
              <div class="w-12 h-12 bg-violet-50 rounded-2xl flex items-center justify-center ring-1 ring-violet-100">
                <svg class="w-6 h-6 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/>
                </svg>
              </div>
            </div>
            <div class="mt-4">
              <a routerLink="/contact"
                 class="w-full flex items-center justify-center px-4 py-2 border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                Contactar soporte
              </a>
            </div>
          </div>
        </div>

        <!-- Services + History panels -->
        <div class="grid lg:grid-cols-2 gap-8">
          <!-- Services panel -->
          <div class="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm flex flex-col">
            <h2 class="text-xl font-bold text-slate-900 mb-4">Tus servicios</h2>

            @if (user.emailVerified) {
              @if (activeServices().length === 0) {
                <div class="flex flex-1 justify-center items-center flex-col text-slate-500">
                  <svg class="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                      d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                  <p class="font-semibold text-slate-700 mb-1">No tienes servicios aún</p>
                  <p class="text-sm text-slate-400">Suscríbete desde la sección de servicios para comenzar</p>
                </div>
              } @else {
                <div class="space-y-4">
                  @for (svc of activeServices(); track svc.id) {
                    <div class="flex items-center justify-between p-4 border border-slate-200/70 rounded-xl bg-white">
                      <div class="flex items-center">
                        <div class="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mr-3">
                          <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                          </svg>
                        </div>
                        <div>
                          <h3 class="font-semibold text-slate-900">{{ svc.serviceName || 'Servicio ' + svc.serviceId }}</h3>
                          <p class="text-sm text-slate-600">
                            {{ user.isExonerated ? 'Exonerado · Precio: $0' : 'Límite: ' + (svc.serviceLimit ?? 0) + ' | Estado: Activo' }}
                          </p>
                        </div>
                      </div>
                      <a routerLink="/dashboard/services" class="text-primary hover:text-primary-dark text-sm font-semibold">
                        Gestionar →
                      </a>
                    </div>
                  }
                </div>
              }
            } @else {
              <div class="text-center py-8">
                <svg class="w-12 h-12 text-amber-300 mx-auto mb-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/>
                </svg>
                <p class="font-semibold text-slate-700 mb-1">Servicios no disponibles</p>
                <p class="text-sm text-slate-500 mb-4">Verificá tu correo electrónico para acceder a tus servicios.</p>
                <button (click)="router.navigate(['/verify-email'])"
                  class="px-4 py-2 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
                  Verificar email ahora
                </button>
              </div>
            }
          </div>

          <!-- Recent history panel -->
          <div class="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm">
            <h2 class="text-xl font-bold text-slate-900 mb-4">Actividad reciente</h2>

            @if (recentHistory().length === 0) {
              <div class="text-center py-8 text-slate-500">
                <svg class="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <p class="font-semibold text-slate-700 mb-1">No hay actividad reciente</p>
                <p class="text-sm text-slate-400">Tu actividad aparecerá aquí cuando uses los servicios.</p>
                <div class="mt-4">
                  @if (user.emailVerified) {
                    <a routerLink="/dashboard/history"
                       class="inline-flex px-4 py-2 border border-slate-300 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                      Ver historial completo
                    </a>
                  } @else {
                    <button (click)="router.navigate(['/verify-email'])"
                      class="inline-flex items-center space-x-2 px-4 py-2 border border-amber-200/70 rounded-xl text-sm font-semibold text-amber-800 bg-amber-50/80 hover:bg-amber-100 transition-colors">
                      <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/>
                      </svg>
                      <span>Verificar email para ver historial</span>
                    </button>
                  }
                </div>
              </div>
            } @else {
              <div class="space-y-3">
                @for (item of recentHistory(); track item.id) {
                  <div class="flex items-center justify-between p-3 border border-slate-200/60 rounded-xl bg-white">
                    <div>
                      <p class="text-sm font-semibold text-slate-900">{{ item.action }}</p>
                      <p class="text-xs text-slate-500">{{ item.createdAt | date:'shortDate' }} — {{ item.historyTypeName }}</p>
                    </div>
                  </div>
                }
                <div class="text-center pt-2">
                  <a routerLink="/dashboard/history" class="text-primary hover:text-primary-dark text-sm font-semibold">
                    Ver historial completo →
                  </a>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Quick actions -->
        <div class="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm">
          <h2 class="text-xl font-bold text-slate-900 mb-6">Acciones rápidas</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            @if (user.emailVerified) {
              <a routerLink="/dashboard/api-keys"
                 class="flex flex-col items-center justify-center p-4 border border-slate-200/70 rounded-xl hover:bg-slate-50 transition-colors">
                <div class="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center mb-2">
                  <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
                  </svg>
                </div>
                <span class="text-sm font-semibold text-slate-900">Generar API Key</span>
              </a>
            } @else {
              <button (click)="router.navigate(['/verify-email'])"
                class="flex flex-col items-center justify-center p-4 border border-amber-200/70 rounded-xl bg-amber-50/60 hover:bg-amber-50 transition-colors opacity-70">
                <div class="w-10 h-10 bg-slate-100 rounded-2xl flex items-center justify-center mb-2">
                  <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/>
                  </svg>
                </div>
                <span class="text-sm font-semibold text-slate-400">Generar API Key</span>
              </button>
            }

            @if (user.emailVerified) {
              <a routerLink="/dashboard/services"
                 class="flex flex-col items-center justify-center p-4 border border-slate-200/70 rounded-xl hover:bg-slate-50 transition-colors">
                <div class="w-10 h-10 bg-accent/10 rounded-2xl flex items-center justify-center mb-2">
                  <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
                <span class="text-sm font-semibold text-slate-900">Agregar Servicio</span>
              </a>
            } @else {
              <button (click)="router.navigate(['/verify-email'])"
                class="flex flex-col items-center justify-center p-4 border border-amber-200/70 rounded-xl bg-amber-50/60 hover:bg-amber-50 transition-colors opacity-70">
                <div class="w-10 h-10 bg-slate-100 rounded-2xl flex items-center justify-center mb-2">
                  <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/>
                  </svg>
                </div>
                <span class="text-sm font-semibold text-slate-400">Agregar Servicio</span>
              </button>
            }

            @if (!user.isExonerated) {
              @if (user.emailVerified) {
                <a routerLink="/dashboard/top-ups"
                   class="flex flex-col items-center justify-center p-4 border border-slate-200/70 rounded-xl hover:bg-slate-50 transition-colors">
                  <div class="w-10 h-10 bg-emerald-50 rounded-2xl flex items-center justify-center mb-2">
                    <svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <span class="text-sm font-semibold text-slate-900">Recargar Créditos</span>
                </a>
              } @else {
                <button (click)="router.navigate(['/verify-email'])"
                  class="flex flex-col items-center justify-center p-4 border border-amber-200/70 rounded-xl bg-amber-50/60 hover:bg-amber-50 transition-colors opacity-70">
                  <div class="w-10 h-10 bg-slate-100 rounded-2xl flex items-center justify-center mb-2">
                    <svg class="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/>
                    </svg>
                  </div>
                  <span class="text-sm font-semibold text-slate-400">Recargar Créditos</span>
                </button>
              }
            }

            <a routerLink="/dashboard/profile"
               class="flex flex-col items-center justify-center p-4 border border-slate-200/70 rounded-xl hover:bg-slate-50 transition-colors">
              <div class="w-10 h-10 bg-sky-50 rounded-2xl flex items-center justify-center mb-2">
                <svg class="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
              <span class="text-sm font-semibold text-slate-900">Ver Perfil</span>
            </a>
          </div>
        </div>
      </div>
    }
  `,
})
export class DashboardHome implements OnInit {
  readonly authState = inject(AuthStateService);
  private readonly userServiceService = inject(UserServiceService);
  private readonly historyService = inject(HistoryService);
  readonly router = inject(Router);

  readonly activeServices = signal<UserServiceResponse[]>([]);
  readonly recentHistory = signal<HistoryItemDto[]>([]);

  readonly userName = () => {
    const user = this.authState.user();
    if (!user) return 'Usuario';
    return user.name && user.lastName ? `${user.name} ${user.lastName}` : user.name || 'Usuario';
  };

  async ngOnInit(): Promise<void> {
    await this.authState.refreshUser();
    const user = this.authState.user();
    if (!user) return;

    try {
      const services = await this.userServiceService.getMyServices();
      this.activeServices.set(services.filter((s) => s.statusId === STATUS_ACTIVE));
    } catch {
      // silent
    }

    try {
      const history = await this.historyService.getUserHistory({ page: 1, pageSize: 3 });
      this.recentHistory.set(history.items);
    } catch {
      // silent
    }
  }
}
