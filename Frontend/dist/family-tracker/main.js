(self["webpackChunkfamily_tracker"] = self["webpackChunkfamily_tracker"] || []).push([["main"],{

/***/ 4114:
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppRoutingModule: () => (/* binding */ AppRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./core/guards/auth.guard */ 4978);
/* harmony import */ var _core_guards_role_guard__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./core/guards/role.guard */ 400);
/* harmony import */ var _features_auth_auth_callback_auth_callback_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./features/auth/auth-callback/auth-callback.component */ 5041);






const routes = [{
  path: 'auth/callback',
  component: _features_auth_auth_callback_auth_callback_component__WEBPACK_IMPORTED_MODULE_2__.AuthCallbackComponent
}, {
  path: 'dashboard',
  loadChildren: () => Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./features/dashboard/dashboard.module */ 2125)).then(m => m.DashboardModule),
  canActivate: [_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.AuthGuard]
}, {
  path: 'devices',
  loadChildren: () => Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./features/devices/devices.module */ 5781)).then(m => m.DevicesModule),
  canActivate: [_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.AuthGuard]
}, {
  path: 'geofence',
  loadChildren: () => Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./features/geofence/geofence.module */ 8443)).then(m => m.GeofenceModule),
  canActivate: [_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.AuthGuard]
}, {
  path: 'locations',
  loadChildren: () => Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./features/locations/locations.module */ 6345)).then(m => m.LocationsModule),
  canActivate: [_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.AuthGuard]
}, {
  path: 'notifications',
  loadChildren: () => Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./features/notifications/notifications.module */ 1201)).then(m => m.NotificationsModule),
  canActivate: [_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.AuthGuard]
}, {
  path: 'users',
  loadChildren: () => Promise.resolve(/*! import() */).then(__webpack_require__.bind(__webpack_require__, /*! ./features/users/users.module */ 5401)).then(m => m.UsersModule),
  canActivate: [_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_0__.AuthGuard, _core_guards_role_guard__WEBPACK_IMPORTED_MODULE_1__.RoleGuard],
  data: {
    roles: ['ADMIN']
  }
}, {
  path: '',
  redirectTo: '/dashboard',
  pathMatch: 'full'
}, {
  path: '**',
  redirectTo: '/dashboard'
}];
let AppRoutingModule = class AppRoutingModule {};
AppRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule.forRoot(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule]
})], AppRoutingModule);


/***/ }),

/***/ 92:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _app_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app.component.html?ngResource */ 1584);
/* harmony import */ var _app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app.component.scss?ngResource */ 7282);
/* harmony import */ var _app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);




let AppComponent = class AppComponent {
  constructor() {
    this.title = 'Family Tracker';
  }
};
AppComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
  selector: 'app-root',
  template: _app_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_app_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], AppComponent);


/***/ }),

/***/ 635:
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppModule: () => (/* binding */ AppModule),
/* harmony export */   initializeAuth: () => (/* binding */ initializeAuth)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/platform-browser */ 436);
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/platform-browser/animations */ 3835);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app-routing.module */ 4114);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app.component */ 92);
/* harmony import */ var _layouts_layouts_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./layouts/layouts.module */ 7431);
/* harmony import */ var _core_core_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./core/core.module */ 8423);
/* harmony import */ var _shared_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./shared/shared.module */ 3887);
/* harmony import */ var _features_dashboard_dashboard_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./features/dashboard/dashboard.module */ 2125);
/* harmony import */ var _features_devices_devices_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./features/devices/devices.module */ 5781);
/* harmony import */ var _features_geofence_geofence_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./features/geofence/geofence.module */ 8443);
/* harmony import */ var _features_locations_locations_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./features/locations/locations.module */ 6345);
/* harmony import */ var _features_notifications_notifications_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./features/notifications/notifications.module */ 1201);
/* harmony import */ var _features_users_users_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./features/users/users.module */ 5401);
/* harmony import */ var _features_auth_auth_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./features/auth/auth.module */ 663);
/* harmony import */ var _core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./core/services/keycloak-auth.service */ 7650);

















// Services

function initializeAuth(authService) {
  return () => {
    if (!authService.isAuthenticated()) {
      authService.redirectToLogin();
    }
  };
}
let AppModule = class AppModule {};
AppModule = (0,tslib__WEBPACK_IMPORTED_MODULE_13__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_14__.NgModule)({
  declarations: [_app_component__WEBPACK_IMPORTED_MODULE_1__.AppComponent],
  imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_15__.BrowserModule, _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_16__.BrowserAnimationsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_17__.HttpClientModule, _app_routing_module__WEBPACK_IMPORTED_MODULE_0__.AppRoutingModule, _layouts_layouts_module__WEBPACK_IMPORTED_MODULE_2__.LayoutsModule, _core_core_module__WEBPACK_IMPORTED_MODULE_3__.CoreModule, _shared_shared_module__WEBPACK_IMPORTED_MODULE_4__.SharedModule, _features_dashboard_dashboard_module__WEBPACK_IMPORTED_MODULE_5__.DashboardModule, _features_devices_devices_module__WEBPACK_IMPORTED_MODULE_6__.DevicesModule, _features_geofence_geofence_module__WEBPACK_IMPORTED_MODULE_7__.GeofenceModule, _features_locations_locations_module__WEBPACK_IMPORTED_MODULE_8__.LocationsModule, _features_notifications_notifications_module__WEBPACK_IMPORTED_MODULE_9__.NotificationsModule, _features_users_users_module__WEBPACK_IMPORTED_MODULE_10__.UsersModule, _features_auth_auth_module__WEBPACK_IMPORTED_MODULE_11__.AuthModule],
  providers: [{
    provide: _angular_core__WEBPACK_IMPORTED_MODULE_14__.APP_INITIALIZER,
    useFactory: initializeAuth,
    deps: [_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_12__.KeycloakAuthService],
    multi: true
  }],
  bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_1__.AppComponent]
})], AppModule);


/***/ }),

/***/ 8423:
/*!*************************************!*\
  !*** ./src/app/core/core.module.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreModule: () => (/* binding */ CoreModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _guards__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./guards */ 927);
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./services */ 2589);
/* harmony import */ var _interceptors__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./interceptors */ 9057);




// Guards

// Services

// Interceptors

let CoreModule = class CoreModule {
  constructor(parentModule) {
    if (parentModule) {
      throw new Error('CoreModule is already loaded. Import it in the AppModule only');
    }
  }
  static {
    this.ctorParameters = () => [{
      type: CoreModule,
      decorators: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.Optional
      }, {
        type: _angular_core__WEBPACK_IMPORTED_MODULE_3__.SkipSelf
      }]
    }];
  }
};
CoreModule = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_6__.HttpClientModule],
  providers: [
  // Guards
  _guards__WEBPACK_IMPORTED_MODULE_0__.AuthGuard, _guards__WEBPACK_IMPORTED_MODULE_0__.RoleGuard, _guards__WEBPACK_IMPORTED_MODULE_0__.NoAuthGuard,
  // Services
  _services__WEBPACK_IMPORTED_MODULE_1__.KeycloakAuthService, _services__WEBPACK_IMPORTED_MODULE_1__.DeviceService, _services__WEBPACK_IMPORTED_MODULE_1__.GeofenceZoneService, _services__WEBPACK_IMPORTED_MODULE_1__.LocationService, _services__WEBPACK_IMPORTED_MODULE_1__.NotificationService, _services__WEBPACK_IMPORTED_MODULE_1__.UserService, _services__WEBPACK_IMPORTED_MODULE_1__.DashboardService, _services__WEBPACK_IMPORTED_MODULE_1__.CacheService, _services__WEBPACK_IMPORTED_MODULE_1__.LoadingService, _services__WEBPACK_IMPORTED_MODULE_1__.WebSocketService,
  // Interceptors
  ..._interceptors__WEBPACK_IMPORTED_MODULE_2__.interceptors]
})], CoreModule);


/***/ }),

/***/ 4978:
/*!*******************************************!*\
  !*** ./src/app/core/guards/auth.guard.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthGuard: () => (/* binding */ AuthGuard)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ 4334);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var _services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/keycloak-auth.service */ 7650);





let AuthGuard = class AuthGuard {
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
  }
  canActivate(route, state) {
    const currentUrl = state.url;
    // ✅ CRITIQUE: Laisser passer la route /auth/callback sans vérification
    if (currentUrl === '/auth/callback') {
      console.log('🛡️ AUTH GUARD - Route callback autorisée sans vérification');
      return true;
    }
    console.log('%c🛡️ AUTH GUARD - Début vérification', 'color: #8b5cf6; font-weight: bold');
    console.log(`  📍 Route demandée: ${currentUrl}`);
    return this.authService.currentUser$.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_1__.take)(1), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)(user => {
      const isAuth = user && this.authService.isAuthenticated();
      const token = this.authService.getAccessToken();
      console.log(`  👤 Utilisateur: ${user?.username || 'null'}`);
      console.log(`  🔑 Token présent: ${!!token}`);
      console.log(`  ✅ Authentifié: ${isAuth}`);
      if (isAuth) {
        console.log(`  📋 Rôles de l'utilisateur: ${user?.roles?.join(', ') || 'aucun'}`);
        // Vérifier les rôles requis
        const requiredRoles = route.data['roles'];
        if (requiredRoles && requiredRoles.length > 0) {
          console.log(`  🎯 Rôles requis: ${requiredRoles.join(', ')}`);
          const hasRequiredRole = requiredRoles.some(role => user?.roles?.includes(role));
          console.log(`  ✅ A le rôle requis: ${hasRequiredRole}`);
          if (!hasRequiredRole) {
            console.log(`%c❌ AUTH GUARD - Rôle manquant, redirection vers /forbidden`, 'color: #ef4444; font-weight: bold');
            this.router.navigate(['/forbidden']);
            return false;
          }
        }
        console.log(`%c✅ AUTH GUARD - Accès autorisé pour ${currentUrl}`, 'color: #10b981; font-weight: bold');
        return true;
      }
      // ✅ Non authentifié: sauvegarder l'URL et rediriger vers Keycloak
      console.log(`%c❌ AUTH GUARD - Non authentifié, redirection vers Keycloak`, 'color: #ef4444; font-weight: bold');
      console.log(`  💾 URL sauvegardée pour redirection: ${currentUrl}`);
      // Éviter de sauvegarder l'URL callback
      if (currentUrl !== '/auth/callback') {
        localStorage.setItem('redirectUrl', currentUrl);
      }
      // ✅ Utiliser redirectToLogin qui ne boucle pas
      this.authService.redirectToLogin();
      return false;
    }));
  }
  static {
    this.ctorParameters = () => [{
      type: _services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_0__.KeycloakAuthService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_3__.Router
    }];
  }
};
AuthGuard = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Injectable)({
  providedIn: 'root'
})], AuthGuard);


/***/ }),

/***/ 927:
/*!**************************************!*\
  !*** ./src/app/core/guards/index.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthGuard: () => (/* reexport safe */ _auth_guard__WEBPACK_IMPORTED_MODULE_0__.AuthGuard),
/* harmony export */   NoAuthGuard: () => (/* reexport safe */ _no_auth_guard__WEBPACK_IMPORTED_MODULE_2__.NoAuthGuard),
/* harmony export */   RoleGuard: () => (/* reexport safe */ _role_guard__WEBPACK_IMPORTED_MODULE_1__.RoleGuard)
/* harmony export */ });
/* harmony import */ var _auth_guard__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth.guard */ 4978);
/* harmony import */ var _role_guard__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./role.guard */ 400);
/* harmony import */ var _no_auth_guard__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./no-auth.guard */ 4000);




/***/ }),

/***/ 4000:
/*!**********************************************!*\
  !*** ./src/app/core/guards/no-auth.guard.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NoAuthGuard: () => (/* binding */ NoAuthGuard)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ 4334);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var _services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/keycloak-auth.service */ 7650);





let NoAuthGuard = class NoAuthGuard {
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
  }
  canActivate() {
    console.log('%c🚪 NO AUTH GUARD - Début vérification', 'color: #f59e0b; font-weight: bold');
    console.log(`  ⏰ Timestamp: ${new Date().toLocaleTimeString()}`);
    return this.authService.currentUser$.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_1__.take)(1), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)(user => {
      const isAuth = user && this.authService.isAuthenticated();
      const token = this.authService.getAccessToken();
      console.log(`  👤 Utilisateur: ${user?.username || 'null'}`);
      console.log(`  🔑 Token présent: ${!!token}`);
      console.log(`  ✅ Authentifié: ${isAuth}`);
      // Si déjà authentifié, rediriger vers dashboard
      if (isAuth) {
        console.log(`%c❌ NO AUTH GUARD - Utilisateur déjà authentifié, redirection vers /dashboard`, 'color: #ef4444; font-weight: bold');
        console.log(`  ➡️ Redirection vers: /dashboard`);
        this.router.navigate(['/dashboard']);
        return false;
      }
      console.log(`%c✅ NO AUTH GUARD - Non authentifié, accès autorisé à la page de login`, 'color: #10b981; font-weight: bold');
      return true;
    }));
  }
  static {
    this.ctorParameters = () => [{
      type: _services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_0__.KeycloakAuthService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_3__.Router
    }];
  }
};
NoAuthGuard = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Injectable)({
  providedIn: 'root'
})], NoAuthGuard);


/***/ }),

/***/ 400:
/*!*******************************************!*\
  !*** ./src/app/core/guards/role.guard.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RoleGuard: () => (/* binding */ RoleGuard)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ 4334);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var _services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/keycloak-auth.service */ 7650);





let RoleGuard = class RoleGuard {
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
  }
  canActivate(route, state) {
    console.log('%c👑 ROLE GUARD - Début vérification', 'color: #f59e0b; font-weight: bold');
    console.log(`  📍 Route demandée: ${state.url}`);
    console.log(`  ⏰ Timestamp: ${new Date().toLocaleTimeString()}`);
    return this.authService.currentUser$.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_1__.take)(1), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)(user => {
      const isAuth = user && this.authService.isAuthenticated();
      const token = this.authService.getAccessToken();
      console.log(`  👤 Utilisateur: ${user?.username || 'null'}`);
      console.log(`  🔑 Token présent: ${!!token}`);
      console.log(`  ✅ Authentifié: ${isAuth}`);
      if (!isAuth) {
        console.log(`%c❌ ROLE GUARD - Non authentifié, redirection vers login`, 'color: #ef4444; font-weight: bold');
        this.authService.redirectToLogin();
        return false;
      }
      const requiredRoles = route.data['roles'];
      console.log(`  🎯 Rôles requis: ${requiredRoles?.join(', ') || 'aucun'}`);
      console.log(`  📋 Rôles de l'utilisateur: ${user?.roles?.join(', ') || 'aucun'}`);
      if (!requiredRoles || requiredRoles.length === 0) {
        console.log(`%c✅ ROLE GUARD - Aucun rôle requis, accès autorisé`, 'color: #10b981; font-weight: bold');
        return true;
      }
      const hasRole = requiredRoles.some(role => user.roles.includes(role));
      console.log(`  ✅ A le(s) rôle(s) requis: ${hasRole}`);
      if (!hasRole) {
        console.log(`%c❌ ROLE GUARD - Rôle manquant, redirection vers /forbidden`, 'color: #ef4444; font-weight: bold');
        console.log(`  ➡️ Redirection vers: /forbidden`);
        this.router.navigate(['/forbidden']);
        return false;
      }
      console.log(`%c✅ ROLE GUARD - Accès autorisé pour ${state.url}`, 'color: #10b981; font-weight: bold');
      return true;
    }));
  }
  static {
    this.ctorParameters = () => [{
      type: _services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_0__.KeycloakAuthService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_3__.Router
    }];
  }
};
RoleGuard = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Injectable)({
  providedIn: 'root'
})], RoleGuard);


/***/ }),

/***/ 3622:
/*!*******************************************************!*\
  !*** ./src/app/core/interceptors/auth.interceptor.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthInterceptor: () => (/* binding */ AuthInterceptor)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 7919);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 6647);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs/operators */ 1567);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ 4334);
/* harmony import */ var _services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/keycloak-auth.service */ 7650);






let AuthInterceptor = class AuthInterceptor {
  constructor(authService) {
    this.authService = authService;
    this.isRefreshing = false;
    this.refreshTokenSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__.BehaviorSubject(null);
  }
  intercept(req, next) {
    // Ne pas ajouter le token pour les requêtes vers Keycloak
    if (req.url.includes('/protocol/openid-connect/token') || req.url.includes('/protocol/openid-connect/logout')) {
      console.log('🔑 AuthInterceptor - Requête Keycloak (sans token):', req.method, req.url);
      return next.handle(req);
    }
    const token = this.authService.getAccessToken();
    let authReq = req;
    console.log(`🔑 AuthInterceptor - ${req.method} ${req.url}`);
    console.log('  Token présent:', !!token);
    if (token) {
      authReq = this.addTokenToRequest(req, token);
      console.log('  ✅ Token ajouté au header Authorization');
    } else {
      console.log('  ⚠️ Pas de token, requête sans authentification');
    }
    return next.handle(authReq).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(error => {
      if (error instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpErrorResponse && error.status === 401) {
        console.log(`🔑 AuthInterceptor - 401 Non autorisé pour ${req.url}`);
        return this.handle401Error(authReq, next);
      }
      console.log(`🔑 AuthInterceptor - Erreur ${error.status} pour ${req.url}`);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.throwError)(() => error);
    }));
  }
  addTokenToRequest(request, token) {
    console.log('  📝 Ajout du token à la requête');
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }
  handle401Error(request, next) {
    console.log('🔄 AuthInterceptor - Tentative de rafraîchissement du token');
    if (!this.isRefreshing) {
      console.log('  📌 Début du rafraîchissement');
      this.isRefreshing = true;
      this.refreshTokenSubject.next(null);
      return this.authService.refreshToken().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.switchMap)(user => {
        this.isRefreshing = false;
        if (user) {
          console.log('  ✅ Token rafraîchi avec succès');
          this.refreshTokenSubject.next(user.accessToken);
          return next.handle(this.addTokenToRequest(request, user.accessToken));
        }
        console.log('  ❌ Échec du rafraîchissement, logout');
        this.authService.logout();
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.throwError)(() => new Error('Session expirée'));
      }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(error => {
        console.log('  ❌ Erreur lors du rafraîchissement:', error);
        this.isRefreshing = false;
        this.authService.logout();
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.throwError)(() => error);
      }));
    } else {
      console.log('  ⏳ Rafraîchissement en cours, attente...');
      return this.refreshTokenSubject.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.filter)(token => token !== null), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.take)(1), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.switchMap)(token => {
        console.log('  ✅ Token reçu, reprise de la requête');
        return next.handle(this.addTokenToRequest(request, token));
      }));
    }
  }
  static {
    this.ctorParameters = () => [{
      type: _services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_0__.KeycloakAuthService
    }];
  }
};
AuthInterceptor = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Injectable)()], AuthInterceptor);


/***/ }),

/***/ 8122:
/*!********************************************************!*\
  !*** ./src/app/core/interceptors/cache.interceptor.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CacheInterceptor: () => (/* binding */ CacheInterceptor)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 8764);
/* harmony import */ var _services_cache_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/cache.service */ 5430);






let CacheInterceptor = class CacheInterceptor {
  constructor(cacheService) {
    this.cacheService = cacheService;
    // Méthodes HTTP à mettre en cache
    this.CACHEABLE_METHODS = ['GET'];
    // URLs à ne pas mettre en cache
    this.EXCLUDED_URLS = ['/token', '/logout', '/me/change-password'];
  }
  intercept(req, next) {
    console.log(`💾 CacheInterceptor - ${req.method} ${req.url}`);
    // Vérifier si la requête doit être mise en cache
    if (!this.isCacheable(req)) {
      console.log(`  ⏭️ Requête non cachable (${req.method})`);
      return next.handle(req);
    }
    const cacheKey = this.getCacheKey(req);
    const cachedResponse = this.cacheService.get(cacheKey);
    if (cachedResponse) {
      console.log(`  ✅ Réponse SERVie depuis le cache pour: ${cacheKey}`);
      console.log(`     Status: ${cachedResponse.status}`);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)(new _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpResponse({
        body: cachedResponse.body,
        status: cachedResponse.status,
        statusText: cachedResponse.statusText,
        headers: cachedResponse.headers,
        url: cachedResponse.url || undefined
      }));
    }
    console.log(`  ⏳ Requête envoyée au serveur: ${cacheKey}`);
    return next.handle(req).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.tap)(event => {
      if (event instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpResponse) {
        console.log(`  💾 Réponse mise en cache: ${cacheKey} (${event.status})`);
        this.cacheService.set(cacheKey, event);
      }
    }));
  }
  isCacheable(req) {
    // Vérifier méthode
    if (!this.CACHEABLE_METHODS.includes(req.method)) {
      console.log(`  ❌ Méthode non cachable: ${req.method}`);
      return false;
    }
    // Vérifier exclusion
    if (this.EXCLUDED_URLS.some(url => req.url.includes(url))) {
      console.log(`  ❌ URL exclue du cache: ${req.url}`);
      return false;
    }
    // Ne pas mettre en cache si paramètre no-cache
    if (req.params.has('_no_cache')) {
      console.log(`  ❌ Paramètre no-cache présent pour: ${req.url}`);
      return false;
    }
    console.log(`  ✅ Requête cachable (GET)`);
    return true;
  }
  getCacheKey(req) {
    const key = `${req.method}_${req.urlWithParams}`;
    console.log(`  🔑 Cache key: ${key.substring(0, 80)}...`);
    return key;
  }
  static {
    this.ctorParameters = () => [{
      type: _services_cache_service__WEBPACK_IMPORTED_MODULE_0__.CacheService
    }];
  }
};
CacheInterceptor = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Injectable)()], CacheInterceptor);


/***/ }),

/***/ 9446:
/*!********************************************************!*\
  !*** ./src/app/core/interceptors/error.interceptor.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ErrorInterceptor: () => (/* binding */ ErrorInterceptor)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 7919);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _services_loading_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/loading.service */ 8660);
/* harmony import */ var _env_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @env/environment */ 5312);







let ErrorInterceptor = class ErrorInterceptor {
  constructor(router, loadingService) {
    this.router = router;
    this.loadingService = loadingService;
  }
  intercept(req, next) {
    console.log(`⚠️ ErrorInterceptor - ${req.method} ${req.url}`);
    return next.handle(req).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(error => {
      console.log(`❌ Erreur interceptée: ${req.method} ${req.url}`);
      console.log(`   Status: ${error.status}`);
      console.log(`   Message: ${error.message}`);
      let errorMessage = 'Une erreur est survenue';
      // Gestion des erreurs par status code
      switch (error.status) {
        case 0:
          errorMessage = 'Impossible de se connecter au serveur. Vérifiez votre connexion.';
          console.log(`   → Erreur de connexion (status 0)`);
          break;
        case 400:
          errorMessage = this.extractErrorMessage(error, 'Requête invalide');
          console.log(`   → Requête invalide (400)`);
          break;
        case 401:
          errorMessage = 'Session expirée. Veuillez vous reconnecter.';
          console.log(`   → Non authentifié (401) - Redirection vers /unauthorized`);
          this.router.navigate(['/unauthorized']);
          break;
        case 403:
          errorMessage = 'Accès non autorisé. Vous ne disposez pas des droits nécessaires.';
          console.log(`   → Accès interdit (403) - Redirection vers /forbidden`);
          this.router.navigate(['/forbidden']);
          break;
        case 404:
          errorMessage = this.extractErrorMessage(error, 'Ressource non trouvée');
          console.log(`   → Ressource non trouvée (404)`);
          break;
        case 409:
          errorMessage = this.extractErrorMessage(error, 'Conflit avec les données existantes');
          console.log(`   → Conflit (409)`);
          break;
        case 422:
          errorMessage = this.extractErrorMessage(error, 'Données invalides');
          console.log(`   → Données invalides (422)`);
          break;
        case 500:
          errorMessage = 'Erreur interne du serveur. Veuillez réessayer plus tard.';
          console.log(`   → Erreur serveur (500)`);
          break;
        case 503:
          errorMessage = 'Service indisponible. Veuillez réessayer plus tard.';
          console.log(`   → Service indisponible (503)`);
          break;
        default:
          errorMessage = this.extractErrorMessage(error, `Erreur ${error.status}`);
          console.log(`   → Erreur non gérée: ${error.status}`);
      }
      // Afficher l'erreur
      console.log(`📢 Message affiché à l'utilisateur: ${errorMessage}`);
      this.loadingService.error(errorMessage);
      // Logger l'erreur en développement
      if (!_env_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production) {
        console.error('📋 Détails complets de l\'erreur API:', {
          status: error.status,
          message: error.message,
          error: error.error,
          url: req.url,
          headers: req.headers.keys()
        });
      } else {
        console.log(`⚠️ Erreur ${error.status} sur ${req.url}`);
      }
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.throwError)(() => new Error(errorMessage));
    }));
  }
  extractErrorMessage(error, defaultMessage) {
    if (error.error?.message) {
      console.log(`   → Message extrait: "${error.error.message}"`);
      return error.error.message;
    }
    if (error.error?.error) {
      console.log(`   → Message extrait (error field): "${error.error.error}"`);
      return error.error.error;
    }
    if (typeof error.error === 'string') {
      console.log(`   → Message extrait (string): "${error.error}"`);
      return error.error;
    }
    console.log(`   → Message par défaut: "${defaultMessage}"`);
    return defaultMessage;
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router
    }, {
      type: _services_loading_service__WEBPACK_IMPORTED_MODULE_0__.LoadingService
    }];
  }
};
ErrorInterceptor = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Injectable)()], ErrorInterceptor);


/***/ }),

/***/ 9057:
/*!********************************************!*\
  !*** ./src/app/core/interceptors/index.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthInterceptor: () => (/* reexport safe */ _auth_interceptor__WEBPACK_IMPORTED_MODULE_0__.AuthInterceptor),
/* harmony export */   CacheInterceptor: () => (/* reexport safe */ _cache_interceptor__WEBPACK_IMPORTED_MODULE_2__.CacheInterceptor),
/* harmony export */   ErrorInterceptor: () => (/* reexport safe */ _error_interceptor__WEBPACK_IMPORTED_MODULE_3__.ErrorInterceptor),
/* harmony export */   LoadingInterceptor: () => (/* reexport safe */ _loading_interceptor__WEBPACK_IMPORTED_MODULE_1__.LoadingInterceptor),
/* harmony export */   LoggingInterceptor: () => (/* reexport safe */ _logging_interceptor__WEBPACK_IMPORTED_MODULE_4__.LoggingInterceptor),
/* harmony export */   interceptors: () => (/* binding */ interceptors)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _auth_interceptor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth.interceptor */ 3622);
/* harmony import */ var _loading_interceptor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./loading.interceptor */ 5196);
/* harmony import */ var _cache_interceptor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./cache.interceptor */ 8122);
/* harmony import */ var _error_interceptor__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./error.interceptor */ 9446);
/* harmony import */ var _logging_interceptor__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./logging.interceptor */ 2185);






const interceptors = [{
  provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_5__.HTTP_INTERCEPTORS,
  useClass: _auth_interceptor__WEBPACK_IMPORTED_MODULE_0__.AuthInterceptor,
  multi: true
}, {
  provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_5__.HTTP_INTERCEPTORS,
  useClass: _loading_interceptor__WEBPACK_IMPORTED_MODULE_1__.LoadingInterceptor,
  multi: true
}, {
  provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_5__.HTTP_INTERCEPTORS,
  useClass: _cache_interceptor__WEBPACK_IMPORTED_MODULE_2__.CacheInterceptor,
  multi: true
}, {
  provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_5__.HTTP_INTERCEPTORS,
  useClass: _error_interceptor__WEBPACK_IMPORTED_MODULE_3__.ErrorInterceptor,
  multi: true
}, {
  provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_5__.HTTP_INTERCEPTORS,
  useClass: _logging_interceptor__WEBPACK_IMPORTED_MODULE_4__.LoggingInterceptor,
  multi: true
}];






/***/ }),

/***/ 5196:
/*!**********************************************************!*\
  !*** ./src/app/core/interceptors/loading.interceptor.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoadingInterceptor: () => (/* binding */ LoadingInterceptor)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ 9475);
/* harmony import */ var _services_loading_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../services/loading.service */ 8660);




let LoadingInterceptor = class LoadingInterceptor {
  constructor(loadingService) {
    this.loadingService = loadingService;
    this.activeRequests = 0;
    this.EXCLUDED_URLS = ['/health', '/actuator', '/metrics', '/token'];
  }
  intercept(req, next) {
    // Ignorer certaines requêtes
    if (this.shouldExclude(req.url)) {
      console.log(`⏭️ LoadingInterceptor - Requête ignorée: ${req.method} ${req.url}`);
      return next.handle(req);
    }
    this.activeRequests++;
    const requestId = `http_${req.method}_${this.getUrlKey(req.url)}`;
    console.log(`🔄 LoadingInterceptor - Début ${req.method} ${req.url}`);
    console.log(`   Requêtes actives: ${this.activeRequests}`);
    console.log(`   ID: ${requestId}`);
    this.loadingService.start(requestId);
    return next.handle(req).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_1__.finalize)(() => {
      this.activeRequests--;
      console.log(`✅ LoadingInterceptor - Fin ${req.method} ${req.url}`);
      console.log(`   Requêtes actives restantes: ${this.activeRequests}`);
      this.loadingService.stop(requestId);
    }));
  }
  shouldExclude(url) {
    const excluded = this.EXCLUDED_URLS.some(excluded => url.includes(excluded));
    if (excluded) {
      console.log(`   ⚠️ URL exclue (pattern match)`);
    }
    return excluded;
  }
  getUrlKey(url) {
    // Nettoyer l'URL pour l'utiliser comme clé
    const cleanUrl = url.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 50);
    console.log(`   🔑 URL key: ${cleanUrl}`);
    return cleanUrl;
  }
  static {
    this.ctorParameters = () => [{
      type: _services_loading_service__WEBPACK_IMPORTED_MODULE_0__.LoadingService
    }];
  }
};
LoadingInterceptor = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)()], LoadingInterceptor);


/***/ }),

/***/ 2185:
/*!**********************************************************!*\
  !*** ./src/app/core/interceptors/logging.interceptor.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoggingInterceptor: () => (/* binding */ LoggingInterceptor)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ 8764);
/* harmony import */ var _env_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @env/environment */ 5312);





let LoggingInterceptor = class LoggingInterceptor {
  intercept(req, next) {
    // Ne logger qu'en développement
    if (_env_environment__WEBPACK_IMPORTED_MODULE_0__.environment.production) {
      console.log('🚀 Production mode - Logging désactivé');
      return next.handle(req);
    }
    const startTime = Date.now();
    const requestId = Math.random().toString(36).substring(2, 8);
    console.group(`%c📡 [${requestId}] ${req.method} ${req.url}`, 'color: #3b82f6; font-weight: bold');
    console.log(`⏱️ Début: ${new Date().toLocaleTimeString()}`);
    console.log('📦 Headers:', req.headers.keys().reduce((acc, key) => {
      acc[key] = req.headers.get(key);
      return acc;
    }, {}));
    if (req.body && req.method !== 'GET') {
      console.log('📦 Body:', req.body);
    }
    if (req.params.keys().length > 0) {
      console.log('📦 Params:', req.params.keys().reduce((acc, key) => {
        acc[key] = req.params.get(key);
        return acc;
      }, {}));
    }
    return next.handle(req).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_1__.tap)({
      next: event => {
        if (event instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpResponse) {
          const duration = Date.now() - startTime;
          const statusColor = event.status === 200 ? '#10b981' : event.status === 401 ? '#f59e0b' : '#ef4444';
          console.log(`%c✅ Réponse (${duration}ms) - Status: ${event.status}`, `color: ${statusColor}`);
          if (event.body && typeof event.body === 'object') {
            console.log('📦 Response body:', event.body);
            if (event.body.message) {
              console.log(`💬 Message: ${event.body.message}`);
            }
            if (event.body.error) {
              console.error(`❌ Erreur: ${event.body.error}`);
            }
          }
          console.groupEnd();
        }
      },
      error: error => {
        const duration = Date.now() - startTime;
        console.log(`%c❌ Erreur (${duration}ms)`, 'color: #ef4444; font-weight: bold');
        console.error('Erreur détaillée:', error);
        if (error.error) {
          console.error('Corps de l\'erreur:', error.error);
        }
        console.groupEnd();
      }
    }));
  }
};
LoggingInterceptor = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Injectable)()], LoggingInterceptor);


/***/ }),

/***/ 5430:
/*!************************************************!*\
  !*** ./src/app/core/services/cache.service.ts ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CacheService: () => (/* binding */ CacheService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


let CacheService = class CacheService {
  constructor() {
    this.cache = new Map();
    this.defaultTtl = 5 * 60 * 1000; // 5 minutes
    console.log('💾 CacheService initialisé');
  }
  set(key, data, ttl) {
    const expiry = ttl ?? this.defaultTtl;
    const timestamp = Date.now();
    console.log(`💾 Cache SET: ${key}`);
    console.log(`   TTL: ${expiry / 1000}s`);
    console.log(`   Taille approximative: ${JSON.stringify(data).length} bytes`);
    this.cache.set(key, {
      data,
      timestamp,
      expiry
    });
    console.log(`   ✅ Cache mis à jour. Taille totale: ${this.cache.size}`);
  }
  get(key) {
    const item = this.cache.get(key);
    if (!item) {
      console.log(`💾 Cache GET: ${key} -> ❌ Non trouvé`);
      return null;
    }
    const age = Date.now() - item.timestamp;
    const isExpired = age > item.expiry;
    console.log(`💾 Cache GET: ${key}`);
    console.log(`   Âge: ${Math.round(age / 1000)}s`);
    console.log(`   Expire dans: ${Math.round((item.expiry - age) / 1000)}s`);
    console.log(`   Expiré: ${isExpired}`);
    if (isExpired) {
      console.log(`   ⚠️ Cache expiré, suppression`);
      this.delete(key);
      return null;
    }
    console.log(`   ✅ Cache valide`);
    return item.data;
  }
  has(key) {
    const item = this.cache.get(key);
    if (!item) {
      console.log(`💾 Cache HAS: ${key} -> false`);
      return false;
    }
    const isExpired = Date.now() - item.timestamp > item.expiry;
    if (isExpired) {
      console.log(`💾 Cache HAS: ${key} -> expiré, suppression`);
      this.delete(key);
      return false;
    }
    console.log(`💾 Cache HAS: ${key} -> true`);
    return true;
  }
  delete(key) {
    console.log(`💾 Cache DELETE: ${key}`);
    this.cache.delete(key);
    console.log(`   ✅ Supprimé. Taille restante: ${this.cache.size}`);
  }
  clear() {
    const size = this.cache.size;
    console.log(`💾 Cache CLEAR - Suppression de ${size} élément(s)`);
    this.cache.clear();
    console.log(`   ✅ Cache vidé`);
  }
  clearByPrefix(prefix) {
    const keysToDelete = [];
    this.cache.forEach((_, key) => {
      if (key.startsWith(prefix)) {
        keysToDelete.push(key);
      }
    });
    console.log(`💾 Cache CLEAR BY PREFIX: "${prefix}"`);
    console.log(`   ${keysToDelete.length} élément(s) à supprimer`);
    keysToDelete.forEach(key => this.cache.delete(key));
    console.log(`   ✅ Suppression terminée. Taille: ${this.cache.size}`);
  }
  clearExpired() {
    const keysToDelete = [];
    this.cache.forEach((item, key) => {
      if (Date.now() - item.timestamp > item.expiry) {
        keysToDelete.push(key);
      }
    });
    console.log(`💾 Cache CLEAR EXPIRED - ${keysToDelete.length} élément(s) expiré(s)`);
    keysToDelete.forEach(key => this.cache.delete(key));
    console.log(`   ✅ Nettoyage terminé. Taille: ${this.cache.size}`);
  }
  getOrSet(key, fetcher, ttl) {
    console.log(`💾 Cache GET OR SET: ${key}`);
    const cached = this.get(key);
    if (cached !== null) {
      console.log(`   ✅ Retour du cache`);
      return Promise.resolve(cached);
    }
    console.log(`   ⏳ Cache manquant, appel du fetcher...`);
    return fetcher().then(data => {
      console.log(`   ✅ Données récupérées, mise en cache`);
      this.set(key, data, ttl);
      return data;
    });
  }
  size() {
    const size = this.cache.size;
    console.log(`💾 Cache SIZE: ${size}`);
    return size;
  }
  keys() {
    const keys = Array.from(this.cache.keys());
    console.log(`💾 Cache KEYS: ${keys.length} clé(s)`);
    if (keys.length > 0 && keys.length <= 10) {
      console.log(`   Clés: ${keys.join(', ')}`);
    }
    return keys;
  }
  getStats() {
    let expiredCount = 0;
    this.cache.forEach(item => {
      if (Date.now() - item.timestamp > item.expiry) {
        expiredCount++;
      }
    });
    const stats = {
      size: this.cache.size,
      keys: this.keys(),
      expiredCount
    };
    console.log(`💾 Cache STATS:`);
    console.log(`   Taille: ${stats.size}`);
    console.log(`   Expirés: ${stats.expiredCount}`);
    console.log(`   Valides: ${stats.size - stats.expiredCount}`);
    return stats;
  }
  static {
    this.ctorParameters = () => [];
  }
};
CacheService = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.Injectable)({
  providedIn: 'root'
})], CacheService);


/***/ }),

/***/ 2348:
/*!****************************************************!*\
  !*** ./src/app/core/services/dashboard.service.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardService: () => (/* binding */ DashboardService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 1873);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs/operators */ 8764);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var _device_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./device.service */ 998);
/* harmony import */ var _user_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./user.service */ 3443);
/* harmony import */ var _notification_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./notification.service */ 5567);
/* harmony import */ var _geofence_zone_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./geofence-zone.service */ 1059);
/* harmony import */ var _location_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./location.service */ 3415);









let DashboardService = class DashboardService {
  constructor(deviceService, userService, notificationService, geofenceZoneService, locationService) {
    this.deviceService = deviceService;
    this.userService = userService;
    this.notificationService = notificationService;
    this.geofenceZoneService = geofenceZoneService;
    this.locationService = locationService;
    console.log('📊 DashboardService initialisé');
  }
  getDashboardStats(userId) {
    console.log('%c📊 DashboardService.getDashboardStats()', 'color: #667eea; font-weight: bold');
    console.log(`  👤 UserId: ${userId}`);
    console.log(`  ⏰ Début: ${new Date().toLocaleTimeString()}`);
    const startTime = Date.now();
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.forkJoin)({
      deviceStats: this.deviceService.getDeviceStatistics(userId).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.tap)(stats => console.log(`  📱 DeviceStats: ${stats ? '✅ OK' : '❌ null'}`)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(err => {
        console.error(`  ❌ Erreur DeviceStats:`, err);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(null);
      })),
      nniStats: this.userService.getNniStatistics().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.tap)(stats => console.log(`  👥 NNIStats: ${stats ? '✅ OK' : '❌ null'}`)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(err => {
        console.error(`  ❌ Erreur NNIStats:`, err);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(null);
      })),
      unreadCount: this.notificationService.countUnreadNotifications().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.tap)(count => console.log(`  🔔 UnreadCount: ${count}`)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(err => {
        console.error(`  ❌ Erreur UnreadCount:`, err);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(0);
      })),
      urgentAlerts: this.notificationService.getUrgentUnreadNotifications(24).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)(alerts => alerts.length), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.tap)(count => console.log(`  🚨 UrgentAlerts: ${count}`)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(err => {
        console.error(`  ❌ Erreur UrgentAlerts:`, err);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(0);
      })),
      totalZones: this.geofenceZoneService.countZonesByUserId(userId).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.tap)(count => console.log(`  📍 TotalZones: ${count}`)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(err => {
        console.error(`  ❌ Erreur TotalZones:`, err);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(0);
      })),
      totalLocations: this.locationService.countLocationsByDeviceId('all').pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.tap)(count => console.log(`  🗺️ TotalLocations: ${count}`)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(err => {
        console.error(`  ❌ Erreur TotalLocations:`, err);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(0);
      })),
      recentLocations: this.locationService.getRecentLocations(60).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)(locations => locations.length), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.tap)(count => console.log(`  🕐 RecentLocations (60min): ${count}`)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(err => {
        console.error(`  ❌ Erreur RecentLocations:`, err);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.of)(0);
      }))
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.tap)(results => {
      const duration = Date.now() - startTime;
      console.log(`  ✅ Toutes les données reçues en ${duration}ms`);
      console.log(`  📊 Résultats bruts:`, {
        deviceStats: results.deviceStats ? 'present' : 'null',
        nniStats: results.nniStats ? 'present' : 'null',
        unreadCount: results.unreadCount,
        urgentAlerts: results.urgentAlerts,
        totalZones: results.totalZones,
        totalLocations: results.totalLocations,
        recentLocations: results.recentLocations
      });
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.map)(results => {
      const stats = {
        totalDevices: results.deviceStats?.totalDevices || 0,
        activeDevices: results.deviceStats?.onlineDevices || 0,
        lowBatteryDevices: results.deviceStats?.lowBatteryDevices || 0,
        averageBattery: results.deviceStats?.onlinePercentage || 0,
        totalUsers: results.nniStats?.totalUsers || 0,
        usersWithNni: results.nniStats?.usersWithNni || 0,
        unreadNotifications: results.unreadCount || 0,
        urgentAlerts: results.urgentAlerts || 0,
        totalZones: results.totalZones || 0,
        activeZones: results.totalZones || 0,
        totalLocations: results.totalLocations || 0,
        recentLocations: results.recentLocations || 0
      };
      console.log(`  📊 DashboardStats finales:`, stats);
      return stats;
    }));
  }
  refreshDashboard(userId) {
    console.log(`🔄 DashboardService.refreshDashboard() pour userId: ${userId}`);
    return this.getDashboardStats(userId);
  }
  static {
    this.ctorParameters = () => [{
      type: _device_service__WEBPACK_IMPORTED_MODULE_0__.DeviceService
    }, {
      type: _user_service__WEBPACK_IMPORTED_MODULE_1__.UserService
    }, {
      type: _notification_service__WEBPACK_IMPORTED_MODULE_2__.NotificationService
    }, {
      type: _geofence_zone_service__WEBPACK_IMPORTED_MODULE_3__.GeofenceZoneService
    }, {
      type: _location_service__WEBPACK_IMPORTED_MODULE_4__.LocationService
    }];
  }
};
DashboardService = (0,tslib__WEBPACK_IMPORTED_MODULE_10__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.Injectable)({
  providedIn: 'root'
})], DashboardService);


/***/ }),

/***/ 998:
/*!*************************************************!*\
  !*** ./src/app/core/services/device.service.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DeviceService: () => (/* binding */ DeviceService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _env_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @env/environment */ 5312);




let DeviceService = class DeviceService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${_env_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/devices`;
  }
  // ========== CRUD ==========
  getAllDevices(filter, page, size) {
    let params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams();
    if (filter?.search) params = params.set('search', filter.search);
    if (filter?.online !== undefined) params = params.set('online', filter.online);
    if (filter?.lowBattery !== undefined) params = params.set('lowBattery', filter.lowBattery);
    if (filter?.weakGps !== undefined) params = params.set('weakGps', filter.weakGps);
    if (page !== undefined) params = params.set('page', page);
    if (size !== undefined) params = params.set('size', size);
    return this.http.get(this.apiUrl, {
      params
    });
  }
  getDevicesPaged(page, size, sort) {
    let params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('page', page).set('size', size);
    if (sort) params = params.set('sort', sort);
    return this.http.get(`${this.apiUrl}/paged`, {
      params
    });
  }
  getDeviceById(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  getDeviceByPhoneReference(phoneReference) {
    return this.http.get(`${this.apiUrl}/phone/${phoneReference}`);
  }
  createDevice(device) {
    return this.http.post(this.apiUrl, device);
  }
  updateDevice(id, device) {
    return this.http.put(`${this.apiUrl}/${id}`, device);
  }
  deleteDevice(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  deleteAllDevicesByUserId(userId) {
    return this.http.delete(`${this.apiUrl}/user/${userId}`);
  }
  // ========== Recherches par utilisateur ==========
  getDevicesByUserId(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}`);
  }
  getDevicesByUserIdPaged(userId, page, size) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('page', page).set('size', size);
    return this.http.get(`${this.apiUrl}/user/${userId}/paged`, {
      params
    });
  }
  countDevicesByUserId(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/count`);
  }
  deviceExistsForUser(userId, deviceId) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('deviceId', deviceId);
    return this.http.get(`${this.apiUrl}/user/${userId}/exists`, {
      params
    });
  }
  // ========== Gestion du status en ligne ==========
  updateDeviceOnlineStatus(id, online) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('online', online);
    return this.http.patch(`${this.apiUrl}/${id}/online`, null, {
      params
    });
  }
  updateDeviceConnection(phoneReference) {
    return this.http.patch(`${this.apiUrl}/phone/${phoneReference}/connection`, null);
  }
  updateAllDevicesOnlineStatus(userId, online) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('online', online);
    return this.http.patch(`${this.apiUrl}/user/${userId}/online`, null, {
      params
    });
  }
  getAllOnlineDevices() {
    return this.http.get(`${this.apiUrl}/online`);
  }
  getOnlineDevicesByUserId(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/online`);
  }
  checkAndUpdateTimeoutDevices(timeoutMinutes) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('timeoutMinutes', timeoutMinutes);
    return this.http.post(`${this.apiUrl}/check-timeout`, null, {
      params
    });
  }
  // ========== Gestion de la batterie ==========
  updateBatteryLevel(phoneReference, batteryLevel) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('batteryLevel', batteryLevel);
    return this.http.patch(`${this.apiUrl}/phone/${phoneReference}/battery`, null, {
      params
    });
  }
  getDevicesWithLowBattery(threshold = 20) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('threshold', threshold);
    return this.http.get(`${this.apiUrl}/battery/low`, {
      params
    });
  }
  // ========== Gestion du signal GPS ==========
  updateGpsSignal(phoneReference, signal) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('signal', signal);
    return this.http.patch(`${this.apiUrl}/phone/${phoneReference}/gps`, null, {
      params
    });
  }
  getDevicesWithWeakGpsSignal() {
    return this.http.get(`${this.apiUrl}/gps/weak`);
  }
  getDevicesWithLowBatteryAndWeakGps(batteryThreshold = 20) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('batteryThreshold', batteryThreshold);
    return this.http.get(`${this.apiUrl}/gps/battery-low`, {
      params
    });
  }
  // ========== Métriques complètes ==========
  updateDeviceMetrics(phoneReference, online, batteryLevel, gpsSignal) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('online', online).set('batteryLevel', batteryLevel).set('gpsSignal', gpsSignal);
    return this.http.put(`${this.apiUrl}/phone/${phoneReference}/metrics`, null, {
      params
    });
  }
  // ========== Statistiques ==========
  getDeviceStatistics(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/statistics`);
  }
  countOnlineDevicesByUserId(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/online/count`);
  }
  countOfflineDevicesByUserId(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/offline/count`);
  }
  // ========== Requêtes complexes ==========
  getDevicesWithLatestLocations(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/with-locations`);
  }
  cleanupOrphanDevices(validUserIds) {
    return this.http.delete(`${this.apiUrl}/cleanup/orphan`, {
      body: validUserIds
    });
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient
    }];
  }
};
DeviceService = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
  providedIn: 'root'
})], DeviceService);


/***/ }),

/***/ 1059:
/*!********************************************************!*\
  !*** ./src/app/core/services/geofence-zone.service.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GeofenceZoneService: () => (/* binding */ GeofenceZoneService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _env_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @env/environment */ 5312);




let GeofenceZoneService = class GeofenceZoneService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${_env_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/geofence-zones`;
  }
  // ========== CRUD ==========
  createZone(zone) {
    return this.http.post(this.apiUrl, zone);
  }
  getZoneById(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  getZoneByUserIdAndName(userId, name) {
    return this.http.get(`${this.apiUrl}/user/${userId}/name/${name}`);
  }
  updateZone(id, zone) {
    return this.http.put(`${this.apiUrl}/${id}`, zone);
  }
  deleteZone(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  deleteAllZonesByUserId(userId) {
    return this.http.delete(`${this.apiUrl}/user/${userId}`);
  }
  // ========== Recherches ==========
  getZonesByUserId(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}`);
  }
  getZonesByUserIdPaged(userId, page, size) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('page', page).set('size', size);
    return this.http.get(`${this.apiUrl}/user/${userId}/paged`, {
      params
    });
  }
  countZonesByUserId(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/count`);
  }
  searchZonesByName(userId, keyword) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('keyword', keyword);
    return this.http.get(`${this.apiUrl}/user/${userId}/search`, {
      params
    });
  }
  getZonesOrderedByName(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/sorted`);
  }
  // ========== Gestion hiérarchique ==========
  getRootZones(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/root`);
  }
  getChildZones(parentId) {
    return this.http.get(`${this.apiUrl}/parent/${parentId}/children`);
  }
  getZonesWithHierarchy(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/hierarchy`);
  }
  getZoneTree(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/tree`);
  }
  // ========== Recherches géographiques ==========
  findZonesContainingPoint(userId, latitude, longitude) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('latitude', latitude).set('longitude', longitude);
    return this.http.get(`${this.apiUrl}/user/${userId}/contains-point`, {
      params
    });
  }
  findZonesWithinRadius(userId, latitude, longitude, radiusMeters) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('latitude', latitude).set('longitude', longitude).set('radiusMeters', radiusMeters);
    return this.http.get(`${this.apiUrl}/user/${userId}/within-radius`, {
      params
    });
  }
  findZonesOrderedByDistance(userId, latitude, longitude) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('latitude', latitude).set('longitude', longitude);
    return this.http.get(`${this.apiUrl}/user/${userId}/ordered-by-distance`, {
      params
    });
  }
  findZonesInBoundingBox(userId, minLat, maxLat, minLon, maxLon) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('minLat', minLat).set('maxLat', maxLat).set('minLon', minLon).set('maxLon', maxLon);
    return this.http.get(`${this.apiUrl}/user/${userId}/bounding-box`, {
      params
    });
  }
  // ========== Gestion du rayon ==========
  updateAllZonesRadius(userId, oldRadius, newRadius) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('oldRadius', oldRadius).set('newRadius', newRadius);
    return this.http.patch(`${this.apiUrl}/user/${userId}/radius/bulk`, null, {
      params
    });
  }
  getZonesByRadius(userId, radiusMeters) {
    return this.http.get(`${this.apiUrl}/user/${userId}/radius/${radiusMeters}`);
  }
  getZonesWithMinRadius(userId, minRadius) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('minRadius', minRadius);
    return this.http.get(`${this.apiUrl}/user/${userId}/radius/min`, {
      params
    });
  }
  // ========== Statistiques ==========
  getZonesWithLocationStats(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/location-stats`);
  }
  getZoneNamesAndIds(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/names-ids`);
  }
  countRootZones(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/root/count`);
  }
  getZonesWithoutLocations(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/without-locations`);
  }
  getZoneStatistics(userId) {
    return this.http.get(`${this.apiUrl}/user/${userId}/statistics`);
  }
  // ========== Validation ==========
  isPointInZone(zoneId, latitude, longitude) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('latitude', latitude).set('longitude', longitude);
    return this.http.get(`${this.apiUrl}/${zoneId}/contains-point`, {
      params
    });
  }
  findOverlappingZones(zoneId) {
    return this.http.get(`${this.apiUrl}/${zoneId}/overlapping`);
  }
  validateCoordinates(latitude, longitude) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('latitude', latitude).set('longitude', longitude);
    return this.http.post(`${this.apiUrl}/validate-coordinates`, null, {
      params
    });
  }
  validateRadius(radius) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('radius', radius);
    return this.http.post(`${this.apiUrl}/validate-radius`, null, {
      params
    });
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient
    }];
  }
};
GeofenceZoneService = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
  providedIn: 'root'
})], GeofenceZoneService);


/***/ }),

/***/ 2589:
/*!****************************************!*\
  !*** ./src/app/core/services/index.ts ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CacheService: () => (/* reexport safe */ _cache_service__WEBPACK_IMPORTED_MODULE_7__.CacheService),
/* harmony export */   DashboardService: () => (/* reexport safe */ _dashboard_service__WEBPACK_IMPORTED_MODULE_6__.DashboardService),
/* harmony export */   DeviceService: () => (/* reexport safe */ _device_service__WEBPACK_IMPORTED_MODULE_1__.DeviceService),
/* harmony export */   GeofenceZoneService: () => (/* reexport safe */ _geofence_zone_service__WEBPACK_IMPORTED_MODULE_2__.GeofenceZoneService),
/* harmony export */   KeycloakAuthService: () => (/* reexport safe */ _keycloak_auth_service__WEBPACK_IMPORTED_MODULE_0__.KeycloakAuthService),
/* harmony export */   LoadingService: () => (/* reexport safe */ _loading_service__WEBPACK_IMPORTED_MODULE_8__.LoadingService),
/* harmony export */   LocationService: () => (/* reexport safe */ _location_service__WEBPACK_IMPORTED_MODULE_3__.LocationService),
/* harmony export */   NotificationService: () => (/* reexport safe */ _notification_service__WEBPACK_IMPORTED_MODULE_4__.NotificationService),
/* harmony export */   UserService: () => (/* reexport safe */ _user_service__WEBPACK_IMPORTED_MODULE_5__.UserService),
/* harmony export */   WebSocketService: () => (/* reexport safe */ _websocket_service__WEBPACK_IMPORTED_MODULE_9__.WebSocketService)
/* harmony export */ });
/* harmony import */ var _keycloak_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./keycloak-auth.service */ 7650);
/* harmony import */ var _device_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./device.service */ 998);
/* harmony import */ var _geofence_zone_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./geofence-zone.service */ 1059);
/* harmony import */ var _location_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./location.service */ 3415);
/* harmony import */ var _notification_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./notification.service */ 5567);
/* harmony import */ var _user_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./user.service */ 3443);
/* harmony import */ var _dashboard_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./dashboard.service */ 2348);
/* harmony import */ var _cache_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./cache.service */ 5430);
/* harmony import */ var _loading_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./loading.service */ 8660);
/* harmony import */ var _websocket_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./websocket.service */ 7047);











/***/ }),

/***/ 7650:
/*!********************************************************!*\
  !*** ./src/app/core/services/keycloak-auth.service.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   KeycloakAuthService: () => (/* binding */ KeycloakAuthService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 7919);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 8764);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _env_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @env/environment */ 5312);







let KeycloakAuthService = class KeycloakAuthService {
  constructor(http, router) {
    this.http = http;
    this.router = router;
    this.currentUserSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__.BehaviorSubject(null);
    this.currentUser$ = this.currentUserSubject.asObservable();
    this.TOKEN_KEY = 'kt_access_token';
    this.REFRESH_TOKEN_KEY = 'kt_refresh_token';
    this.isRefreshing = false;
    // ✅ Raccourcis vers la config Keycloak
    this.keycloakConfig = _env_environment__WEBPACK_IMPORTED_MODULE_0__.environment.keycloak;
    console.log('🔐 KeycloakAuthService initialisé');
    console.log('   Keycloak URL:', this.keycloakConfig.url);
    console.log('   Realm:', this.keycloakConfig.realm);
    console.log('   Client ID:', this.keycloakConfig.clientId);
    this.loadStoredUser();
  }
  getConfig() {
    return {
      url: this.keycloakConfig.url,
      realm: this.keycloakConfig.realm,
      clientId: this.keycloakConfig.clientId,
      redirectUri: this.keycloakConfig.redirectUri
    };
  }
  getLoginUrl() {
    const c = this.getConfig();
    const params = new URLSearchParams({
      client_id: c.clientId,
      redirect_uri: c.redirectUri,
      response_type: 'code',
      scope: 'openid profile email'
    });
    return `${c.url}/realms/${c.realm}/protocol/openid-connect/auth?${params}`;
  }
  redirectToLogin() {
    const currentUrl = this.router.url;
    // ✅ Évite la boucle
    if (currentUrl === '/auth/callback') {
      console.log('🔐 Déjà sur /auth/callback, pas de redirection');
      return;
    }
    console.log('🔐 Redirection vers Keycloak login');
    localStorage.setItem('redirectUrl', currentUrl);
    window.location.href = this.getLoginUrl();
  }
  exchangeCodeForToken(code) {
    console.log('🔐 Échange du code contre un token...');
    const c = this.getConfig();
    const body = new URLSearchParams({
      client_id: c.clientId,
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: c.redirectUri
    });
    return this.http.post(`${c.url}/realms/${c.realm}/protocol/openid-connect/token`, body.toString(), {
      headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpHeaders({
        'Content-Type': 'application/x-www-form-urlencoded'
      })
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.tap)(res => {
      console.log('🔐 Token reçu avec succès');
      this.handleAuthResponse(res);
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.map)(res => this.createUserFromToken(res.access_token, res.refresh_token)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.tap)(user => {
      console.log(`🔐 Utilisateur créé: ${user.username}`);
      this.currentUserSubject.next(user);
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.catchError)(error => {
      console.error('❌ Erreur échange code/token:', error);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.throwError)(() => error);
    }));
  }
  loginWithPassword(username, password) {
    console.log('🔐 Tentative de login avec mot de passe');
    const c = this.getConfig();
    const body = new URLSearchParams({
      client_id: c.clientId,
      grant_type: 'password',
      username: username,
      password: password
    });
    return this.http.post(`${c.url}/realms/${c.realm}/protocol/openid-connect/token`, body.toString(), {
      headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpHeaders({
        'Content-Type': 'application/x-www-form-urlencoded'
      })
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.tap)(res => this.handleAuthResponse(res)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.map)(res => this.createUserFromToken(res.access_token, res.refresh_token)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.tap)(user => {
      console.log(`🔐 Utilisateur connecté: ${user.username}`);
      this.currentUserSubject.next(user);
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.catchError)(this.handleError));
  }
  refreshToken() {
    if (this.isRefreshing) {
      console.log('🔐 Refresh déjà en cours, attente...');
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)(null);
    }
    this.isRefreshing = true;
    const refreshToken = localStorage.getItem(this.REFRESH_TOKEN_KEY);
    if (!refreshToken) {
      console.log('❌ Pas de refresh token');
      this.isRefreshing = false;
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)(null);
    }
    const c = this.getConfig();
    const body = new URLSearchParams({
      client_id: c.clientId,
      grant_type: 'refresh_token',
      refresh_token: refreshToken
    });
    return this.http.post(`${c.url}/realms/${c.realm}/protocol/openid-connect/token`, body.toString(), {
      headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpHeaders({
        'Content-Type': 'application/x-www-form-urlencoded'
      })
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.tap)(res => {
      console.log('🔐 Token rafraîchi avec succès');
      this.handleAuthResponse(res);
      this.isRefreshing = false;
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.map)(res => this.createUserFromToken(res.access_token, res.refresh_token)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.tap)(user => {
      console.log(`🔐 Utilisateur mis à jour après refresh`);
      this.currentUserSubject.next(user);
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.catchError)(error => {
      console.error('❌ Échec du refresh token:', error);
      this.isRefreshing = false;
      this.logout();
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)(null);
    }));
  }
  logout() {
    console.log('🔐 Déconnexion');
    this.clearAuthData();
    this.currentUserSubject.next(null);
    if (this.refreshTokenTimeout) {
      clearTimeout(this.refreshTokenTimeout);
    }
    const c = this.getConfig();
    const logoutUrl = `${c.url}/realms/${c.realm}/protocol/openid-connect/logout?redirect_uri=${window.location.origin}`;
    window.location.href = logoutUrl;
  }
  isAuthenticated() {
    const token = this.getAccessToken();
    if (!token) {
      return false;
    }
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const isValid = payload.exp * 1000 > Date.now();
      if (!isValid) {
        console.log('🔐 Token expiré');
        this.refreshToken().subscribe();
      }
      return isValid;
    } catch (error) {
      return false;
    }
  }
  getAccessToken() {
    return localStorage.getItem(this.TOKEN_KEY);
  }
  getCurrentUser() {
    return this.currentUserSubject.value;
  }
  getCurrentUserNni() {
    return this.currentUserSubject.value?.nni || null;
  }
  hasRole(role) {
    return this.getCurrentUser()?.roles?.includes(role) || false;
  }
  isAdmin() {
    return this.hasRole('ADMIN');
  }
  isParent() {
    return this.hasRole('PARENT');
  }
  isChild() {
    return this.hasRole('CHILD');
  }
  handleAuthCallback(code) {
    console.log('🔐 Traitement du callback auth');
    return this.exchangeCodeForToken(code).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.map)(user => {
      console.log('✅ Authentification réussie');
      window.history.replaceState({}, document.title, window.location.pathname);
      return true;
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.catchError)(error => {
      console.error('❌ Échec du callback:', error);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)(false);
    }));
  }
  handleAuthResponse(response) {
    console.log('🔐 Sauvegarde des tokens');
    localStorage.setItem(this.TOKEN_KEY, response.access_token);
    localStorage.setItem(this.REFRESH_TOKEN_KEY, response.refresh_token);
    this.scheduleTokenRefresh(response.expires_in);
  }
  scheduleTokenRefresh(expiresIn) {
    if (this.refreshTokenTimeout) {
      clearTimeout(this.refreshTokenTimeout);
    }
    const timeout = Math.max((expiresIn - 60) * 1000, 10000);
    console.log(`🔐 Rafraîchissement programmé dans ${Math.round(timeout / 1000)} secondes`);
    this.refreshTokenTimeout = setTimeout(() => {
      this.refreshToken().subscribe();
    }, timeout);
  }
  createUserFromToken(token, refreshToken) {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return {
      id: payload.sub,
      username: payload.preferred_username || payload.email,
      email: payload.email,
      firstName: payload.given_name,
      lastName: payload.family_name,
      roles: payload.realm_access?.roles || [],
      nni: payload.NNI || payload.nni,
      accessToken: token,
      refreshToken: refreshToken
    };
  }
  loadStoredUser() {
    const token = this.getAccessToken();
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const isValid = payload.exp * 1000 > Date.now();
        if (isValid) {
          const user = this.createUserFromToken(token);
          this.currentUserSubject.next(user);
          const expiresIn = payload.exp - Math.floor(Date.now() / 1000);
          if (expiresIn > 0) {
            this.scheduleTokenRefresh(expiresIn);
          }
        } else {
          this.refreshToken().subscribe();
        }
      } catch (e) {
        this.clearAuthData();
      }
    }
  }
  clearAuthData() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
  }
  handleError(error) {
    let errorMessage = 'Une erreur est survenue';
    if (error.error?.error_description) {
      errorMessage = error.error.error_description;
    } else if (error.status === 401) {
      errorMessage = 'Email ou mot de passe incorrect';
    } else if (error.status === 0) {
      errorMessage = 'Impossible de contacter Keycloak';
    }
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.throwError)(() => new Error(errorMessage));
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_8__.Router
    }];
  }
};
KeycloakAuthService = (0,tslib__WEBPACK_IMPORTED_MODULE_9__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_10__.Injectable)({
  providedIn: 'root'
})], KeycloakAuthService);


/***/ }),

/***/ 8660:
/*!**************************************************!*\
  !*** ./src/app/core/services/loading.service.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoadingService: () => (/* binding */ LoadingService)
/* harmony export */ });
/* harmony import */ var C_Users_HP_Desktop_stage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 9204);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 5797);




let LoadingService = class LoadingService {
  constructor() {
    this.loadingSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__.BehaviorSubject({
      isLoading: false
    });
    this.loadingMap = new Map();
    this.messageSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__.BehaviorSubject(null);
    this.loading$ = this.loadingSubject.asObservable();
    this.message$ = this.messageSubject.asObservable();
  }
  start(key = 'global', message) {
    const state = {
      isLoading: true,
      message
    };
    this.loadingMap.set(key, state);
    this.updateGlobalState();
  }
  startWithProgress(key = 'global', message, total) {
    const state = {
      isLoading: true,
      message,
      progress: 0,
      total
    };
    this.loadingMap.set(key, state);
    this.updateGlobalState();
  }
  updateProgress(key, progress, message) {
    const state = this.loadingMap.get(key);
    if (state) {
      state.progress = progress;
      if (message) state.message = message;
      this.loadingMap.set(key, state);
      this.updateGlobalState();
    }
  }
  incrementProgress(key, increment = 1, message) {
    const state = this.loadingMap.get(key);
    if (state && state.progress !== undefined && state.total) {
      const newProgress = Math.min(state.progress + increment, state.total);
      this.updateProgress(key, newProgress, message);
    }
  }
  stop(key = 'global') {
    this.loadingMap.delete(key);
    this.updateGlobalState();
  }
  stopAll() {
    this.loadingMap.clear();
    this.updateGlobalState();
  }
  isLoading(key) {
    if (key) {
      return this.loadingMap.has(key);
    }
    return this.loadingMap.size > 0;
  }
  getState(key) {
    return this.loadingMap.get(key);
  }
  setMessage(message) {
    this.messageSubject.next(message);
  }
  success(message, duration = 3000) {
    this.messageSubject.next(`✅ ${message}`);
    setTimeout(() => {
      if (this.messageSubject.value === `✅ ${message}`) {
        this.messageSubject.next(null);
      }
    }, duration);
  }
  error(message, duration = 5000) {
    this.messageSubject.next(`❌ ${message}`);
    setTimeout(() => {
      if (this.messageSubject.value === `❌ ${message}`) {
        this.messageSubject.next(null);
      }
    }, duration);
  }
  // AJOUT: Méthode info
  info(message, duration = 3000) {
    this.messageSubject.next(`ℹ️ ${message}`);
    setTimeout(() => {
      if (this.messageSubject.value === `ℹ️ ${message}`) {
        this.messageSubject.next(null);
      }
    }, duration);
  }
  warning(message, duration = 4000) {
    this.messageSubject.next(`⚠️ ${message}`);
    setTimeout(() => {
      if (this.messageSubject.value === `⚠️ ${message}`) {
        this.messageSubject.next(null);
      }
    }, duration);
  }
  withLoading(_x) {
    var _this = this;
    return (0,C_Users_HP_Desktop_stage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (operation, key = 'global', message) {
      _this.start(key, message);
      try {
        return yield operation();
      } finally {
        _this.stop(key);
      }
    }).apply(this, arguments);
  }
  withProgress(_x2) {
    var _this2 = this;
    return (0,C_Users_HP_Desktop_stage_Frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (operation, key = 'global', message, total) {
      _this2.startWithProgress(key, message, total);
      const updateProgress = (progress, msg) => {
        _this2.updateProgress(key, progress, msg);
      };
      try {
        return yield operation(updateProgress);
      } finally {
        _this2.stop(key);
      }
    }).apply(this, arguments);
  }
  updateGlobalState() {
    if (this.loadingMap.size === 0) {
      this.loadingSubject.next({
        isLoading: false
      });
      return;
    }
    let globalState = {
      isLoading: true
    };
    for (const state of this.loadingMap.values()) {
      if (state.message && !globalState.message) {
        globalState.message = state.message;
      }
      if (state.progress !== undefined && globalState.progress === undefined) {
        globalState.progress = state.progress;
        globalState.total = state.total;
      }
    }
    this.loadingSubject.next(globalState);
  }
};
LoadingService = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
  providedIn: 'root'
})], LoadingService);


/***/ }),

/***/ 3415:
/*!***************************************************!*\
  !*** ./src/app/core/services/location.service.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LocationService: () => (/* binding */ LocationService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _env_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @env/environment */ 5312);




let LocationService = class LocationService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${_env_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/locations`;
  }
  // ========== CRUD ==========
  createLocation(location) {
    return this.http.post(this.apiUrl, location);
  }
  recordLocation(deviceId, latitude, longitude) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('deviceId', deviceId).set('latitude', latitude).set('longitude', longitude);
    return this.http.post(`${this.apiUrl}/record`, null, {
      params
    });
  }
  recordLocationsBatch(locations) {
    return this.http.post(`${this.apiUrl}/batch`, locations);
  }
  getLocationById(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  updateLocation(id, location) {
    return this.http.put(`${this.apiUrl}/${id}`, location);
  }
  deleteLocation(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  deleteAllLocationsByDeviceId(deviceId) {
    return this.http.delete(`${this.apiUrl}/device/${deviceId}`);
  }
  // ========== Recherches par appareil ==========
  getLocationsByDeviceId(deviceId) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}`);
  }
  getLocationsByDeviceIdPaged(deviceId, page, size) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('page', page).set('size', size);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/paged`, {
      params
    });
  }
  getLastLocation(deviceId) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}/last`);
  }
  getFirstLocation(deviceId) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}/first`);
  }
  countLocationsByDeviceId(deviceId) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}/count`);
  }
  getLocationsByDeviceIdAndPeriod(deviceId, startDate, endDate) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/period`, {
      params
    });
  }
  // ========== Recherches temporelles ==========
  getRecentLocations(minutes) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('minutes', minutes);
    return this.http.get(`${this.apiUrl}/recent`, {
      params
    });
  }
  getLocationsBetweenDates(startDate, endDate) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get(`${this.apiUrl}/between`, {
      params
    });
  }
  // ========== Recherches géographiques ==========
  findLocationsWithinRadius(latitude, longitude, radiusMeters) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('latitude', latitude).set('longitude', longitude).set('radiusMeters', radiusMeters);
    return this.http.get(`${this.apiUrl}/within-radius`, {
      params
    });
  }
  findLocationsInBoundingBox(minLat, maxLat, minLon, maxLon) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('minLat', minLat).set('maxLat', maxLat).set('minLon', minLon).set('maxLon', maxLon);
    return this.http.get(`${this.apiUrl}/bounding-box`, {
      params
    });
  }
  findLocationsOrderedByDistance(deviceId, latitude, longitude) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('latitude', latitude).set('longitude', longitude);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/ordered-by-distance`, {
      params
    });
  }
  // ========== Analyses ==========
  calculateTotalDistance(deviceId, startDate, endDate) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/distance`, {
      params
    });
  }
  calculateTotalDistanceKm(deviceId, startDate, endDate) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/distance/km`, {
      params
    });
  }
  calculateAverageSpeed(deviceId, startDate, endDate) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/average-speed`, {
      params
    });
  }
  calculateAverageSpeedKmh(deviceId, startDate, endDate) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/average-speed/kmh`, {
      params
    });
  }
  calculateSpeeds(deviceId) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}/speeds`);
  }
  isDeviceStationary(deviceId, minutesThreshold = 5) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('minutesThreshold', minutesThreshold);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/is-stationary`, {
      params
    });
  }
  findStationaryPeriods(deviceId, tolerance, durationMinutes) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('tolerance', tolerance).set('durationMinutes', durationMinutes);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/stationary`, {
      params
    });
  }
  // ========== Statistiques horaires ==========
  getHourlyLocationStats(deviceId, startDate, endDate) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/hourly-stats`, {
      params
    });
  }
  // ========== Analyses de zones ==========
  findDevicesInZone(zoneId) {
    return this.http.get(`${this.apiUrl}/zone/${zoneId}/devices`);
  }
  calculateTimeSpentInZones(deviceId) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}/zone-time`);
  }
  detectZoneTransitions(deviceId, startDate, endDate) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/zone-transitions`, {
      params
    });
  }
  getLocationsOutsideZones() {
    return this.http.get(`${this.apiUrl}/outside-zones`);
  }
  getLocationsOutsideZonesByDeviceId(deviceId) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}/outside-zones`);
  }
  // ========== Maintenance ==========
  cleanupOldLocations(retentionDays) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('retentionDays', retentionDays);
    return this.http.delete(`${this.apiUrl}/cleanup`, {
      params
    });
  }
  deleteDuplicateLocations(thresholdSeconds) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('thresholdSeconds', thresholdSeconds);
    return this.http.delete(`${this.apiUrl}/duplicates`, {
      params
    });
  }
  exportLocations(deviceId, startDate, endDate) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/export`, {
      params
    });
  }
  getLatestLocationPerDevice() {
    return this.http.get(`${this.apiUrl}/latest-per-device`);
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient
    }];
  }
};
LocationService = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
  providedIn: 'root'
})], LocationService);


/***/ }),

/***/ 5567:
/*!*******************************************************!*\
  !*** ./src/app/core/services/notification.service.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationService: () => (/* binding */ NotificationService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _env_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @env/environment */ 5312);




let NotificationService = class NotificationService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${_env_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/notifications`;
  }
  // ========== CRUD ==========
  createNotification(notification) {
    return this.http.post(this.apiUrl, notification);
  }
  createNotificationForDevice(deviceId, message, type) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('message', message).set('type', type);
    return this.http.post(`${this.apiUrl}/device/${deviceId}`, null, {
      params
    });
  }
  createNotificationForDevices(deviceIds, message, type) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('message', message).set('type', type);
    return this.http.post(`${this.apiUrl}/devices`, deviceIds, {
      params
    });
  }
  createNotificationForUserDevices(userId, message, type) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('message', message).set('type', type);
    return this.http.post(`${this.apiUrl}/user/${userId}`, null, {
      params
    });
  }
  createNotificationIfNotDuplicate(message, type, deviceId, hoursWindow) {
    let params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('message', message).set('type', type).set('deviceId', deviceId);
    if (hoursWindow) params = params.set('hoursWindow', hoursWindow);
    return this.http.post(`${this.apiUrl}/deduplicate`, null, {
      params
    });
  }
  getNotificationById(id) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
  updateNotification(id, notification) {
    return this.http.put(`${this.apiUrl}/${id}`, notification);
  }
  deleteNotification(id) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  deleteNotificationsByType(type) {
    return this.http.delete(`${this.apiUrl}/type/${type}`);
  }
  // ========== Gestion de la lecture ==========
  markAsRead(id) {
    return this.http.patch(`${this.apiUrl}/${id}/read`, null);
  }
  markAllAsRead() {
    return this.http.patch(`${this.apiUrl}/read/all`, null);
  }
  markAsReadByType(type) {
    return this.http.patch(`${this.apiUrl}/read/type/${type}`, null);
  }
  markAllAsReadForDevice(deviceId) {
    return this.http.patch(`${this.apiUrl}/read/device/${deviceId}`, null);
  }
  // ========== Recherches ==========
  getUnreadNotifications() {
    return this.http.get(`${this.apiUrl}/unread`);
  }
  getReadNotifications() {
    return this.http.get(`${this.apiUrl}/read`);
  }
  getNotificationsByType(type) {
    return this.http.get(`${this.apiUrl}/type/${type}`);
  }
  getNotificationsByTypePaged(type, page, size) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('page', page).set('size', size);
    return this.http.get(`${this.apiUrl}/type/${type}/paged`, {
      params
    });
  }
  getUnreadNotificationsByType(type) {
    return this.http.get(`${this.apiUrl}/type/${type}/unread`);
  }
  searchNotificationsByKeyword(keyword) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('keyword', keyword);
    return this.http.get(`${this.apiUrl}/search`, {
      params
    });
  }
  countUnreadNotifications() {
    return this.http.get(`${this.apiUrl}/count/unread`);
  }
  countUnreadNotificationsByType(type) {
    return this.http.get(`${this.apiUrl}/type/${type}/count/unread`);
  }
  // ========== Recherches par appareil ==========
  getNotificationsByDeviceId(deviceId) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}`);
  }
  getNotificationsByDeviceIdPaged(deviceId, page, size) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('page', page).set('size', size);
    return this.http.get(`${this.apiUrl}/device/${deviceId}/paged`, {
      params
    });
  }
  getUnreadNotificationsByDeviceId(deviceId) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}/unread`);
  }
  getNotificationsByDeviceIdAndType(deviceId, type) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}/type/${type}`);
  }
  countNotificationsByDeviceId(deviceId) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}/count`);
  }
  countUnreadNotificationsByDeviceId(deviceId) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}/count/unread`);
  }
  hasUnreadNotifications(deviceId) {
    return this.http.get(`${this.apiUrl}/device/${deviceId}/has-unread`);
  }
  getCommonNotifications(deviceIds) {
    return this.http.post(`${this.apiUrl}/common`, deviceIds);
  }
  // ========== Recherches temporelles ==========
  getNotificationsBetweenDates(startDate, endDate) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('startDate', startDate).set('endDate', endDate);
    return this.http.get(`${this.apiUrl}/between`, {
      params
    });
  }
  getRecentNotifications(days = 7) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('days', days);
    return this.http.get(`${this.apiUrl}/recent`, {
      params
    });
  }
  getTop10RecentNotifications() {
    return this.http.get(`${this.apiUrl}/top10`);
  }
  getUrgentUnreadNotifications(hoursThreshold = 24) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('hoursThreshold', hoursThreshold);
    return this.http.get(`${this.apiUrl}/urgent`, {
      params
    });
  }
  // ========== Gestion des associations ==========
  addDeviceToNotification(notificationId, deviceId) {
    return this.http.post(`${this.apiUrl}/${notificationId}/device/${deviceId}`, null);
  }
  removeDeviceFromNotification(notificationId, deviceId) {
    return this.http.delete(`${this.apiUrl}/${notificationId}/device/${deviceId}`);
  }
  deleteAllAssociationsByDeviceId(deviceId) {
    return this.http.delete(`${this.apiUrl}/device/${deviceId}/associations`);
  }
  isNotificationAssociatedWithDevice(notificationId, deviceId) {
    return this.http.get(`${this.apiUrl}/${notificationId}/device/${deviceId}/associated`);
  }
  getDeviceIdsByNotificationId(notificationId) {
    return this.http.get(`${this.apiUrl}/${notificationId}/devices`);
  }
  // ========== Maintenance ==========
  deleteOldNotifications(retentionDays = 30) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('retentionDays', retentionDays);
    return this.http.delete(`${this.apiUrl}/cleanup/old`, {
      params
    });
  }
  deleteReadNotificationsByType(type) {
    return this.http.delete(`${this.apiUrl}/cleanup/read/${type}`);
  }
  archiveOldNotifications(retentionDays = 90) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('retentionDays', retentionDays);
    return this.http.post(`${this.apiUrl}/archive`, null, {
      params
    });
  }
  cleanupDuplicateNotifications(hoursWindow = 24) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('hoursWindow', hoursWindow);
    return this.http.delete(`${this.apiUrl}/cleanup/duplicates`, {
      params
    });
  }
  // ========== Statistiques ==========
  getNotificationCountByType() {
    return this.http.get(`${this.apiUrl}/statistics/by-type`);
  }
  // CORRECTION: Remplacer Record<boolean, number> par une interface ou Record<string, number>
  getReadStatusStats() {
    return this.http.get(`${this.apiUrl}/statistics/by-read-status`);
  }
  getDailyStats(startDate, endDate) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('startDate', startDate).set('endDate', endDate);
    return this.http.get(`${this.apiUrl}/statistics/daily`, {
      params
    });
  }
  getReadPercentageByType() {
    return this.http.get(`${this.apiUrl}/statistics/read-percentage`);
  }
  getMostNotifiedDevice() {
    return this.http.get(`${this.apiUrl}/statistics/most-notified-device`);
  }
  getTopNotifications(limit = 10) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('limit', limit);
    return this.http.get(`${this.apiUrl}/statistics/top-notifications`, {
      params
    });
  }
  getUnreadNotificationSummaries() {
    return this.http.get(`${this.apiUrl}/statistics/unread-summaries`);
  }
  getCompleteStatistics() {
    return this.http.get(`${this.apiUrl}/statistics/complete`);
  }
  // ========== Prévention des doublons ==========
  existsSimilarRecentNotification(message, type, hoursWindow = 24) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('message', message).set('type', type).set('hoursWindow', hoursWindow);
    return this.http.get(`${this.apiUrl}/exists-similar`, {
      params
    });
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient
    }];
  }
};
NotificationService = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
  providedIn: 'root'
})], NotificationService);


/***/ }),

/***/ 3443:
/*!***********************************************!*\
  !*** ./src/app/core/services/user.service.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UserService: () => (/* binding */ UserService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _env_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @env/environment */ 5312);




let UserService = class UserService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${_env_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/users`;
  }
  // ========== Utilisateur courant ==========
  getCurrentUser() {
    return this.http.get(`${this.apiUrl}/me`);
  }
  getTokenInfo() {
    return this.http.get(`${this.apiUrl}/me/token-info`);
  }
  changeOwnPassword(currentPassword, newPassword) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('currentPassword', currentPassword).set('newPassword', newPassword);
    return this.http.put(`${this.apiUrl}/me/change-password`, null, {
      params
    });
  }
  // ========== Gestion du NNI (utilisateur courant) ==========
  getCurrentUserNni() {
    return this.http.get(`${this.apiUrl}/me/nni`);
  }
  updateCurrentUserNni(nni) {
    return this.http.put(`${this.apiUrl}/me/nni`, {
      nni
    });
  }
  deleteCurrentUserNni() {
    return this.http.delete(`${this.apiUrl}/me/nni`);
  }
  // ========== CRUD utilisateurs (admin) ==========
  getAllUsers(search, first, max, nni) {
    let params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams();
    if (search) params = params.set('search', search);
    if (first !== undefined) params = params.set('first', first);
    if (max !== undefined) params = params.set('max', max);
    if (nni) params = params.set('nni', nni);
    return this.http.get(this.apiUrl, {
      params
    });
  }
  getUserById(userId) {
    return this.http.get(`${this.apiUrl}/${userId}`);
  }
  getUserByUsername(username) {
    return this.http.get(`${this.apiUrl}/username/${username}`);
  }
  getUserByEmail(email) {
    return this.http.get(`${this.apiUrl}/email/${email}`);
  }
  getUserByNni(nni) {
    return this.http.get(`${this.apiUrl}/by-nni/${nni}`);
  }
  createUser(user) {
    return this.http.post(this.apiUrl, user);
  }
  updateUser(userId, user) {
    return this.http.put(`${this.apiUrl}/${userId}`, user);
  }
  deleteUser(userId) {
    return this.http.delete(`${this.apiUrl}/${userId}`);
  }
  // ========== Gestion du NNI (admin) ==========
  getUserNni(userId) {
    return this.http.get(`${this.apiUrl}/${userId}/nni`);
  }
  updateUserNni(userId, nni) {
    return this.http.put(`${this.apiUrl}/${userId}/nni`, {
      nni
    });
  }
  deleteUserNni(userId) {
    return this.http.delete(`${this.apiUrl}/${userId}/nni`);
  }
  searchUsersByNni(pattern) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('pattern', pattern);
    return this.http.get(`${this.apiUrl}/search-by-nni`, {
      params
    });
  }
  // ========== Gestion des rôles ==========
  getUserRoles(userId) {
    return this.http.get(`${this.apiUrl}/${userId}/roles`);
  }
  addUserRole(userId, role) {
    return this.http.post(`${this.apiUrl}/${userId}/roles/${role}`, null);
  }
  removeUserRole(userId, role) {
    return this.http.delete(`${this.apiUrl}/${userId}/roles/${role}`);
  }
  // ========== Gestion des mots de passe (admin) ==========
  resetPassword(userId, newPassword, temporary = true) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('newPassword', newPassword).set('temporary', temporary);
    return this.http.put(`${this.apiUrl}/${userId}/reset-password`, null, {
      params
    });
  }
  // ========== Récupération par rôle ==========
  getUsersByRole(role) {
    return this.http.get(`${this.apiUrl}/role/${role}`);
  }
  // ========== Statistiques ==========
  getUserCount() {
    return this.http.get(`${this.apiUrl}/stats/count`);
  }
  getRoleStatistics() {
    return this.http.get(`${this.apiUrl}/stats/roles`);
  }
  getNniStatistics() {
    return this.http.get(`${this.apiUrl}/stats/nni`);
  }
  validateNni(nni) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('nni', nni);
    return this.http.get(`${this.apiUrl}/stats/nni/validate`, {
      params
    });
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient
    }];
  }
};
UserService = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
  providedIn: 'root'
})], UserService);


/***/ }),

/***/ 7047:
/*!****************************************************!*\
  !*** ./src/app/core/services/websocket.service.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WebSocketService: () => (/* binding */ WebSocketService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 819);
/* harmony import */ var _env_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @env/environment */ 5312);




let WebSocketService = class WebSocketService {
  constructor() {
    this.messageSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    this.connectionSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 3000;
    this.isConnecting = false;
  }
  connect() {
    if (this.isConnecting || this.ws && this.ws.readyState === WebSocket.OPEN) {
      return;
    }
    this.isConnecting = true;
    try {
      this.ws = new WebSocket(_env_environment__WEBPACK_IMPORTED_MODULE_0__.environment.wsUrl);
      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.reconnectAttempts = 0;
        this.isConnecting = false;
        this.connectionSubject.next(true);
      };
      this.ws.onclose = () => {
        console.log('WebSocket disconnected');
        this.connectionSubject.next(false);
        this.isConnecting = false;
        this.attemptReconnect();
      };
      this.ws.onerror = error => {
        console.error('WebSocket error:', error);
        this.connectionSubject.next(false);
      };
      this.ws.onmessage = event => {
        try {
          const message = JSON.parse(event.data);
          this.messageSubject.next(message);
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };
    } catch (error) {
      console.error('Error creating WebSocket:', error);
      this.isConnecting = false;
      this.attemptReconnect();
    }
  }
  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = undefined;
    }
    this.reconnectAttempts = 0;
  }
  sendMessage(message) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket is not open. Message not sent.');
    }
  }
  onMessage() {
    return this.messageSubject.asObservable();
  }
  onConnection() {
    return this.connectionSubject.asObservable();
  }
  isConnected() {
    return this.ws && this.ws.readyState === WebSocket.OPEN;
  }
  attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      setTimeout(() => {
        this.connect();
      }, this.reconnectDelay * this.reconnectAttempts);
    } else {
      console.error('Max reconnection attempts reached. WebSocket connection failed.');
    }
  }
  subscribeToDevice(deviceId) {
    this.sendMessage({
      type: 'subscribe',
      data: {
        deviceId
      }
    });
  }
  unsubscribeFromDevice(deviceId) {
    this.sendMessage({
      type: 'unsubscribe',
      data: {
        deviceId
      }
    });
  }
  subscribeToZone(zoneId) {
    this.sendMessage({
      type: 'subscribe_zone',
      data: {
        zoneId
      }
    });
  }
  unsubscribeFromZone(zoneId) {
    this.sendMessage({
      type: 'unsubscribe_zone',
      data: {
        zoneId
      }
    });
  }
};
WebSocketService = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Injectable)({
  providedIn: 'root'
})], WebSocketService);


/***/ }),

/***/ 5041:
/*!************************************************************************!*\
  !*** ./src/app/features/auth/auth-callback/auth-callback.component.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthCallbackComponent: () => (/* binding */ AuthCallbackComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var C_Users_HP_Desktop_stage_Frontend_src_app_features_auth_auth_callback_auth_callback_component_ts_css_ngResource_C_Users_HP_Desktop_stage_Frontend_node_modules_ngtools_webpack_src_loaders_inline_resource_js_data_CiAgICAuY2FsbGJhY2stY29udGFpbmVyIHsKICAgICAgZGlzcGxheTogZmxleDsKICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7CiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7CiAgICAgIGhlaWdodDogMTAwdmg7CiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM2NjdlZWEgMCUsICM3NjRiYTIgMTAwJSk7CiAgICB9CiAgICAubG9hZGluZy1zcGlubmVyIHsKICAgICAgdGV4dC1hbGlnbjogY2VudGVyOwogICAgICBjb2xvcjogd2hpdGU7CiAgICB9CiAgICAuc3Bpbm5lciB7CiAgICAgIHdpZHRoOiA1MHB4OwogICAgICBoZWlnaHQ6IDUwcHg7CiAgICAgIGJvcmRlcjogM3B4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4zKTsKICAgICAgYm9yZGVyLXRvcC1jb2xvcjogd2hpdGU7CiAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTsKICAgICAgYW5pbWF0aW9uOiBzcGluIDFzIGxpbmVhciBpbmZpbml0ZTsKICAgICAgbWFyZ2luOiAwIGF1dG8gMjBweDsKICAgIH0KICAgIC5kZWJ1ZyB7CiAgICAgIG1hcmdpbi10b3A6IDIwcHg7CiAgICAgIGZvbnQtc2l6ZTogMTJweDsKICAgICAgb3BhY2l0eTogMC44OwogICAgfQogICAgQGtleWZyYW1lcyBzcGluIHsKICAgICAgdG8geyB0cmFuc2Zvcm06IHJvdGF0ZSgzNjBkZWcpOyB9CiAgICB9CiAgICBwIHsKICAgICAgZm9udC1zaXplOiAxNnB4OwogICAgICBtYXJnaW46IDA7CiAgICB9CiAg_C_Users_HP_Desktop_stage_Frontend_src_app_features_auth_auth_callback_auth_callback_component_ts__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./src/app/features/auth/auth-callback/auth-callback.component.ts.css?ngResource!=!./node_modules/@ngtools/webpack/src/loaders/inline-resource.js?data=CiAgICAuY2FsbGJhY2stY29udGFpbmVyIHsKICAgICAgZGlzcGxheTogZmxleDsKICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7CiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7CiAgICAgIGhlaWdodDogMTAwdmg7CiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM2NjdlZWEgMCUsICM3NjRiYTIgMTAwJSk7CiAgICB9CiAgICAubG9hZGluZy1zcGlubmVyIHsKICAgICAgdGV4dC1hbGlnbjogY2VudGVyOwogICAgICBjb2xvcjogd2hpdGU7CiAgICB9CiAgICAuc3Bpbm5lciB7CiAgICAgIHdpZHRoOiA1MHB4OwogICAgICBoZWlnaHQ6IDUwcHg7CiAgICAgIGJvcmRlcjogM3B4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4zKTsKICAgICAgYm9yZGVyLXRvcC1jb2xvcjogd2hpdGU7CiAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTsKICAgICAgYW5pbWF0aW9uOiBzcGluIDFzIGxpbmVhciBpbmZpbml0ZTsKICAgICAgbWFyZ2luOiAwIGF1dG8gMjBweDsKICAgIH0KICAgIC5kZWJ1ZyB7CiAgICAgIG1hcmdpbi10b3A6IDIwcHg7CiAgICAgIGZvbnQtc2l6ZTogMTJweDsKICAgICAgb3BhY2l0eTogMC44OwogICAgfQogICAgQGtleWZyYW1lcyBzcGluIHsKICAgICAgdG8geyB0cmFuc2Zvcm06IHJvdGF0ZSgzNjBkZWcpOyB9CiAgICB9CiAgICBwIHsKICAgICAgZm9udC1zaXplOiAxNnB4OwogICAgICBtYXJnaW46IDA7CiAgICB9CiAg!./src/app/features/auth/auth-callback/auth-callback.component.ts */ 4184);
/* harmony import */ var C_Users_HP_Desktop_stage_Frontend_src_app_features_auth_auth_callback_auth_callback_component_ts_css_ngResource_C_Users_HP_Desktop_stage_Frontend_node_modules_ngtools_webpack_src_loaders_inline_resource_js_data_CiAgICAuY2FsbGJhY2stY29udGFpbmVyIHsKICAgICAgZGlzcGxheTogZmxleDsKICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7CiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7CiAgICAgIGhlaWdodDogMTAwdmg7CiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM2NjdlZWEgMCUsICM3NjRiYTIgMTAwJSk7CiAgICB9CiAgICAubG9hZGluZy1zcGlubmVyIHsKICAgICAgdGV4dC1hbGlnbjogY2VudGVyOwogICAgICBjb2xvcjogd2hpdGU7CiAgICB9CiAgICAuc3Bpbm5lciB7CiAgICAgIHdpZHRoOiA1MHB4OwogICAgICBoZWlnaHQ6IDUwcHg7CiAgICAgIGJvcmRlcjogM3B4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4zKTsKICAgICAgYm9yZGVyLXRvcC1jb2xvcjogd2hpdGU7CiAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTsKICAgICAgYW5pbWF0aW9uOiBzcGluIDFzIGxpbmVhciBpbmZpbml0ZTsKICAgICAgbWFyZ2luOiAwIGF1dG8gMjBweDsKICAgIH0KICAgIC5kZWJ1ZyB7CiAgICAgIG1hcmdpbi10b3A6IDIwcHg7CiAgICAgIGZvbnQtc2l6ZTogMTJweDsKICAgICAgb3BhY2l0eTogMC44OwogICAgfQogICAgQGtleWZyYW1lcyBzcGluIHsKICAgICAgdG8geyB0cmFuc2Zvcm06IHJvdGF0ZSgzNjBkZWcpOyB9CiAgICB9CiAgICBwIHsKICAgICAgZm9udC1zaXplOiAxNnB4OwogICAgICBtYXJnaW46IDA7CiAgICB9CiAg_C_Users_HP_Desktop_stage_Frontend_src_app_features_auth_auth_callback_auth_callback_component_ts__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(C_Users_HP_Desktop_stage_Frontend_src_app_features_auth_auth_callback_auth_callback_component_ts_css_ngResource_C_Users_HP_Desktop_stage_Frontend_node_modules_ngtools_webpack_src_loaders_inline_resource_js_data_CiAgICAuY2FsbGJhY2stY29udGFpbmVyIHsKICAgICAgZGlzcGxheTogZmxleDsKICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7CiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7CiAgICAgIGhlaWdodDogMTAwdmg7CiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM2NjdlZWEgMCUsICM3NjRiYTIgMTAwJSk7CiAgICB9CiAgICAubG9hZGluZy1zcGlubmVyIHsKICAgICAgdGV4dC1hbGlnbjogY2VudGVyOwogICAgICBjb2xvcjogd2hpdGU7CiAgICB9CiAgICAuc3Bpbm5lciB7CiAgICAgIHdpZHRoOiA1MHB4OwogICAgICBoZWlnaHQ6IDUwcHg7CiAgICAgIGJvcmRlcjogM3B4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4zKTsKICAgICAgYm9yZGVyLXRvcC1jb2xvcjogd2hpdGU7CiAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTsKICAgICAgYW5pbWF0aW9uOiBzcGluIDFzIGxpbmVhciBpbmZpbml0ZTsKICAgICAgbWFyZ2luOiAwIGF1dG8gMjBweDsKICAgIH0KICAgIC5kZWJ1ZyB7CiAgICAgIG1hcmdpbi10b3A6IDIwcHg7CiAgICAgIGZvbnQtc2l6ZTogMTJweDsKICAgICAgb3BhY2l0eTogMC44OwogICAgfQogICAgQGtleWZyYW1lcyBzcGluIHsKICAgICAgdG8geyB0cmFuc2Zvcm06IHJvdGF0ZSgzNjBkZWcpOyB9CiAgICB9CiAgICBwIHsKICAgICAgZm9udC1zaXplOiAxNnB4OwogICAgICBtYXJnaW46IDA7CiAgICB9CiAg_C_Users_HP_Desktop_stage_Frontend_src_app_features_auth_auth_callback_auth_callback_component_ts__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);





let AuthCallbackComponent = class AuthCallbackComponent {
  constructor(route, router, authService) {
    this.route = route;
    this.router = router;
    this.authService = authService;
    this.message = 'Authentification en cours...';
    this.debugMessage = '';
    this.processed = false; // ✅ Évite les traitements multiples
  }
  ngOnInit() {
    console.log('🔐 AuthCallbackComponent - ngOnInit');
    // ✅ Évite le traitement multiple (important pour Angular)
    if (this.processed) {
      console.log('⚠️ Callback déjà traité, ignore');
      return;
    }
    this.processed = true;
    // ✅ Nettoie l'URL immédiatement pour éviter les rechargements
    this.cleanUrl();
    const code = this.route.snapshot.queryParamMap.get('code');
    const error = this.route.snapshot.queryParamMap.get('error');
    const sessionState = this.route.snapshot.queryParamMap.get('session_state');
    console.log('Code présent:', !!code);
    console.log('Session state:', sessionState);
    console.log('Error:', error);
    this.debugMessage = `Code: ${code ? 'présent' : 'absent'}`;
    // ✅ Vérifie si déjà authentifié
    if (this.authService.isAuthenticated()) {
      console.log('✅ Déjà authentifié, redirection directe');
      this.redirectToDashboard();
      return;
    }
    if (error) {
      console.error('❌ Keycloak error:', error);
      this.message = `Erreur d'authentification`;
      this.debugMessage = error;
      setTimeout(() => this.redirectToLogin(), 2000);
      return;
    }
    if (code) {
      this.message = 'Échange du code en cours...';
      this.debugMessage = 'Appel Keycloak...';
      console.log('🔐 Échange du code contre token');
      this.subscription = this.authService.exchangeCodeForToken(code).subscribe({
        next: user => {
          console.log('✅ Authentification réussie');
          console.log('Utilisateur:', user?.username);
          this.message = 'Authentification réussie !';
          this.debugMessage = `Bienvenue ${user?.username}`;
          // ✅ Petit délai pour l'UX puis redirection
          setTimeout(() => this.redirectToDashboard(), 500);
        },
        error: err => {
          console.error('❌ Erreur authentification:', err);
          this.message = 'Erreur d\'authentification';
          this.debugMessage = err.message || 'Erreur inconnue';
          setTimeout(() => this.redirectToLogin(), 2000);
        }
      });
    } else {
      console.log('❌ Aucun code dans l\'URL');
      this.message = 'Paramètre manquant';
      this.debugMessage = 'Aucun code d\'authentification trouvé';
      setTimeout(() => this.redirectToLogin(), 2000);
    }
  }
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
  cleanUrl() {
    // ✅ Nettoie l'URL en supprimant les paramètres Keycloak
    const url = window.location.origin + window.location.pathname;
    window.history.replaceState({}, document.title, url);
    console.log('🔐 URL nettoyée:', url);
  }
  redirectToDashboard() {
    const redirectUrl = localStorage.getItem('redirectUrl') || '/dashboard';
    localStorage.removeItem('redirectUrl');
    console.log('🔐 Redirection vers:', redirectUrl);
    this.router.navigate([redirectUrl]);
  }
  redirectToLogin() {
    console.log('🔐 Redirection vers login via Keycloak');
    this.authService.redirectToLogin();
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.ActivatedRoute
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_1__.KeycloakAuthService
    }];
  }
};
AuthCallbackComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-auth-callback',
  template: `
    <div class="callback-container">
      <div class="loading-spinner">
        <div class="spinner"></div>
        <p>{{ message }}</p>
        <p class="debug" *ngIf="debugMessage">{{ debugMessage }}</p>
      </div>
    </div>
  `,
  styles: [(C_Users_HP_Desktop_stage_Frontend_src_app_features_auth_auth_callback_auth_callback_component_ts_css_ngResource_C_Users_HP_Desktop_stage_Frontend_node_modules_ngtools_webpack_src_loaders_inline_resource_js_data_CiAgICAuY2FsbGJhY2stY29udGFpbmVyIHsKICAgICAgZGlzcGxheTogZmxleDsKICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7CiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7CiAgICAgIGhlaWdodDogMTAwdmg7CiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM2NjdlZWEgMCUsICM3NjRiYTIgMTAwJSk7CiAgICB9CiAgICAubG9hZGluZy1zcGlubmVyIHsKICAgICAgdGV4dC1hbGlnbjogY2VudGVyOwogICAgICBjb2xvcjogd2hpdGU7CiAgICB9CiAgICAuc3Bpbm5lciB7CiAgICAgIHdpZHRoOiA1MHB4OwogICAgICBoZWlnaHQ6IDUwcHg7CiAgICAgIGJvcmRlcjogM3B4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4zKTsKICAgICAgYm9yZGVyLXRvcC1jb2xvcjogd2hpdGU7CiAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTsKICAgICAgYW5pbWF0aW9uOiBzcGluIDFzIGxpbmVhciBpbmZpbml0ZTsKICAgICAgbWFyZ2luOiAwIGF1dG8gMjBweDsKICAgIH0KICAgIC5kZWJ1ZyB7CiAgICAgIG1hcmdpbi10b3A6IDIwcHg7CiAgICAgIGZvbnQtc2l6ZTogMTJweDsKICAgICAgb3BhY2l0eTogMC44OwogICAgfQogICAgQGtleWZyYW1lcyBzcGluIHsKICAgICAgdG8geyB0cmFuc2Zvcm06IHJvdGF0ZSgzNjBkZWcpOyB9CiAgICB9CiAgICBwIHsKICAgICAgZm9udC1zaXplOiAxNnB4OwogICAgICBtYXJnaW46IDA7CiAgICB9CiAg_C_Users_HP_Desktop_stage_Frontend_src_app_features_auth_auth_callback_auth_callback_component_ts__WEBPACK_IMPORTED_MODULE_0___default())]
})], AuthCallbackComponent);


/***/ }),

/***/ 663:
/*!**********************************************!*\
  !*** ./src/app/features/auth/auth.module.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthModule: () => (/* binding */ AuthModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _auth_callback_auth_callback_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth-callback/auth-callback.component */ 5041);





let AuthModule = class AuthModule {};
AuthModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
  declarations: [_auth_callback_auth_callback_component__WEBPACK_IMPORTED_MODULE_0__.AuthCallbackComponent],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
})], AuthModule);


/***/ }),

/***/ 9876:
/*!******************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/battery-status/battery-status.component.ts ***!
  \******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BatteryStatusComponent: () => (/* binding */ BatteryStatusComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _battery_status_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./battery-status.component.html?ngResource */ 4164);
/* harmony import */ var _battery_status_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./battery-status.component.scss?ngResource */ 5362);
/* harmony import */ var _battery_status_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_battery_status_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/device.service */ 998);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);






let BatteryStatusComponent = class BatteryStatusComponent {
  constructor(deviceService, authService) {
    this.deviceService = deviceService;
    this.authService = authService;
    this.devices = [];
    this.isLoading = true;
    this.averageBattery = 0;
    this.criticalCount = 0;
    this.lowCount = 0;
    this.goodCount = 0;
  }
  ngOnInit() {
    this.loadBatteryStatus();
  }
  loadBatteryStatus() {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.deviceService.getDevicesByUserId(userId).subscribe({
      next: devices => {
        this.devices = devices;
        this.calculateStats();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
  calculateStats() {
    if (this.devices.length === 0) return;
    const total = this.devices.reduce((sum, d) => sum + d.batteryLevel, 0);
    this.averageBattery = total / this.devices.length;
    this.criticalCount = this.devices.filter(d => d.batteryLevel < 15).length;
    this.lowCount = this.devices.filter(d => d.batteryLevel >= 15 && d.batteryLevel < 50).length;
    this.goodCount = this.devices.filter(d => d.batteryLevel >= 50).length;
  }
  getBatteryClass(level) {
    if (level < 15) return 'critical';
    if (level < 50) return 'low';
    return 'good';
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_2__.DeviceService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__.KeycloakAuthService
    }];
  }
};
BatteryStatusComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
  selector: 'app-battery-status',
  template: _battery_status_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_battery_status_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], BatteryStatusComponent);


/***/ }),

/***/ 132:
/*!**************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/location-map/location-map.component.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LocationMapComponent: () => (/* binding */ LocationMapComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _location_map_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./location-map.component.html?ngResource */ 5956);
/* harmony import */ var _location_map_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./location-map.component.scss?ngResource */ 6042);
/* harmony import */ var _location_map_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_location_map_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! leaflet */ 7381);
/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(leaflet__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/location.service */ 3415);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/device.service */ 998);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);








let LocationMapComponent = class LocationMapComponent {
  constructor(locationService, deviceService, authService) {
    this.locationService = locationService;
    this.deviceService = deviceService;
    this.authService = authService;
    this.map = null;
    this.markers = [];
    this.devices = [];
    this.locations = [];
    this.isLoading = true;
    this.center = [33.5731, -7.5898]; // Casablanca
    this.zoom = 12;
  }
  ngOnInit() {
    this.loadData();
  }
  ngAfterViewInit() {
    this.initMap();
  }
  ngOnDestroy() {
    if (this.map) {
      this.map.remove();
    }
  }
  initMap() {
    this.map = leaflet__WEBPACK_IMPORTED_MODULE_2__.map('location-map').setView(this.center, this.zoom);
    leaflet__WEBPACK_IMPORTED_MODULE_2__.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(this.map);
  }
  loadData() {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.deviceService.getDevicesByUserId(userId).subscribe({
      next: devices => {
        this.devices = devices;
        this.loadLatestLocations();
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
  loadLatestLocations() {
    const promises = this.devices.map(device => this.locationService.getLastLocation(device.id).toPromise());
    Promise.all(promises).then(locations => {
      this.locations = locations.filter(l => l !== null);
      this.updateMarkers();
      this.isLoading = false;
    }).catch(() => {
      this.isLoading = false;
    });
  }
  updateMarkers() {
    if (!this.map) return;
    // Supprimer les anciens marqueurs
    this.markers.forEach(marker => marker.remove());
    this.markers = [];
    // Ajouter les nouveaux marqueurs
    this.locations.forEach(location => {
      const device = this.devices.find(d => d.id === location.deviceId);
      const popupContent = `
        <div class="map-popup">
          <strong>${device?.name || 'Appareil inconnu'}</strong><br>
          📍 ${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}<br>
          🔋 ${device?.batteryLevel || 0}%<br>
          📡 ${this.getGpsSignalIcon(device?.gpsSignal || 'NONE')}<br>
          🕐 ${new Date(location.timestamp).toLocaleString()}
        </div>
      `;
      const marker = leaflet__WEBPACK_IMPORTED_MODULE_2__.marker([location.latitude, location.longitude]).bindPopup(popupContent).addTo(this.map);
      this.markers.push(marker);
    });
    // Ajuster la vue pour voir tous les marqueurs
    if (this.markers.length > 0 && this.map) {
      const group = leaflet__WEBPACK_IMPORTED_MODULE_2__.featureGroup(this.markers);
      this.map.fitBounds(group.getBounds().pad(0.1));
    }
  }
  getGpsSignalIcon(signal) {
    switch (signal) {
      case 'STRONG':
        return '🟢 Fort';
      case 'GOOD':
        return '🟡 Bon';
      case 'WEAK':
        return '🟠 Faible';
      default:
        return '🔴 Aucun';
    }
  }
  refreshMap() {
    this.isLoading = true;
    this.loadLatestLocations();
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_3__.LocationService
    }, {
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_4__.DeviceService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_5__.KeycloakAuthService
    }];
  }
};
LocationMapComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-location-map',
  template: _location_map_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_location_map_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], LocationMapComponent);


/***/ }),

/***/ 1822:
/*!****************************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/notifications-panel/notifications-panel.component.ts ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationsPanelComponent: () => (/* binding */ NotificationsPanelComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _notifications_panel_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notifications-panel.component.html?ngResource */ 8774);
/* harmony import */ var _notifications_panel_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notifications-panel.component.scss?ngResource */ 2788);
/* harmony import */ var _notifications_panel_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_notifications_panel_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_notification_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/notification.service */ 5567);






let NotificationsPanelComponent = class NotificationsPanelComponent {
  constructor(notificationService, router) {
    this.notificationService = notificationService;
    this.router = router;
    this.notifications = [];
    this.isLoading = true;
    this.subscriptions = [];
  }
  ngOnInit() {
    this.loadNotifications();
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  loadNotifications() {
    this.subscriptions.push(this.notificationService.getUnreadNotifications().subscribe({
      next: notifications => {
        this.notifications = notifications.slice(0, 5);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    }));
  }
  markAsRead(id, event) {
    event.stopPropagation();
    this.subscriptions.push(this.notificationService.markAsRead(id).subscribe({
      next: () => {
        this.notifications = this.notifications.filter(n => n.id !== id);
      }
    }));
  }
  markAllAsRead() {
    this.subscriptions.push(this.notificationService.markAllAsRead().subscribe({
      next: () => {
        this.notifications = [];
      }
    }));
  }
  viewNotification(id) {
    this.router.navigate(['/notifications/detail', id]);
  }
  viewAll() {
    this.router.navigate(['/notifications']);
  }
  getTypeIcon(type) {
    const icons = {
      INFO: 'ℹ️',
      WARNING: '⚠️',
      ALERT: '🚨',
      LOW_BATTERY: '🔋',
      PHONE_OFF: '📱',
      OUT_OF_CIRCLE: '🌍',
      ENTER_ZONE: '📍',
      EXIT_ZONE: '🚪',
      SPEED_ALERT: '🏎️'
    };
    return icons[type] || '📢';
  }
  getTypeClass(type) {
    const classes = {
      INFO: 'info',
      WARNING: 'warning',
      ALERT: 'alert',
      LOW_BATTERY: 'low-battery',
      PHONE_OFF: 'phone-off',
      OUT_OF_CIRCLE: 'out-circle',
      ENTER_ZONE: 'enter',
      EXIT_ZONE: 'exit',
      SPEED_ALERT: 'speed'
    };
    return classes[type] || 'info';
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_notification_service__WEBPACK_IMPORTED_MODULE_2__.NotificationService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_3__.Router
    }];
  }
};
NotificationsPanelComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
  selector: 'app-notifications-panel',
  template: _notifications_panel_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_notifications_panel_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], NotificationsPanelComponent);


/***/ }),

/***/ 6206:
/*!******************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/recent-devices/recent-devices.component.ts ***!
  \******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RecentDevicesComponent: () => (/* binding */ RecentDevicesComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _recent_devices_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./recent-devices.component.html?ngResource */ 3614);
/* harmony import */ var _recent_devices_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./recent-devices.component.scss?ngResource */ 6248);
/* harmony import */ var _recent_devices_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_recent_devices_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/device.service */ 998);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);







let RecentDevicesComponent = class RecentDevicesComponent {
  constructor(deviceService, authService, router) {
    this.deviceService = deviceService;
    this.authService = authService;
    this.router = router;
    this.devices = [];
    this.isLoading = true;
  }
  ngOnInit() {
    this.loadRecentDevices();
  }
  loadRecentDevices() {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.deviceService.getDevicesByUserId(userId).subscribe({
      next: devices => {
        this.devices = devices.slice(0, 5);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
  viewDevice(id) {
    this.router.navigate(['/devices/detail', id]);
  }
  getStatusIcon(online) {
    return online ? '🟢' : '🔴';
  }
  getBatteryColor(level) {
    if (level >= 70) return '#10b981';
    if (level >= 30) return '#f59e0b';
    return '#ef4444';
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_2__.DeviceService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__.KeycloakAuthService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router
    }];
  }
};
RecentDevicesComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
  selector: 'app-recent-devices',
  template: _recent_devices_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_recent_devices_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], RecentDevicesComponent);


/***/ }),

/***/ 7632:
/*!**********************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/recent-locations/recent-locations.component.ts ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RecentLocationsComponent: () => (/* binding */ RecentLocationsComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _recent_locations_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./recent-locations.component.html?ngResource */ 5112);
/* harmony import */ var _recent_locations_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./recent-locations.component.scss?ngResource */ 1014);
/* harmony import */ var _recent_locations_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_recent_locations_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/location.service */ 3415);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/device.service */ 998);








let RecentLocationsComponent = class RecentLocationsComponent {
  constructor(locationService, deviceService, authService, router) {
    this.locationService = locationService;
    this.deviceService = deviceService;
    this.authService = authService;
    this.router = router;
    this.locations = [];
    this.isLoading = true;
    this.devices = new Map();
  }
  ngOnInit() {
    this.loadRecentLocations();
  }
  loadRecentLocations() {
    this.locationService.getRecentLocations(60).subscribe({
      next: locations => {
        this.locations = locations.slice(0, 5);
        this.loadDevices();
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
  loadDevices() {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.deviceService.getDevicesByUserId(userId).subscribe({
      next: devices => {
        devices.forEach(device => {
          this.devices.set(device.id, device);
        });
        this.locations.forEach(location => {
          location.deviceName = this.devices.get(location.deviceId)?.name || 'Inconnu';
        });
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
  viewLocation(id) {
    this.router.navigate(['/locations/detail', id]);
  }
  formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleString();
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_2__.LocationService
    }, {
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_4__.DeviceService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__.KeycloakAuthService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
    }];
  }
};
RecentLocationsComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-recent-locations',
  template: _recent_locations_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_recent_locations_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], RecentLocationsComponent);


/***/ }),

/***/ 5236:
/*!**********************************************************************************!*\
  !*** ./src/app/features/dashboard/components/stats-card/stats-card.component.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StatsCardComponent: () => (/* binding */ StatsCardComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _stats_card_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./stats-card.component.html?ngResource */ 1316);
/* harmony import */ var _stats_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./stats-card.component.scss?ngResource */ 8258);
/* harmony import */ var _stats_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_stats_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);




let StatsCardComponent = class StatsCardComponent {
  constructor() {
    this.title = '';
    this.value = '';
    this.subValue = '';
    this.icon = '';
    this.color = 'blue';
    this.trendLabel = '';
  }
  static {
    this.propDecorators = {
      title: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      value: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      subValue: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      icon: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      color: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      trend: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      trendLabel: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }]
    };
  }
};
StatsCardComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-stats-card',
  template: _stats_card_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_stats_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], StatsCardComponent);


/***/ }),

/***/ 1626:
/*!***********************************************************!*\
  !*** ./src/app/features/dashboard/dashboard.component.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardComponent: () => (/* binding */ DashboardComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _dashboard_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dashboard.component.html?ngResource */ 9878);
/* harmony import */ var _dashboard_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dashboard.component.scss?ngResource */ 2254);
/* harmony import */ var _dashboard_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_dashboard_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _app_core_services_dashboard_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/dashboard.service */ 2348);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);






let DashboardComponent = class DashboardComponent {
  constructor(dashboardService, authService) {
    this.dashboardService = dashboardService;
    this.authService = authService;
    this.stats = null;
    this.isLoading = true;
    this.subscriptions = [];
    this.currentUserId = '';
    console.log('%c📊 DashboardComponent - CONSTRUCTEUR', 'color: #667eea; font-weight: bold');
    console.log('   Timestamp:', new Date().toLocaleTimeString());
  }
  ngOnInit() {
    console.log('%c📊 DashboardComponent - ngOnInit', 'color: #667eea; font-weight: bold');
    console.log('   ⏰ Début initialisation');
    const user = this.authService.getCurrentUser();
    this.currentUserId = user?.id || '';
    console.log('   👤 Utilisateur connecté:', user?.username || 'aucun');
    console.log('   🆔 User ID:', this.currentUserId);
    console.log('   🔑 Token présent:', !!this.authService.getAccessToken());
    console.log('   ✅ Authentifié:', this.authService.isAuthenticated());
    this.loadDashboardStats();
  }
  ngOnDestroy() {
    console.log('%c📊 DashboardComponent - ngOnDestroy', 'color: #667eea; font-weight: bold');
    console.log(`   Nettoyage de ${this.subscriptions.length} souscription(s)`);
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  loadDashboardStats() {
    const startTime = Date.now();
    console.log('%c📊 loadDashboardStats() - Début chargement', 'color: #667eea; font-weight: bold');
    console.log(`   👤 UserId: ${this.currentUserId}`);
    console.log(`   ⏰ Début: ${new Date().toLocaleTimeString()}`);
    this.isLoading = true;
    this.subscriptions.push(this.dashboardService.getDashboardStats(this.currentUserId).subscribe({
      next: stats => {
        const duration = Date.now() - startTime;
        console.log(`%c📊 loadDashboardStats() - SUCCÈS (${duration}ms)`, 'color: #10b981; font-weight: bold');
        console.log('   📈 Statistiques reçues:', {
          totalDevices: stats.totalDevices,
          activeDevices: stats.activeDevices,
          lowBatteryDevices: stats.lowBatteryDevices,
          averageBattery: stats.averageBattery,
          totalUsers: stats.totalUsers,
          usersWithNni: stats.usersWithNni,
          unreadNotifications: stats.unreadNotifications,
          urgentAlerts: stats.urgentAlerts,
          totalZones: stats.totalZones,
          totalLocations: stats.totalLocations,
          recentLocations: stats.recentLocations
        });
        this.stats = stats;
        this.isLoading = false;
        console.log('   ✅ Dashboard mis à jour');
      },
      error: err => {
        const duration = Date.now() - startTime;
        console.error(`%c📊 loadDashboardStats() - ERREUR (${duration}ms)`, 'color: #ef4444; font-weight: bold');
        console.error('   ❌ Erreur détaillée:', err);
        console.error('   Message:', err.message || 'Aucun message');
        this.isLoading = false;
        console.log('   ⚠️ Dashboard en mode erreur');
      }
    }));
  }
  refresh() {
    console.log('%c🔄 refresh() - Rafraîchissement manuel demandé', 'color: #f59e0b; font-weight: bold');
    this.loadDashboardStats();
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_dashboard_service__WEBPACK_IMPORTED_MODULE_2__.DashboardService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__.KeycloakAuthService
    }];
  }
};
DashboardComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
  selector: 'app-dashboard',
  template: _dashboard_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_dashboard_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], DashboardComponent);


/***/ }),

/***/ 2125:
/*!********************************************************!*\
  !*** ./src/app/features/dashboard/dashboard.module.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardModule: () => (/* binding */ DashboardModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _asymmetrik_ngx_leaflet__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @asymmetrik/ngx-leaflet */ 8355);
/* harmony import */ var _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @app/shared/shared.module */ 3887);
/* harmony import */ var _dashboard_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dashboard.component */ 1626);
/* harmony import */ var _components_stats_card_stats_card_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/stats-card/stats-card.component */ 5236);
/* harmony import */ var _components_recent_devices_recent_devices_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/recent-devices/recent-devices.component */ 6206);
/* harmony import */ var _components_recent_locations_recent_locations_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/recent-locations/recent-locations.component */ 7632);
/* harmony import */ var _components_notifications_panel_notifications_panel_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/notifications-panel/notifications-panel.component */ 1822);
/* harmony import */ var _components_battery_status_battery_status_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/battery-status/battery-status.component */ 9876);
/* harmony import */ var _components_location_map_location_map_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./components/location-map/location-map.component */ 132);














let DashboardModule = class DashboardModule {};
DashboardModule = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.NgModule)({
  declarations: [_dashboard_component__WEBPACK_IMPORTED_MODULE_1__.DashboardComponent, _components_stats_card_stats_card_component__WEBPACK_IMPORTED_MODULE_2__.StatsCardComponent, _components_recent_devices_recent_devices_component__WEBPACK_IMPORTED_MODULE_3__.RecentDevicesComponent, _components_recent_locations_recent_locations_component__WEBPACK_IMPORTED_MODULE_4__.RecentLocationsComponent, _components_notifications_panel_notifications_panel_component__WEBPACK_IMPORTED_MODULE_5__.NotificationsPanelComponent, _components_battery_status_battery_status_component__WEBPACK_IMPORTED_MODULE_6__.BatteryStatusComponent, _components_location_map_location_map_component__WEBPACK_IMPORTED_MODULE_7__.LocationMapComponent],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_10__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.ReactiveFormsModule, _asymmetrik_ngx_leaflet__WEBPACK_IMPORTED_MODULE_12__.LeafletModule, _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__.SharedModule, _angular_router__WEBPACK_IMPORTED_MODULE_13__.RouterModule.forChild([{
    path: '',
    component: _dashboard_component__WEBPACK_IMPORTED_MODULE_1__.DashboardComponent
  }])],
  exports: [_dashboard_component__WEBPACK_IMPORTED_MODULE_1__.DashboardComponent, _angular_router__WEBPACK_IMPORTED_MODULE_13__.RouterModule]
})], DashboardModule);


/***/ }),

/***/ 5195:
/*!**********************************************************************************!*\
  !*** ./src/app/features/devices/components/device-card/device-card.component.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DeviceCardComponent: () => (/* binding */ DeviceCardComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _device_card_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./device-card.component.html?ngResource */ 153);
/* harmony import */ var _device_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./device-card.component.scss?ngResource */ 3151);
/* harmony import */ var _device_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_device_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);




let DeviceCardComponent = class DeviceCardComponent {
  constructor() {
    this.view = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.edit = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.delete = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
  }
  onView() {
    this.view.emit(this.device.id);
  }
  onEdit(event) {
    event.stopPropagation();
    this.edit.emit(this.device.id);
  }
  onDelete(event) {
    event.stopPropagation();
    this.delete.emit(this.device.id);
  }
  getBatteryColor(level) {
    if (level >= 70) return '#10b981';
    if (level >= 30) return '#f59e0b';
    return '#ef4444';
  }
  getBatteryIcon(level) {
    if (level >= 90) return '🔋';
    if (level >= 50) return '🔋';
    if (level >= 20) return '🪫';
    return '⚠️';
  }
  getStatusIcon(online) {
    return online ? '🟢' : '🔴';
  }
  getStatusText(online) {
    return online ? 'En ligne' : 'Hors ligne';
  }
  getGpsSignalIcon(signal) {
    const icons = {
      'STRONG': '🟢',
      'GOOD': '🟡',
      'WEAK': '🟠',
      'NONE': '🔴'
    };
    return icons[signal] || '⚪';
  }
  static {
    this.propDecorators = {
      device: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      view: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      edit: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      delete: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }]
    };
  }
};
DeviceCardComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-device-card',
  template: _device_card_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_device_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], DeviceCardComponent);


/***/ }),

/***/ 1037:
/*!****************************************************************************************!*\
  !*** ./src/app/features/devices/components/device-filters/device-filters.component.ts ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DeviceFiltersComponent: () => (/* binding */ DeviceFiltersComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _device_filters_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./device-filters.component.html?ngResource */ 7851);
/* harmony import */ var _device_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./device-filters.component.scss?ngResource */ 2869);
/* harmony import */ var _device_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_device_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);




let DeviceFiltersComponent = class DeviceFiltersComponent {
  constructor() {
    this.searchTerm = '';
    this.filterOnline = null;
    this.filterLowBattery = null;
    this.searchChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.filterChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.reset = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
  }
  onSearch(event) {
    const value = event.target.value;
    this.searchChange.emit(value);
  }
  onFilterChange() {
    this.filterChange.emit();
  }
  onReset() {
    this.reset.emit();
  }
  getOnlineStatusLabel() {
    if (this.filterOnline === true) return 'En ligne';
    if (this.filterOnline === false) return 'Hors ligne';
    return 'Tous';
  }
  getBatteryLabel() {
    if (this.filterLowBattery === true) return 'Batterie faible';
    if (this.filterLowBattery === false) return 'Batterie OK';
    return 'Tous';
  }
  setOnlineFilter(value) {
    this.filterOnline = value;
    this.onFilterChange();
  }
  setBatteryFilter(value) {
    this.filterLowBattery = value;
    this.onFilterChange();
  }
  static {
    this.propDecorators = {
      searchTerm: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      filterOnline: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      filterLowBattery: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      searchChange: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      filterChange: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      reset: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }]
    };
  }
};
DeviceFiltersComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-device-filters',
  template: _device_filters_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_device_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], DeviceFiltersComponent);


/***/ }),

/***/ 2196:
/*!************************************************************!*\
  !*** ./src/app/features/devices/devices-routing.module.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DevicesRoutingModule: () => (/* binding */ DevicesRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _pages_device_list_device_list_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pages/device-list/device-list.component */ 2625);
/* harmony import */ var _pages_device_detail_device_detail_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pages/device-detail/device-detail.component */ 1525);
/* harmony import */ var _pages_device_form_device_form_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./pages/device-form/device-form.component */ 8821);
/* harmony import */ var _app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/guards/auth.guard */ 4978);
/* harmony import */ var _app_core_guards_role_guard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/guards/role.guard */ 400);








const routes = [{
  path: '',
  component: _pages_device_list_device_list_component__WEBPACK_IMPORTED_MODULE_0__.DeviceListComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__.AuthGuard]
}, {
  path: 'detail/:id',
  component: _pages_device_detail_device_detail_component__WEBPACK_IMPORTED_MODULE_1__.DeviceDetailComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__.AuthGuard]
}, {
  path: 'create',
  component: _pages_device_form_device_form_component__WEBPACK_IMPORTED_MODULE_2__.DeviceFormComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__.AuthGuard, _app_core_guards_role_guard__WEBPACK_IMPORTED_MODULE_4__.RoleGuard],
  data: {
    roles: ['ADMIN']
  }
}, {
  path: 'edit/:id',
  component: _pages_device_form_device_form_component__WEBPACK_IMPORTED_MODULE_2__.DeviceFormComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__.AuthGuard, _app_core_guards_role_guard__WEBPACK_IMPORTED_MODULE_4__.RoleGuard],
  data: {
    roles: ['ADMIN']
  }
}];
let DevicesRoutingModule = class DevicesRoutingModule {};
DevicesRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule]
})], DevicesRoutingModule);


/***/ }),

/***/ 5781:
/*!****************************************************!*\
  !*** ./src/app/features/devices/devices.module.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DevicesModule: () => (/* binding */ DevicesModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var ngx_pagination__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ngx-pagination */ 2423);
/* harmony import */ var _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @app/shared/shared.module */ 3887);
/* harmony import */ var _devices_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./devices-routing.module */ 2196);
/* harmony import */ var _pages_device_list_device_list_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./pages/device-list/device-list.component */ 2625);
/* harmony import */ var _pages_device_detail_device_detail_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./pages/device-detail/device-detail.component */ 1525);
/* harmony import */ var _pages_device_form_device_form_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./pages/device-form/device-form.component */ 8821);
/* harmony import */ var _components_device_card_device_card_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/device-card/device-card.component */ 5195);
/* harmony import */ var _components_device_filters_device_filters_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/device-filters/device-filters.component */ 1037);







// Pages



// Components


let DevicesModule = class DevicesModule {};
DevicesModule = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.NgModule)({
  declarations: [_pages_device_list_device_list_component__WEBPACK_IMPORTED_MODULE_2__.DeviceListComponent, _pages_device_detail_device_detail_component__WEBPACK_IMPORTED_MODULE_3__.DeviceDetailComponent, _pages_device_form_device_form_component__WEBPACK_IMPORTED_MODULE_4__.DeviceFormComponent, _components_device_card_device_card_component__WEBPACK_IMPORTED_MODULE_5__.DeviceCardComponent, _components_device_filters_device_filters_component__WEBPACK_IMPORTED_MODULE_6__.DeviceFiltersComponent],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_9__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormsModule, ngx_pagination__WEBPACK_IMPORTED_MODULE_11__.NgxPaginationModule, _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__.SharedModule, _devices_routing_module__WEBPACK_IMPORTED_MODULE_1__.DevicesRoutingModule]
})], DevicesModule);


/***/ }),

/***/ 1525:
/*!*********************************************************************************!*\
  !*** ./src/app/features/devices/pages/device-detail/device-detail.component.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DeviceDetailComponent: () => (/* binding */ DeviceDetailComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _device_detail_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./device-detail.component.html?ngResource */ 5791);
/* harmony import */ var _device_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./device-detail.component.scss?ngResource */ 2243);
/* harmony import */ var _device_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_device_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/device.service */ 998);
/* harmony import */ var _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/location.service */ 3415);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);








let DeviceDetailComponent = class DeviceDetailComponent {
  constructor(route, router, deviceService, locationService, loadingService) {
    this.route = route;
    this.router = router;
    this.deviceService = deviceService;
    this.locationService = locationService;
    this.loadingService = loadingService;
    this.device = null;
    this.locations = [];
    this.isLoading = true;
    this.subscriptions = [];
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadDevice(id);
      this.loadLocations(id);
    }
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  loadDevice(id) {
    this.subscriptions.push(this.deviceService.getDeviceById(id).subscribe({
      next: device => {
        this.device = device;
        this.isLoading = false;
      },
      error: error => {
        console.error('Error loading device:', error);
        this.loadingService.error('Appareil non trouvé');
        this.router.navigate(['/devices']);
      }
    }));
  }
  loadLocations(deviceId) {
    this.subscriptions.push(this.locationService.getLocationsByDeviceId(deviceId).subscribe({
      next: locations => {
        this.locations = locations.slice(0, 10);
      },
      error: error => {
        console.error('Error loading locations:', error);
      }
    }));
  }
  goBack() {
    this.router.navigate(['/devices']);
  }
  edit() {
    if (this.device) {
      this.router.navigate(['/devices/edit', this.device.id]);
    }
  }
  deleteDevice() {
    if (this.device && confirm('Êtes-vous sûr de vouloir supprimer cet appareil ?')) {
      this.subscriptions.push(this.deviceService.deleteDevice(this.device.id).subscribe({
        next: () => {
          this.loadingService.success('Appareil supprimé avec succès');
          this.router.navigate(['/devices']);
        },
        error: error => {
          console.error('Error deleting device:', error);
          this.loadingService.error('Erreur lors de la suppression');
        }
      }));
    }
  }
  getBatteryColor(level) {
    if (level >= 70) return '#10b981';
    if (level >= 30) return '#f59e0b';
    return '#ef4444';
  }
  getBatteryIcon(level) {
    if (level >= 90) return '🔋';
    if (level >= 50) return '🔋';
    if (level >= 20) return '🪫';
    return '⚠️';
  }
  getStatusIcon(online) {
    return online ? '🟢' : '🔴';
  }
  getStatusText(online) {
    return online ? 'En ligne' : 'Hors ligne';
  }
  getGpsSignalIcon(signal) {
    const icons = {
      'STRONG': '🟢',
      'GOOD': '🟡',
      'WEAK': '🟠',
      'NONE': '🔴'
    };
    return icons[signal] || '⚪';
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
    }, {
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_2__.DeviceService
    }, {
      type: _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_3__.LocationService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__.LoadingService
    }];
  }
};
DeviceDetailComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-device-detail',
  template: _device_detail_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_device_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], DeviceDetailComponent);


/***/ }),

/***/ 8821:
/*!*****************************************************************************!*\
  !*** ./src/app/features/devices/pages/device-form/device-form.component.ts ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DeviceFormComponent: () => (/* binding */ DeviceFormComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _device_form_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./device-form.component.html?ngResource */ 3063);
/* harmony import */ var _device_form_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./device-form.component.scss?ngResource */ 9595);
/* harmony import */ var _device_form_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_device_form_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/device.service */ 998);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);









let DeviceFormComponent = class DeviceFormComponent {
  constructor(fb, route, router, deviceService, authService, loadingService) {
    this.fb = fb;
    this.route = route;
    this.router = router;
    this.deviceService = deviceService;
    this.authService = authService;
    this.loadingService = loadingService;
    this.isEditMode = false;
    this.deviceId = null;
    this.isLoading = false;
    this.subscriptions = [];
  }
  ngOnInit() {
    this.initForm();
    this.checkEditMode();
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  initForm() {
    this.deviceForm = this.fb.group({
      name: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.minLength(3), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.maxLength(100)]],
      phoneReference: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.pattern(/^[A-Z0-9_-]+$/i)]],
      deviceModel: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.maxLength(100)],
      osVersion: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.maxLength(50)],
      appVersion: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.maxLength(50)]
    });
  }
  checkEditMode() {
    this.deviceId = this.route.snapshot.paramMap.get('id');
    if (this.deviceId) {
      this.isEditMode = true;
      this.loadDeviceData();
    }
  }
  loadDeviceData() {
    this.isLoading = true;
    this.subscriptions.push(this.deviceService.getDeviceById(this.deviceId).subscribe({
      next: device => {
        this.deviceForm.patchValue({
          name: device.name,
          phoneReference: device.phoneReference,
          deviceModel: device.deviceModel || '',
          osVersion: device.osVersion || '',
          appVersion: device.appVersion || ''
        });
        this.isLoading = false;
      },
      error: error => {
        console.error('Error loading device:', error);
        this.loadingService.error('Erreur lors du chargement des données');
        this.router.navigate(['/devices']);
      }
    }));
  }
  onSubmit() {
    if (this.deviceForm.invalid) {
      Object.keys(this.deviceForm.controls).forEach(key => {
        this.deviceForm.get(key)?.markAsTouched();
      });
      return;
    }
    this.isLoading = true;
    const formData = this.deviceForm.value;
    const userId = this.authService.getCurrentUser()?.id || '';
    if (this.isEditMode && this.deviceId) {
      this.updateDevice(this.deviceId, formData);
    } else {
      this.createDevice({
        ...formData,
        userId
      });
    }
  }
  createDevice(deviceData) {
    this.subscriptions.push(this.deviceService.createDevice(deviceData).subscribe({
      next: () => {
        this.loadingService.success('Appareil créé avec succès');
        this.router.navigate(['/devices']);
      },
      error: error => {
        console.error('Error creating device:', error);
        this.loadingService.error('Erreur lors de la création');
        this.isLoading = false;
      }
    }));
  }
  updateDevice(id, deviceData) {
    this.subscriptions.push(this.deviceService.updateDevice(id, deviceData).subscribe({
      next: () => {
        this.loadingService.success('Appareil mis à jour avec succès');
        this.router.navigate(['/devices']);
      },
      error: error => {
        console.error('Error updating device:', error);
        this.loadingService.error('Erreur lors de la mise à jour');
        this.isLoading = false;
      }
    }));
  }
  cancel() {
    this.router.navigate(['/devices']);
  }
  getControlError(controlName) {
    const control = this.deviceForm.get(controlName);
    if (control?.touched && control?.invalid) {
      if (control.errors?.['required']) return 'Ce champ est requis';
      if (control.errors?.['minlength']) return `Minimum ${control.errors['minlength'].requiredLength} caractères`;
      if (control.errors?.['maxlength']) return `Maximum ${control.errors['maxlength'].requiredLength} caractères`;
      if (control.errors?.['pattern']) return 'Format invalide';
    }
    return '';
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router
    }, {
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_2__.DeviceService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__.KeycloakAuthService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__.LoadingService
    }];
  }
};
DeviceFormComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
  selector: 'app-device-form',
  template: _device_form_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_device_form_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], DeviceFormComponent);


/***/ }),

/***/ 2625:
/*!*****************************************************************************!*\
  !*** ./src/app/features/devices/pages/device-list/device-list.component.ts ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DeviceListComponent: () => (/* binding */ DeviceListComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _device_list_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./device-list.component.html?ngResource */ 8531);
/* harmony import */ var _device_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./device-list.component.scss?ngResource */ 6359);
/* harmony import */ var _device_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_device_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/device.service */ 998);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);








let DeviceListComponent = class DeviceListComponent {
  constructor(deviceService, authService, loadingService, router) {
    this.deviceService = deviceService;
    this.authService = authService;
    this.loadingService = loadingService;
    this.router = router;
    this.devices = [];
    this.filteredDevices = [];
    this.isLoading = true;
    this.currentPage = 1;
    this.pageSize = 12;
    this.totalItems = 0;
    this.searchTerm = '';
    this.filterOnline = null;
    this.filterLowBattery = null;
    this.subscriptions = [];
  }
  ngOnInit() {
    this.loadDevices();
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  loadDevices() {
    this.isLoading = true;
    const userId = this.authService.getCurrentUser()?.id || '';
    this.subscriptions.push(this.deviceService.getDevicesByUserId(userId).subscribe({
      next: devices => {
        this.devices = devices;
        this.applyFilters();
        this.isLoading = false;
      },
      error: error => {
        console.error('Error loading devices:', error);
        this.loadingService.error('Erreur lors du chargement des appareils');
        this.isLoading = false;
      }
    }));
  }
  applyFilters() {
    this.filteredDevices = this.devices.filter(device => {
      let match = true;
      if (this.searchTerm) {
        match = match && device.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      }
      if (this.filterOnline !== null) {
        match = match && device.online === this.filterOnline;
      }
      if (this.filterLowBattery !== null) {
        match = match && device.batteryLevel < 20 === this.filterLowBattery;
      }
      return match;
    });
    this.totalItems = this.filteredDevices.length;
  }
  onSearch(term) {
    this.searchTerm = term;
    this.applyFilters();
  }
  onFilterChange() {
    this.applyFilters();
  }
  resetFilters() {
    this.searchTerm = '';
    this.filterOnline = null;
    this.filterLowBattery = null;
    this.applyFilters();
  }
  viewDevice(id) {
    this.router.navigate(['/devices/detail', id]);
  }
  editDevice(id) {
    this.router.navigate(['/devices/edit', id]);
  }
  deleteDevice(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet appareil ?')) {
      this.subscriptions.push(this.deviceService.deleteDevice(id).subscribe({
        next: () => {
          this.loadingService.success('Appareil supprimé avec succès');
          this.loadDevices();
        },
        error: error => {
          console.error('Error deleting device:', error);
          this.loadingService.error('Erreur lors de la suppression');
        }
      }));
    }
  }
  createDevice() {
    this.router.navigate(['/devices/create']);
  }
  onPageChange(page) {
    this.currentPage = page;
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_2__.DeviceService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__.KeycloakAuthService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__.LoadingService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
    }];
  }
};
DeviceListComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-device-list',
  template: _device_list_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_device_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], DeviceListComponent);


/***/ }),

/***/ 382:
/*!*******************************************************************************!*\
  !*** ./src/app/features/geofence/components/zone-card/zone-card.component.ts ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZoneCardComponent: () => (/* binding */ ZoneCardComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _zone_card_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./zone-card.component.html?ngResource */ 7966);
/* harmony import */ var _zone_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zone-card.component.scss?ngResource */ 1622);
/* harmony import */ var _zone_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_zone_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);




let ZoneCardComponent = class ZoneCardComponent {
  constructor() {
    this.view = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.edit = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.delete = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
  }
  onView() {
    this.view.emit(this.zone.id);
  }
  onEdit(event) {
    event.stopPropagation();
    this.edit.emit(this.zone.id);
  }
  onDelete(event) {
    event.stopPropagation();
    this.delete.emit(this.zone.id);
  }
  formatRadius(radius) {
    if (radius >= 1000) {
      return `${(radius / 1000).toFixed(1)} km`;
    }
    return `${radius} m`;
  }
  static {
    this.propDecorators = {
      zone: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      view: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      edit: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      delete: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }]
    };
  }
};
ZoneCardComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-zone-card',
  template: _zone_card_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_zone_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ZoneCardComponent);


/***/ }),

/***/ 8898:
/*!**************************************************************!*\
  !*** ./src/app/features/geofence/geofence-routing.module.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GeofenceRoutingModule: () => (/* binding */ GeofenceRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _pages_zone_list_zone_list_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pages/zone-list/zone-list.component */ 4814);
/* harmony import */ var _pages_zone_detail_zone_detail_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pages/zone-detail/zone-detail.component */ 3806);
/* harmony import */ var _pages_zone_form_zone_form_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./pages/zone-form/zone-form.component */ 4118);
/* harmony import */ var _pages_zone_map_zone_map_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./pages/zone-map/zone-map.component */ 334);
/* harmony import */ var _app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/guards/auth.guard */ 4978);
/* harmony import */ var _app_core_guards_role_guard__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @app/core/guards/role.guard */ 400);









const routes = [{
  path: '',
  component: _pages_zone_list_zone_list_component__WEBPACK_IMPORTED_MODULE_0__.ZoneListComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__.AuthGuard]
}, {
  path: 'map',
  component: _pages_zone_map_zone_map_component__WEBPACK_IMPORTED_MODULE_3__.ZoneMapComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__.AuthGuard]
}, {
  path: 'detail/:id',
  component: _pages_zone_detail_zone_detail_component__WEBPACK_IMPORTED_MODULE_1__.ZoneDetailComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__.AuthGuard]
}, {
  path: 'create',
  component: _pages_zone_form_zone_form_component__WEBPACK_IMPORTED_MODULE_2__.ZoneFormComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__.AuthGuard, _app_core_guards_role_guard__WEBPACK_IMPORTED_MODULE_5__.RoleGuard],
  data: {
    roles: ['ADMIN']
  }
}, {
  path: 'edit/:id',
  component: _pages_zone_form_zone_form_component__WEBPACK_IMPORTED_MODULE_2__.ZoneFormComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__.AuthGuard, _app_core_guards_role_guard__WEBPACK_IMPORTED_MODULE_5__.RoleGuard],
  data: {
    roles: ['ADMIN']
  }
}];
let GeofenceRoutingModule = class GeofenceRoutingModule {};
GeofenceRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_8__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_8__.RouterModule]
})], GeofenceRoutingModule);


/***/ }),

/***/ 8443:
/*!******************************************************!*\
  !*** ./src/app/features/geofence/geofence.module.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GeofenceModule: () => (/* binding */ GeofenceModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _asymmetrik_ngx_leaflet__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @asymmetrik/ngx-leaflet */ 8355);
/* harmony import */ var ngx_pagination__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ngx-pagination */ 2423);
/* harmony import */ var _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @app/shared/shared.module */ 3887);
/* harmony import */ var _geofence_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./geofence-routing.module */ 8898);
/* harmony import */ var _pages_zone_list_zone_list_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./pages/zone-list/zone-list.component */ 4814);
/* harmony import */ var _pages_zone_detail_zone_detail_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./pages/zone-detail/zone-detail.component */ 3806);
/* harmony import */ var _pages_zone_form_zone_form_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./pages/zone-form/zone-form.component */ 4118);
/* harmony import */ var _pages_zone_map_zone_map_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./pages/zone-map/zone-map.component */ 334);
/* harmony import */ var _components_zone_card_zone_card_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/zone-card/zone-card.component */ 382);








// Pages




// Components

let GeofenceModule = class GeofenceModule {};
GeofenceModule = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.NgModule)({
  declarations: [_pages_zone_list_zone_list_component__WEBPACK_IMPORTED_MODULE_2__.ZoneListComponent, _pages_zone_detail_zone_detail_component__WEBPACK_IMPORTED_MODULE_3__.ZoneDetailComponent, _pages_zone_form_zone_form_component__WEBPACK_IMPORTED_MODULE_4__.ZoneFormComponent, _pages_zone_map_zone_map_component__WEBPACK_IMPORTED_MODULE_5__.ZoneMapComponent, _components_zone_card_zone_card_component__WEBPACK_IMPORTED_MODULE_6__.ZoneCardComponent],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_9__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormsModule, _asymmetrik_ngx_leaflet__WEBPACK_IMPORTED_MODULE_11__.LeafletModule, ngx_pagination__WEBPACK_IMPORTED_MODULE_12__.NgxPaginationModule, _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__.SharedModule, _geofence_routing_module__WEBPACK_IMPORTED_MODULE_1__.GeofenceRoutingModule]
})], GeofenceModule);


/***/ }),

/***/ 3806:
/*!******************************************************************************!*\
  !*** ./src/app/features/geofence/pages/zone-detail/zone-detail.component.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZoneDetailComponent: () => (/* binding */ ZoneDetailComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _zone_detail_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./zone-detail.component.html?ngResource */ 7570);
/* harmony import */ var _zone_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zone-detail.component.scss?ngResource */ 7160);
/* harmony import */ var _zone_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_zone_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! leaflet */ 7381);
/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(leaflet__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _app_core_services_geofence_zone_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/geofence-zone.service */ 1059);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);








let ZoneDetailComponent = class ZoneDetailComponent {
  constructor(route, router, geofenceZoneService, loadingService) {
    this.route = route;
    this.router = router;
    this.geofenceZoneService = geofenceZoneService;
    this.loadingService = loadingService;
    this.zone = null;
    this.isLoading = true;
    this.subscriptions = [];
    this.map = null;
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadZone(id);
    }
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.map) {
      this.map.remove();
    }
  }
  loadZone(id) {
    this.subscriptions.push(this.geofenceZoneService.getZoneById(id).subscribe({
      next: zone => {
        this.zone = zone;
        this.isLoading = false;
        this.initMap();
      },
      error: error => {
        console.error('Error loading zone:', error);
        this.loadingService.error('Zone non trouvée');
        this.router.navigate(['/geofence']);
      }
    }));
  }
  initMap() {
    if (!this.zone) return;
    this.map = leaflet__WEBPACK_IMPORTED_MODULE_2__.map('zone-map').setView([this.zone.latitude, this.zone.longitude], 13);
    leaflet__WEBPACK_IMPORTED_MODULE_2__.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);
    // Ajouter un cercle pour la zone
    leaflet__WEBPACK_IMPORTED_MODULE_2__.circle([this.zone.latitude, this.zone.longitude], {
      color: '#667eea',
      fillColor: '#667eea',
      fillOpacity: 0.2,
      radius: this.zone.radiusMeters
    }).addTo(this.map).bindPopup(`
      <b>${this.zone.name}</b><br>
      Rayon: ${this.zone.radiusMeters}m
    `).openPopup();
    // Ajouter un marqueur au centre
    leaflet__WEBPACK_IMPORTED_MODULE_2__.marker([this.zone.latitude, this.zone.longitude]).addTo(this.map).bindPopup(`<b>${this.zone.name}</b><br>Centre de la zone`);
  }
  goBack() {
    this.router.navigate(['/geofence']);
  }
  edit() {
    if (this.zone) {
      this.router.navigate(['/geofence/edit', this.zone.id]);
    }
  }
  deleteZone() {
    if (this.zone && confirm('Êtes-vous sûr de vouloir supprimer cette zone ?')) {
      this.subscriptions.push(this.geofenceZoneService.deleteZone(this.zone.id).subscribe({
        next: () => {
          this.loadingService.success('Zone supprimée avec succès');
          this.router.navigate(['/geofence']);
        },
        error: error => {
          console.error('Error deleting zone:', error);
          this.loadingService.error('Erreur lors de la suppression');
        }
      }));
    }
  }
  formatRadius(radius) {
    if (radius >= 1000) {
      return `${(radius / 1000).toFixed(1)} km`;
    }
    return `${radius} m`;
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
    }, {
      type: _app_core_services_geofence_zone_service__WEBPACK_IMPORTED_MODULE_3__.GeofenceZoneService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__.LoadingService
    }];
  }
};
ZoneDetailComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-zone-detail',
  template: _zone_detail_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_zone_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ZoneDetailComponent);


/***/ }),

/***/ 4118:
/*!**************************************************************************!*\
  !*** ./src/app/features/geofence/pages/zone-form/zone-form.component.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZoneFormComponent: () => (/* binding */ ZoneFormComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _zone_form_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./zone-form.component.html?ngResource */ 7066);
/* harmony import */ var _zone_form_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zone-form.component.scss?ngResource */ 7320);
/* harmony import */ var _zone_form_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_zone_form_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_geofence_zone_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/geofence-zone.service */ 1059);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);









let ZoneFormComponent = class ZoneFormComponent {
  constructor(fb, route, router, geofenceZoneService, authService, loadingService) {
    this.fb = fb;
    this.route = route;
    this.router = router;
    this.geofenceZoneService = geofenceZoneService;
    this.authService = authService;
    this.loadingService = loadingService;
    this.isEditMode = false;
    this.zoneId = null;
    this.isLoading = false;
    this.subscriptions = [];
  }
  ngOnInit() {
    this.initForm();
    this.checkEditMode();
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  initForm() {
    this.zoneForm = this.fb.group({
      name: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.minLength(3), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.maxLength(100)]],
      latitude: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.min(-90), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.max(90)]],
      longitude: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.min(-180), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.max(180)]],
      radiusMeters: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.min(1), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.max(50000)]]
    });
  }
  checkEditMode() {
    this.zoneId = this.route.snapshot.paramMap.get('id');
    if (this.zoneId) {
      this.isEditMode = true;
      this.loadZoneData();
    }
  }
  loadZoneData() {
    this.isLoading = true;
    this.subscriptions.push(this.geofenceZoneService.getZoneById(this.zoneId).subscribe({
      next: zone => {
        this.zoneForm.patchValue({
          name: zone.name,
          latitude: zone.latitude,
          longitude: zone.longitude,
          radiusMeters: zone.radiusMeters
        });
        this.isLoading = false;
      },
      error: error => {
        console.error('Error loading zone:', error);
        this.loadingService.error('Erreur lors du chargement des données');
        this.router.navigate(['/geofence']);
      }
    }));
  }
  onSubmit() {
    if (this.zoneForm.invalid) {
      Object.keys(this.zoneForm.controls).forEach(key => {
        this.zoneForm.get(key)?.markAsTouched();
      });
      return;
    }
    this.isLoading = true;
    const formData = this.zoneForm.value;
    const userId = this.authService.getCurrentUser()?.id || '';
    if (this.isEditMode && this.zoneId) {
      this.updateZone(this.zoneId, formData);
    } else {
      this.createZone({
        ...formData,
        userId
      });
    }
  }
  createZone(zoneData) {
    this.subscriptions.push(this.geofenceZoneService.createZone(zoneData).subscribe({
      next: () => {
        this.loadingService.success('Zone créée avec succès');
        this.router.navigate(['/geofence']);
      },
      error: error => {
        console.error('Error creating zone:', error);
        this.loadingService.error('Erreur lors de la création');
        this.isLoading = false;
      }
    }));
  }
  updateZone(id, zoneData) {
    this.subscriptions.push(this.geofenceZoneService.updateZone(id, zoneData).subscribe({
      next: () => {
        this.loadingService.success('Zone mise à jour avec succès');
        this.router.navigate(['/geofence']);
      },
      error: error => {
        console.error('Error updating zone:', error);
        this.loadingService.error('Erreur lors de la mise à jour');
        this.isLoading = false;
      }
    }));
  }
  cancel() {
    this.router.navigate(['/geofence']);
  }
  getControlError(controlName) {
    const control = this.zoneForm.get(controlName);
    if (control?.touched && control?.invalid) {
      if (control.errors?.['required']) return 'Ce champ est requis';
      if (control.errors?.['min']) return `La valeur minimale est ${control.errors['min'].min}`;
      if (control.errors?.['max']) return `La valeur maximale est ${control.errors['max'].max}`;
      if (control.errors?.['minlength']) return `Minimum ${control.errors['minlength'].requiredLength} caractères`;
      if (control.errors?.['maxlength']) return `Maximum ${control.errors['maxlength'].requiredLength} caractères`;
    }
    return '';
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router
    }, {
      type: _app_core_services_geofence_zone_service__WEBPACK_IMPORTED_MODULE_2__.GeofenceZoneService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__.KeycloakAuthService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__.LoadingService
    }];
  }
};
ZoneFormComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
  selector: 'app-zone-form',
  template: _zone_form_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_zone_form_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ZoneFormComponent);


/***/ }),

/***/ 4814:
/*!**************************************************************************!*\
  !*** ./src/app/features/geofence/pages/zone-list/zone-list.component.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZoneListComponent: () => (/* binding */ ZoneListComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _zone_list_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./zone-list.component.html?ngResource */ 2074);
/* harmony import */ var _zone_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zone-list.component.scss?ngResource */ 2096);
/* harmony import */ var _zone_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_zone_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_geofence_zone_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/geofence-zone.service */ 1059);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);








let ZoneListComponent = class ZoneListComponent {
  constructor(geofenceZoneService, authService, loadingService, router) {
    this.geofenceZoneService = geofenceZoneService;
    this.authService = authService;
    this.loadingService = loadingService;
    this.router = router;
    this.zones = [];
    this.filteredZones = [];
    this.isLoading = true;
    this.currentPage = 1;
    this.pageSize = 9;
    this.totalItems = 0;
    this.searchTerm = '';
    this.sortBy = 'name';
    this.sortOrder = 'asc';
    this.subscriptions = [];
  }
  ngOnInit() {
    this.loadZones();
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  loadZones() {
    this.isLoading = true;
    const userId = this.authService.getCurrentUser()?.id || '';
    this.subscriptions.push(this.geofenceZoneService.getZonesByUserId(userId).subscribe({
      next: zones => {
        this.zones = zones;
        this.applyFilters();
        this.isLoading = false;
      },
      error: error => {
        console.error('Error loading zones:', error);
        this.loadingService.error('Erreur lors du chargement des zones');
        this.isLoading = false;
      }
    }));
  }
  applyFilters() {
    let filtered = [...this.zones];
    if (this.searchTerm) {
      filtered = filtered.filter(zone => zone.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
    }
    // CORRECTION: Utiliser des conditions explicites au lieu d'indexation dynamique
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (this.sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'radius':
          comparison = a.radiusMeters - b.radiusMeters;
          break;
        case 'createdAt':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
        default:
          comparison = 0;
      }
      return this.sortOrder === 'asc' ? comparison : -comparison;
    });
    this.filteredZones = filtered;
    this.totalItems = this.filteredZones.length;
  }
  onSearch(term) {
    this.searchTerm = term;
    this.applyFilters();
  }
  onSort(field) {
    if (this.sortBy === field) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = field;
      this.sortOrder = 'asc';
    }
    this.applyFilters();
  }
  viewZone(id) {
    this.router.navigate(['/geofence/detail', id]);
  }
  editZone(id) {
    this.router.navigate(['/geofence/edit', id]);
  }
  deleteZone(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette zone ?')) {
      this.subscriptions.push(this.geofenceZoneService.deleteZone(id).subscribe({
        next: () => {
          this.loadingService.success('Zone supprimée avec succès');
          this.loadZones();
        },
        error: error => {
          console.error('Error deleting zone:', error);
          this.loadingService.error('Erreur lors de la suppression');
        }
      }));
    }
  }
  createZone() {
    this.router.navigate(['/geofence/create']);
  }
  viewMap() {
    this.router.navigate(['/geofence/map']);
  }
  onPageChange(page) {
    this.currentPage = page;
  }
  getSortIcon(field) {
    if (this.sortBy !== field) return '↕️';
    return this.sortOrder === 'asc' ? '↑' : '↓';
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_geofence_zone_service__WEBPACK_IMPORTED_MODULE_2__.GeofenceZoneService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_3__.KeycloakAuthService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__.LoadingService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
    }];
  }
};
ZoneListComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-zone-list',
  template: _zone_list_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_zone_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ZoneListComponent);


/***/ }),

/***/ 334:
/*!************************************************************************!*\
  !*** ./src/app/features/geofence/pages/zone-map/zone-map.component.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ZoneMapComponent: () => (/* binding */ ZoneMapComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _zone_map_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./zone-map.component.html?ngResource */ 2906);
/* harmony import */ var _zone_map_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zone-map.component.scss?ngResource */ 7608);
/* harmony import */ var _zone_map_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_zone_map_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! leaflet */ 7381);
/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(leaflet__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _app_core_services_geofence_zone_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/geofence-zone.service */ 1059);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);









let ZoneMapComponent = class ZoneMapComponent {
  constructor(geofenceZoneService, authService, loadingService, router) {
    this.geofenceZoneService = geofenceZoneService;
    this.authService = authService;
    this.loadingService = loadingService;
    this.router = router;
    this.zones = [];
    this.isLoading = true;
    this.map = null;
    this.circles = [];
    this.markers = [];
    this.subscriptions = [];
    this.center = [33.5731, -7.5898]; // Casablanca
    this.zoom = 6;
  }
  ngOnInit() {
    this.loadZones();
  }
  ngAfterViewInit() {
    this.initMap();
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.map) {
      this.map.remove();
    }
  }
  initMap() {
    this.map = leaflet__WEBPACK_IMPORTED_MODULE_2__.map('zones-map').setView(this.center, this.zoom);
    leaflet__WEBPACK_IMPORTED_MODULE_2__.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);
  }
  loadZones() {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.subscriptions.push(this.geofenceZoneService.getZonesByUserId(userId).subscribe({
      next: zones => {
        this.zones = zones;
        this.isLoading = false;
        this.updateMap();
      },
      error: error => {
        console.error('Error loading zones:', error);
        this.loadingService.error('Erreur lors du chargement des zones');
        this.isLoading = false;
      }
    }));
  }
  updateMap() {
    if (!this.map) return;
    this.circles.forEach(circle => circle.remove());
    this.markers.forEach(marker => marker.remove());
    this.circles = [];
    this.markers = [];
    // CORRECTION: Créer un tableau de points pour les bounds
    const latLngs = [];
    this.zones.forEach(zone => {
      const center = leaflet__WEBPACK_IMPORTED_MODULE_2__.latLng(zone.latitude, zone.longitude);
      latLngs.push(center);
      const circle = leaflet__WEBPACK_IMPORTED_MODULE_2__.circle(center, {
        color: '#667eea',
        fillColor: '#667eea',
        fillOpacity: 0.2,
        radius: zone.radiusMeters
      }).addTo(this.map);
      circle.bindPopup(`
        <b>${zone.name}</b><br>
        📍 ${zone.latitude}, ${zone.longitude}<br>
        📏 Rayon: ${zone.radiusMeters}m<br>
        <button onclick="window.location.href='/geofence/detail/${zone.id}'">Voir détails</button>
      `);
      this.circles.push(circle);
      const marker = leaflet__WEBPACK_IMPORTED_MODULE_2__.marker(center).addTo(this.map);
      marker.bindPopup(`<b>${zone.name}</b><br>Centre de la zone`);
      this.markers.push(marker);
    });
    // CORRECTION: Passer les coordonnées à latLngBounds
    if (latLngs.length > 0) {
      const bounds = leaflet__WEBPACK_IMPORTED_MODULE_2__.latLngBounds(latLngs);
      this.map.fitBounds(bounds.pad(0.1));
    } else {
      this.map.setView(this.center, this.zoom);
    }
  }
  refreshMap() {
    this.loadZones();
  }
  goBack() {
    this.router.navigate(['/geofence']);
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_geofence_zone_service__WEBPACK_IMPORTED_MODULE_3__.GeofenceZoneService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_4__.KeycloakAuthService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_5__.LoadingService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router
    }];
  }
};
ZoneMapComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
  selector: 'app-zone-map',
  template: _zone_map_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_zone_map_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ZoneMapComponent);


/***/ }),

/***/ 3262:
/*!**********************************************************************************************!*\
  !*** ./src/app/features/locations/components/location-filters/location-filters.component.ts ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LocationFiltersComponent: () => (/* binding */ LocationFiltersComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _location_filters_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./location-filters.component.html?ngResource */ 8106);
/* harmony import */ var _location_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./location-filters.component.scss?ngResource */ 7508);
/* harmony import */ var _location_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_location_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);




let LocationFiltersComponent = class LocationFiltersComponent {
  constructor() {
    this.searchTerm = '';
    this.selectedDeviceId = null;
    this.startDate = '';
    this.endDate = '';
    this.devices = [];
    this.searchChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.deviceChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.startDateChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.endDateChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.reset = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
  }
  onSearch(event) {
    const value = event.target.value;
    this.searchChange.emit(value);
  }
  onDeviceChange(event) {
    const value = event.target.value;
    this.deviceChange.emit(value);
  }
  onStartDateChange(event) {
    const value = event.target.value;
    this.startDateChange.emit(value);
  }
  onEndDateChange(event) {
    const value = event.target.value;
    this.endDateChange.emit(value);
  }
  onReset() {
    this.reset.emit();
  }
  static {
    this.propDecorators = {
      searchTerm: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      selectedDeviceId: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      startDate: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      endDate: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      devices: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      searchChange: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      deviceChange: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      startDateChange: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      endDateChange: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      reset: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }]
    };
  }
};
LocationFiltersComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-location-filters',
  template: _location_filters_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_location_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], LocationFiltersComponent);


/***/ }),

/***/ 946:
/*!************************************************************************************************!*\
  !*** ./src/app/features/locations/components/location-timeline/location-timeline.component.ts ***!
  \************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LocationTimelineComponent: () => (/* binding */ LocationTimelineComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _location_timeline_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./location-timeline.component.html?ngResource */ 1726);
/* harmony import */ var _location_timeline_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./location-timeline.component.scss?ngResource */ 6520);
/* harmony import */ var _location_timeline_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_location_timeline_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);




let LocationTimelineComponent = class LocationTimelineComponent {
  constructor() {
    this.locations = [];
    this.groupedLocations = new Map();
    this.dateGroups = [];
  }
  ngOnInit() {
    this.groupLocationsByDate();
  }
  groupLocationsByDate() {
    this.groupedLocations.clear();
    this.locations.forEach(location => {
      const date = new Date(location.timestamp).toLocaleDateString();
      if (!this.groupedLocations.has(date)) {
        this.groupedLocations.set(date, []);
      }
      this.groupedLocations.get(date).push(location);
    });
    this.dateGroups = Array.from(this.groupedLocations.keys()).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  }
  formatTime(dateStr) {
    return new Date(dateStr).toLocaleTimeString();
  }
  formatCoords(lat, lng) {
    return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  }
  static {
    this.propDecorators = {
      locations: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }]
    };
  }
};
LocationTimelineComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-location-timeline',
  template: _location_timeline_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_location_timeline_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], LocationTimelineComponent);


/***/ }),

/***/ 9448:
/*!****************************************************************!*\
  !*** ./src/app/features/locations/locations-routing.module.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LocationsRoutingModule: () => (/* binding */ LocationsRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _pages_location_list_location_list_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pages/location-list/location-list.component */ 1846);
/* harmony import */ var _pages_location_map_location_map_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pages/location-map/location-map.component */ 2356);
/* harmony import */ var _pages_location_detail_location_detail_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./pages/location-detail/location-detail.component */ 8286);
/* harmony import */ var _pages_location_track_location_track_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./pages/location-track/location-track.component */ 8414);
/* harmony import */ var _app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/guards/auth.guard */ 4978);








const routes = [{
  path: '',
  component: _pages_location_list_location_list_component__WEBPACK_IMPORTED_MODULE_0__.LocationListComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__.AuthGuard]
}, {
  path: 'map',
  component: _pages_location_map_location_map_component__WEBPACK_IMPORTED_MODULE_1__.LocationMapComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__.AuthGuard]
}, {
  path: 'track/:deviceId',
  component: _pages_location_track_location_track_component__WEBPACK_IMPORTED_MODULE_3__.LocationTrackComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__.AuthGuard]
}, {
  path: 'detail/:id',
  component: _pages_location_detail_location_detail_component__WEBPACK_IMPORTED_MODULE_2__.LocationDetailComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_4__.AuthGuard]
}];
let LocationsRoutingModule = class LocationsRoutingModule {};
LocationsRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule]
})], LocationsRoutingModule);


/***/ }),

/***/ 6345:
/*!********************************************************!*\
  !*** ./src/app/features/locations/locations.module.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LocationsModule: () => (/* binding */ LocationsModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _asymmetrik_ngx_leaflet__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @asymmetrik/ngx-leaflet */ 8355);
/* harmony import */ var ngx_pagination__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ngx-pagination */ 2423);
/* harmony import */ var _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @app/shared/shared.module */ 3887);
/* harmony import */ var _locations_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./locations-routing.module */ 9448);
/* harmony import */ var _pages_location_list_location_list_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./pages/location-list/location-list.component */ 1846);
/* harmony import */ var _pages_location_map_location_map_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./pages/location-map/location-map.component */ 2356);
/* harmony import */ var _pages_location_detail_location_detail_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./pages/location-detail/location-detail.component */ 8286);
/* harmony import */ var _pages_location_track_location_track_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./pages/location-track/location-track.component */ 8414);
/* harmony import */ var _components_location_filters_location_filters_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/location-filters/location-filters.component */ 3262);
/* harmony import */ var _components_location_timeline_location_timeline_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./components/location-timeline/location-timeline.component */ 946);















let LocationsModule = class LocationsModule {};
LocationsModule = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.NgModule)({
  declarations: [_pages_location_list_location_list_component__WEBPACK_IMPORTED_MODULE_2__.LocationListComponent, _pages_location_map_location_map_component__WEBPACK_IMPORTED_MODULE_3__.LocationMapComponent, _pages_location_detail_location_detail_component__WEBPACK_IMPORTED_MODULE_4__.LocationDetailComponent, _pages_location_track_location_track_component__WEBPACK_IMPORTED_MODULE_5__.LocationTrackComponent, _components_location_filters_location_filters_component__WEBPACK_IMPORTED_MODULE_6__.LocationFiltersComponent, _components_location_timeline_location_timeline_component__WEBPACK_IMPORTED_MODULE_7__.LocationTimelineComponent],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_10__.CommonModule, _angular_router__WEBPACK_IMPORTED_MODULE_11__.RouterModule, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_12__.FormsModule, _asymmetrik_ngx_leaflet__WEBPACK_IMPORTED_MODULE_13__.LeafletModule, ngx_pagination__WEBPACK_IMPORTED_MODULE_14__.NgxPaginationModule, _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__.SharedModule, _locations_routing_module__WEBPACK_IMPORTED_MODULE_1__.LocationsRoutingModule]
})], LocationsModule);


/***/ }),

/***/ 8286:
/*!***************************************************************************************!*\
  !*** ./src/app/features/locations/pages/location-detail/location-detail.component.ts ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LocationDetailComponent: () => (/* binding */ LocationDetailComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _location_detail_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./location-detail.component.html?ngResource */ 286);
/* harmony import */ var _location_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./location-detail.component.scss?ngResource */ 5218);
/* harmony import */ var _location_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_location_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! leaflet */ 7381);
/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(leaflet__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/location.service */ 3415);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/device.service */ 998);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);









let LocationDetailComponent = class LocationDetailComponent {
  constructor(route, router, locationService, deviceService, loadingService) {
    this.route = route;
    this.router = router;
    this.locationService = locationService;
    this.deviceService = deviceService;
    this.loadingService = loadingService;
    this.location = null;
    this.device = null;
    this.isLoading = true;
    this.subscriptions = [];
    this.map = null;
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadLocation(id);
    }
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.map) {
      this.map.remove();
    }
  }
  loadLocation(id) {
    this.subscriptions.push(this.locationService.getLocationById(id).subscribe({
      next: location => {
        this.location = location;
        this.loadDevice(location.deviceId);
        this.isLoading = false;
        this.initMap();
      },
      error: error => {
        console.error('Error loading location:', error);
        this.loadingService.error('Localisation non trouvée');
        this.router.navigate(['/locations']);
      }
    }));
  }
  loadDevice(deviceId) {
    this.subscriptions.push(this.deviceService.getDeviceById(deviceId).subscribe({
      next: device => {
        this.device = device;
      },
      error: error => {
        console.error('Error loading device:', error);
      }
    }));
  }
  initMap() {
    if (!this.location) return;
    this.map = leaflet__WEBPACK_IMPORTED_MODULE_2__.map('location-detail-map').setView([this.location.latitude, this.location.longitude], 15);
    leaflet__WEBPACK_IMPORTED_MODULE_2__.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);
    const popupContent = `
      <b>${this.device?.name || 'Appareil'}</b><br>
      📍 ${this.location.latitude}, ${this.location.longitude}<br>
      🕐 ${new Date(this.location.timestamp).toLocaleString()}
    `;
    leaflet__WEBPACK_IMPORTED_MODULE_2__.marker([this.location.latitude, this.location.longitude]).bindPopup(popupContent).addTo(this.map).openPopup();
  }
  goBack() {
    this.router.navigate(['/locations']);
  }
  formatDate(dateStr) {
    return new Date(dateStr).toLocaleString();
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router
    }, {
      type: _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_3__.LocationService
    }, {
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_4__.DeviceService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_5__.LoadingService
    }];
  }
};
LocationDetailComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
  selector: 'app-location-detail',
  template: _location_detail_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_location_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], LocationDetailComponent);


/***/ }),

/***/ 1846:
/*!***********************************************************************************!*\
  !*** ./src/app/features/locations/pages/location-list/location-list.component.ts ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LocationListComponent: () => (/* binding */ LocationListComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _location_list_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./location-list.component.html?ngResource */ 5854);
/* harmony import */ var _location_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./location-list.component.scss?ngResource */ 5850);
/* harmony import */ var _location_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_location_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/location.service */ 3415);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/device.service */ 998);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);









let LocationListComponent = class LocationListComponent {
  constructor(locationService, deviceService, authService, loadingService, router) {
    this.locationService = locationService;
    this.deviceService = deviceService;
    this.authService = authService;
    this.loadingService = loadingService;
    this.router = router;
    this.locations = [];
    this.filteredLocations = [];
    this.devices = new Map();
    this.isLoading = true;
    this.currentPage = 1;
    this.pageSize = 15;
    this.totalItems = 0;
    // Filters
    this.searchTerm = '';
    this.selectedDeviceId = null;
    this.startDate = '';
    this.endDate = '';
    this.subscriptions = [];
  }
  ngOnInit() {
    this.loadDevices();
    this.loadLocations();
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  loadDevices() {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.subscriptions.push(this.deviceService.getDevicesByUserId(userId).subscribe({
      next: devices => {
        devices.forEach(device => {
          this.devices.set(device.id, device);
        });
      },
      error: error => {
        console.error('Error loading devices:', error);
      }
    }));
  }
  loadLocations() {
    this.isLoading = true;
    let request;
    if (this.selectedDeviceId) {
      request = this.locationService.getLocationsByDeviceId(this.selectedDeviceId);
    } else {
      request = this.locationService.getRecentLocations(10080); // 7 jours
    }
    this.subscriptions.push(request.subscribe({
      next: locations => {
        this.locations = locations;
        this.applyFilters();
        this.isLoading = false;
      },
      error: error => {
        console.error('Error loading locations:', error);
        this.loadingService.error('Erreur lors du chargement des localisations');
        this.isLoading = false;
      }
    }));
  }
  applyFilters() {
    let filtered = [...this.locations];
    if (this.searchTerm) {
      filtered = filtered.filter(location => {
        const device = this.devices.get(location.deviceId);
        return device?.name.toLowerCase().includes(this.searchTerm.toLowerCase()) || location.deviceId.toLowerCase().includes(this.searchTerm.toLowerCase());
      });
    }
    if (this.startDate) {
      const start = new Date(this.startDate);
      filtered = filtered.filter(location => new Date(location.timestamp) >= start);
    }
    if (this.endDate) {
      const end = new Date(this.endDate);
      end.setHours(23, 59, 59);
      filtered = filtered.filter(location => new Date(location.timestamp) <= end);
    }
    filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    this.filteredLocations = filtered;
    this.totalItems = this.filteredLocations.length;
  }
  onSearch(term) {
    this.searchTerm = term;
    this.applyFilters();
  }
  onDeviceChange(deviceId) {
    this.selectedDeviceId = deviceId || null;
    this.loadLocations();
  }
  onDateChange() {
    this.applyFilters();
  }
  resetFilters() {
    this.searchTerm = '';
    this.selectedDeviceId = null;
    this.startDate = '';
    this.endDate = '';
    this.loadLocations();
  }
  viewLocation(id) {
    this.router.navigate(['/locations/detail', id]);
  }
  viewMap() {
    this.router.navigate(['/locations/map']);
  }
  onPageChange(page) {
    this.currentPage = page;
  }
  getDeviceName(deviceId) {
    return this.devices.get(deviceId)?.name || deviceId.slice(0, 8);
  }
  formatDate(dateStr) {
    return new Date(dateStr).toLocaleString();
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_2__.LocationService
    }, {
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_3__.DeviceService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_4__.KeycloakAuthService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_5__.LoadingService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router
    }];
  }
};
LocationListComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
  selector: 'app-location-list',
  template: _location_list_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_location_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], LocationListComponent);


/***/ }),

/***/ 2356:
/*!*********************************************************************************!*\
  !*** ./src/app/features/locations/pages/location-map/location-map.component.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LocationMapComponent: () => (/* binding */ LocationMapComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _location_map_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./location-map.component.html?ngResource */ 1412);
/* harmony import */ var _location_map_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./location-map.component.scss?ngResource */ 5912);
/* harmony import */ var _location_map_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_location_map_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! leaflet */ 7381);
/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(leaflet__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/location.service */ 3415);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/device.service */ 998);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);










let LocationMapComponent = class LocationMapComponent {
  constructor(locationService, deviceService, authService, loadingService, router, route) {
    this.locationService = locationService;
    this.deviceService = deviceService;
    this.authService = authService;
    this.loadingService = loadingService;
    this.router = router;
    this.route = route;
    this.locations = [];
    this.devices = new Map();
    this.isLoading = true;
    this.map = null;
    this.markers = [];
    this.polyline = null;
    this.subscriptions = [];
    this.center = [33.5731, -7.5898];
    this.zoom = 6;
    this.showTrajectory = false;
    this.selectedDeviceId = null;
  }
  ngOnInit() {
    this.selectedDeviceId = this.route.snapshot.queryParamMap.get('deviceId');
    this.loadDevices();
    this.loadLocations();
  }
  ngAfterViewInit() {
    this.initMap();
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.map) {
      this.map.remove();
    }
  }
  initMap() {
    this.map = leaflet__WEBPACK_IMPORTED_MODULE_2__.map('locations-map').setView(this.center, this.zoom);
    leaflet__WEBPACK_IMPORTED_MODULE_2__.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);
  }
  loadDevices() {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.subscriptions.push(this.deviceService.getDevicesByUserId(userId).subscribe({
      next: devices => {
        devices.forEach(device => {
          this.devices.set(device.id, device);
        });
      },
      error: error => {
        console.error('Error loading devices:', error);
      }
    }));
  }
  loadLocations() {
    this.isLoading = true;
    let request;
    if (this.selectedDeviceId) {
      request = this.locationService.getLocationsByDeviceId(this.selectedDeviceId);
    } else {
      request = this.locationService.getRecentLocations(10080);
    }
    this.subscriptions.push(request.subscribe({
      next: locations => {
        this.locations = locations;
        this.isLoading = false;
        this.updateMap();
      },
      error: error => {
        console.error('Error loading locations:', error);
        this.loadingService.error('Erreur lors du chargement des localisations');
        this.isLoading = false;
      }
    }));
  }
  updateMap() {
    if (!this.map) return;
    this.markers.forEach(marker => marker.remove());
    this.markers = [];
    if (this.polyline) {
      this.polyline.remove();
      this.polyline = null;
    }
    if (this.locations.length === 0) return;
    // CORRECTION: Créer un tableau de points pour les bounds
    const latLngs = [];
    const points = [];
    this.locations.forEach(location => {
      const point = leaflet__WEBPACK_IMPORTED_MODULE_2__.latLng(location.latitude, location.longitude);
      latLngs.push(point);
      points.push(point);
      const device = this.devices.get(location.deviceId);
      const popupContent = `
        <div class="map-popup">
          <strong>${device?.name || 'Appareil'}</strong><br>
          📍 ${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}<br>
          🕐 ${new Date(location.timestamp).toLocaleString()}
        </div>
      `;
      const marker = leaflet__WEBPACK_IMPORTED_MODULE_2__.marker(point).bindPopup(popupContent);
      marker.addTo(this.map);
      this.markers.push(marker);
    });
    if (this.showTrajectory && points.length > 1) {
      this.polyline = leaflet__WEBPACK_IMPORTED_MODULE_2__.polyline(points, {
        color: '#667eea',
        weight: 3,
        opacity: 0.7
      }).addTo(this.map);
    }
    // CORRECTION: Passer les coordonnées à latLngBounds
    if (latLngs.length > 0) {
      const bounds = leaflet__WEBPACK_IMPORTED_MODULE_2__.latLngBounds(latLngs);
      this.map.fitBounds(bounds.pad(0.1));
    }
  }
  // CORRECTION: Méthode avec typage correct
  onDeviceChange(value) {
    this.selectedDeviceId = value === 'null' ? null : value;
    this.loadLocations();
  }
  toggleTrajectory() {
    this.showTrajectory = !this.showTrajectory;
    this.updateMap();
  }
  refreshMap() {
    this.loadLocations();
  }
  goBack() {
    this.router.navigate(['/locations']);
  }
  getDevicesList() {
    return Array.from(this.devices.entries()).map(([id, device]) => ({
      id,
      name: device.name
    }));
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_3__.LocationService
    }, {
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_4__.DeviceService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_5__.KeycloakAuthService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_6__.LoadingService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.ActivatedRoute
    }];
  }
};
LocationMapComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
  selector: 'app-location-map',
  template: _location_map_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_location_map_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], LocationMapComponent);


/***/ }),

/***/ 8414:
/*!*************************************************************************************!*\
  !*** ./src/app/features/locations/pages/location-track/location-track.component.ts ***!
  \*************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LocationTrackComponent: () => (/* binding */ LocationTrackComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _location_track_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./location-track.component.html?ngResource */ 9982);
/* harmony import */ var _location_track_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./location-track.component.scss?ngResource */ 9338);
/* harmony import */ var _location_track_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_location_track_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! leaflet */ 7381);
/* harmony import */ var leaflet__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(leaflet__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/location.service */ 3415);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/device.service */ 998);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);
/* harmony import */ var chart_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! chart.js */ 6792);










let LocationTrackComponent = class LocationTrackComponent {
  constructor(route, router, locationService, deviceService, loadingService) {
    this.route = route;
    this.router = router;
    this.locationService = locationService;
    this.deviceService = deviceService;
    this.loadingService = loadingService;
    this.deviceId = null;
    this.device = null;
    this.locations = [];
    this.isLoading = true;
    this.totalDistance = 0;
    this.averageSpeed = 0;
    this.duration = 0;
    this.subscriptions = [];
    this.map = null;
    this.polyline = null;
    this.speedChart = null;
  }
  ngOnInit() {
    this.deviceId = this.route.snapshot.paramMap.get('deviceId');
    if (this.deviceId) {
      this.loadDevice();
      this.loadLocations();
    }
  }
  ngAfterViewInit() {
    this.initMap();
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.map) {
      this.map.remove();
    }
    if (this.speedChart) {
      this.speedChart.destroy();
    }
  }
  loadDevice() {
    this.subscriptions.push(this.deviceService.getDeviceById(this.deviceId).subscribe({
      next: device => {
        this.device = device;
      },
      error: error => {
        console.error('Error loading device:', error);
      }
    }));
  }
  loadLocations() {
    this.isLoading = true;
    this.subscriptions.push(this.locationService.getLocationsByDeviceId(this.deviceId).subscribe({
      next: locations => {
        this.locations = locations.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
        this.calculateStats();
        this.isLoading = false;
        this.updateMap();
        this.initChart();
      },
      error: error => {
        console.error('Error loading locations:', error);
        this.loadingService.error('Erreur lors du chargement des localisations');
        this.isLoading = false;
      }
    }));
  }
  calculateStats() {
    if (this.locations.length < 2) return;
    let distance = 0;
    for (let i = 1; i < this.locations.length; i++) {
      distance += this.calculateDistance(this.locations[i - 1].latitude, this.locations[i - 1].longitude, this.locations[i].latitude, this.locations[i].longitude);
    }
    this.totalDistance = distance;
    const startTime = new Date(this.locations[0].timestamp);
    const endTime = new Date(this.locations[this.locations.length - 1].timestamp);
    this.duration = (endTime.getTime() - startTime.getTime()) / 1000;
    this.averageSpeed = this.duration > 0 ? this.totalDistance / this.duration * 3.6 : 0;
  }
  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }
  initMap() {
    if (this.locations.length === 0) return;
    const center = {
      lat: this.locations[0].latitude,
      lng: this.locations[0].longitude
    };
    this.map = leaflet__WEBPACK_IMPORTED_MODULE_2__.map('track-map').setView([center.lat, center.lng], 13);
    leaflet__WEBPACK_IMPORTED_MODULE_2__.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);
  }
  updateMap() {
    if (!this.map || this.locations.length === 0) return;
    if (this.polyline) {
      this.polyline.remove();
    }
    // CORRECTION: Créer un tableau de points pour les bounds
    const latLngs = [];
    const points = [];
    this.locations.forEach(location => {
      const point = leaflet__WEBPACK_IMPORTED_MODULE_2__.latLng(location.latitude, location.longitude);
      latLngs.push(point);
      points.push(point);
      leaflet__WEBPACK_IMPORTED_MODULE_2__.marker(point).bindPopup(`
        <b>${this.device?.name}</b><br>
        🕐 ${new Date(location.timestamp).toLocaleString()}
      `).addTo(this.map);
    });
    this.polyline = leaflet__WEBPACK_IMPORTED_MODULE_2__.polyline(points, {
      color: '#667eea',
      weight: 3,
      opacity: 0.7
    }).addTo(this.map);
    // CORRECTION: Passer les coordonnées à latLngBounds
    if (latLngs.length > 0) {
      const bounds = leaflet__WEBPACK_IMPORTED_MODULE_2__.latLngBounds(latLngs);
      this.map.fitBounds(bounds.pad(0.1));
    }
  }
  initChart() {
    const ctx = document.getElementById('speedChart');
    if (!ctx) return;
    const speeds = [];
    const times = [];
    for (let i = 1; i < this.locations.length; i++) {
      const distance = this.calculateDistance(this.locations[i - 1].latitude, this.locations[i - 1].longitude, this.locations[i].latitude, this.locations[i].longitude);
      const timeDiff = (new Date(this.locations[i].timestamp).getTime() - new Date(this.locations[i - 1].timestamp).getTime()) / 1000;
      const speed = timeDiff > 0 ? distance / timeDiff * 3.6 : 0;
      speeds.push(speed);
      times.push(new Date(this.locations[i].timestamp).toLocaleTimeString());
    }
    this.speedChart = new chart_js__WEBPACK_IMPORTED_MODULE_6__.Chart(ctx, {
      type: 'line',
      data: {
        labels: times,
        datasets: [{
          label: 'Vitesse (km/h)',
          data: speeds,
          borderColor: '#667eea',
          backgroundColor: 'rgba(102, 126, 234, 0.1)',
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top'
          }
        }
      }
    });
  }
  formatDistance(meters) {
    if (meters >= 1000) {
      return `${(meters / 1000).toFixed(2)} km`;
    }
    return `${Math.round(meters)} m`;
  }
  formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds % 3600 / 60);
    const secs = Math.floor(seconds % 60);
    return `${hours}h ${minutes}m ${secs}s`;
  }
  goBack() {
    this.router.navigate(['/locations']);
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.ActivatedRoute
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router
    }, {
      type: _app_core_services_location_service__WEBPACK_IMPORTED_MODULE_3__.LocationService
    }, {
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_4__.DeviceService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_5__.LoadingService
    }];
  }
};
LocationTrackComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
  selector: 'app-location-track',
  template: _location_track_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_location_track_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], LocationTrackComponent);


/***/ }),

/***/ 6470:
/*!****************************************************************************************************!*\
  !*** ./src/app/features/notifications/components/notification-card/notification-card.component.ts ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationCardComponent: () => (/* binding */ NotificationCardComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _notification_card_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification-card.component.html?ngResource */ 4618);
/* harmony import */ var _notification_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notification-card.component.scss?ngResource */ 5964);
/* harmony import */ var _notification_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_notification_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);




let NotificationCardComponent = class NotificationCardComponent {
  constructor() {
    this.deviceNames = '';
    this.typeIcon = '';
    this.typeClass = '';
    this.view = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
  }
  onView() {
    this.view.emit(this.notification.id);
  }
  formatDate(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    if (diffMins < 1) return 'À l\'instant';
    if (diffMins < 60) return `Il y a ${diffMins} min`;
    if (diffHours < 24) return `Il y a ${diffHours} h`;
    return `Il y a ${diffDays} j`;
  }
  static {
    this.propDecorators = {
      notification: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      deviceNames: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      typeIcon: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      typeClass: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      view: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }]
    };
  }
};
NotificationCardComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-notification-card',
  template: _notification_card_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_notification_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], NotificationCardComponent);


/***/ }),

/***/ 5958:
/*!**********************************************************************************************************!*\
  !*** ./src/app/features/notifications/components/notification-filters/notification-filters.component.ts ***!
  \**********************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationFiltersComponent: () => (/* binding */ NotificationFiltersComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _notification_filters_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification-filters.component.html?ngResource */ 1098);
/* harmony import */ var _notification_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notification-filters.component.scss?ngResource */ 9764);
/* harmony import */ var _notification_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_notification_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);




let NotificationFiltersComponent = class NotificationFiltersComponent {
  constructor() {
    this.searchTerm = '';
    this.selectedType = null;
    this.selectedReadStatus = 'all';
    this.notificationTypes = [];
    this.devices = new Map();
    this.searchChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.typeChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.readStatusChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.reset = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
  }
  onSearch(event) {
    const value = event.target.value;
    this.searchChange.emit(value);
  }
  onTypeChange(event) {
    const value = event.target.value;
    this.typeChange.emit(value === '' ? null : value);
  }
  onReadStatusChange(event) {
    const value = event.target.value;
    this.readStatusChange.emit(value);
  }
  onReset() {
    this.reset.emit();
  }
  static {
    this.propDecorators = {
      searchTerm: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      selectedType: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      selectedReadStatus: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      notificationTypes: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      devices: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      searchChange: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      typeChange: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      readStatusChange: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      reset: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }]
    };
  }
};
NotificationFiltersComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-notification-filters',
  template: _notification_filters_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_notification_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], NotificationFiltersComponent);


/***/ }),

/***/ 3264:
/*!************************************************************************!*\
  !*** ./src/app/features/notifications/notifications-routing.module.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationsRoutingModule: () => (/* binding */ NotificationsRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _pages_notification_list_notification_list_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pages/notification-list/notification-list.component */ 2270);
/* harmony import */ var _pages_notification_detail_notification_detail_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pages/notification-detail/notification-detail.component */ 841);
/* harmony import */ var _app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/guards/auth.guard */ 4978);






const routes = [{
  path: '',
  component: _pages_notification_list_notification_list_component__WEBPACK_IMPORTED_MODULE_0__.NotificationListComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_2__.AuthGuard]
}, {
  path: 'detail/:id',
  component: _pages_notification_detail_notification_detail_component__WEBPACK_IMPORTED_MODULE_1__.NotificationDetailComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_2__.AuthGuard]
}];
let NotificationsRoutingModule = class NotificationsRoutingModule {};
NotificationsRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule]
})], NotificationsRoutingModule);


/***/ }),

/***/ 1201:
/*!****************************************************************!*\
  !*** ./src/app/features/notifications/notifications.module.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationsModule: () => (/* binding */ NotificationsModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var ngx_pagination__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ngx-pagination */ 2423);
/* harmony import */ var _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @app/shared/shared.module */ 3887);
/* harmony import */ var _notifications_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notifications-routing.module */ 3264);
/* harmony import */ var _pages_notification_list_notification_list_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./pages/notification-list/notification-list.component */ 2270);
/* harmony import */ var _pages_notification_detail_notification_detail_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./pages/notification-detail/notification-detail.component */ 841);
/* harmony import */ var _components_notification_card_notification_card_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/notification-card/notification-card.component */ 6470);
/* harmony import */ var _components_notification_filters_notification_filters_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/notification-filters/notification-filters.component */ 5958);







// Pages


// Components


let NotificationsModule = class NotificationsModule {};
NotificationsModule = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.NgModule)({
  declarations: [_pages_notification_list_notification_list_component__WEBPACK_IMPORTED_MODULE_2__.NotificationListComponent, _pages_notification_detail_notification_detail_component__WEBPACK_IMPORTED_MODULE_3__.NotificationDetailComponent, _components_notification_card_notification_card_component__WEBPACK_IMPORTED_MODULE_4__.NotificationCardComponent, _components_notification_filters_notification_filters_component__WEBPACK_IMPORTED_MODULE_5__.NotificationFiltersComponent],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_8__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormsModule, ngx_pagination__WEBPACK_IMPORTED_MODULE_10__.NgxPaginationModule, _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__.SharedModule, _notifications_routing_module__WEBPACK_IMPORTED_MODULE_1__.NotificationsRoutingModule]
})], NotificationsModule);


/***/ }),

/***/ 841:
/*!***************************************************************************************************!*\
  !*** ./src/app/features/notifications/pages/notification-detail/notification-detail.component.ts ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationDetailComponent: () => (/* binding */ NotificationDetailComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _notification_detail_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification-detail.component.html?ngResource */ 9294);
/* harmony import */ var _notification_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notification-detail.component.scss?ngResource */ 2202);
/* harmony import */ var _notification_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_notification_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_notification_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/notification.service */ 5567);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/device.service */ 998);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);








let NotificationDetailComponent = class NotificationDetailComponent {
  constructor(route, router, notificationService, deviceService, loadingService) {
    this.route = route;
    this.router = router;
    this.notificationService = notificationService;
    this.deviceService = deviceService;
    this.loadingService = loadingService;
    this.notification = null;
    this.devices = new Map();
    this.isLoading = true;
    this.subscriptions = [];
    this.notificationTypes = {
      'INFO': {
        label: 'Information',
        icon: 'ℹ️',
        class: 'info'
      },
      'WARNING': {
        label: 'Avertissement',
        icon: '⚠️',
        class: 'warning'
      },
      'ALERT': {
        label: 'Alerte',
        icon: '🚨',
        class: 'alert'
      },
      'LOW_BATTERY': {
        label: 'Batterie faible',
        icon: '🔋',
        class: 'low-battery'
      },
      'PHONE_OFF': {
        label: 'Téléphone éteint',
        icon: '📱',
        class: 'phone-off'
      },
      'OUT_OF_CIRCLE': {
        label: 'Hors zone',
        icon: '🌍',
        class: 'out-circle'
      },
      'ENTER_ZONE': {
        label: 'Entrée zone',
        icon: '📍',
        class: 'enter'
      },
      'EXIT_ZONE': {
        label: 'Sortie zone',
        icon: '🚪',
        class: 'exit'
      },
      'SPEED_ALERT': {
        label: 'Excès de vitesse',
        icon: '🏎️',
        class: 'speed'
      }
    };
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadNotification(id);
      this.loadDevices();
    }
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  loadNotification(id) {
    this.subscriptions.push(this.notificationService.getNotificationById(id).subscribe({
      next: notification => {
        this.notification = notification;
        if (!notification.read) {
          this.markAsRead(notification.id);
        }
        this.isLoading = false;
      },
      error: error => {
        console.error('Error loading notification:', error);
        this.loadingService.error('Notification non trouvée');
        this.router.navigate(['/notifications']);
      }
    }));
  }
  loadDevices() {
    this.subscriptions.push(this.deviceService.getAllDevices().subscribe({
      next: devices => {
        devices.forEach(device => {
          this.devices.set(device.id, device);
        });
      },
      error: error => {
        console.error('Error loading devices:', error);
      }
    }));
  }
  markAsRead(id) {
    this.subscriptions.push(this.notificationService.markAsRead(id).subscribe({
      next: () => {
        if (this.notification) {
          this.notification.read = true;
        }
      },
      error: error => {
        console.error('Error marking as read:', error);
      }
    }));
  }
  markAsUnread() {
    // Note: API might not support marking as unread
    this.loadingService.info('Cette fonctionnalité n\'est pas encore disponible');
  }
  goBack() {
    this.router.navigate(['/notifications']);
  }
  formatDate(dateStr) {
    return new Date(dateStr).toLocaleString();
  }
  getDeviceNames(deviceIds) {
    if (!deviceIds || deviceIds.length === 0) return 'Tous les appareils';
    return deviceIds.map(id => this.devices.get(id)?.name || id.slice(0, 8)).join(', ');
  }
  getTypeInfo() {
    if (!this.notification) return null;
    return this.notificationTypes[this.notification.type];
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
    }, {
      type: _app_core_services_notification_service__WEBPACK_IMPORTED_MODULE_2__.NotificationService
    }, {
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_3__.DeviceService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_4__.LoadingService
    }];
  }
};
NotificationDetailComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-notification-detail',
  template: _notification_detail_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_notification_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], NotificationDetailComponent);


/***/ }),

/***/ 2270:
/*!***********************************************************************************************!*\
  !*** ./src/app/features/notifications/pages/notification-list/notification-list.component.ts ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationListComponent: () => (/* binding */ NotificationListComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _notification_list_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./notification-list.component.html?ngResource */ 1774);
/* harmony import */ var _notification_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./notification-list.component.scss?ngResource */ 6706);
/* harmony import */ var _notification_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_notification_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_notification_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/notification.service */ 5567);
/* harmony import */ var _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/device.service */ 998);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);









let NotificationListComponent = class NotificationListComponent {
  constructor(notificationService, deviceService, authService, loadingService, router) {
    this.notificationService = notificationService;
    this.deviceService = deviceService;
    this.authService = authService;
    this.loadingService = loadingService;
    this.router = router;
    this.notifications = [];
    this.filteredNotifications = [];
    this.devices = new Map();
    this.isLoading = true;
    this.currentPage = 1;
    this.pageSize = 10;
    this.totalItems = 0;
    // Filters
    this.searchTerm = '';
    this.selectedType = null;
    this.selectedReadStatus = 'all';
    this.startDate = '';
    this.endDate = '';
    this.selectedDeviceId = null;
    this.notificationTypes = [{
      value: 'INFO',
      label: 'Information',
      icon: 'ℹ️'
    }, {
      value: 'WARNING',
      label: 'Avertissement',
      icon: '⚠️'
    }, {
      value: 'ALERT',
      label: 'Alerte',
      icon: '🚨'
    }, {
      value: 'LOW_BATTERY',
      label: 'Batterie faible',
      icon: '🔋'
    }, {
      value: 'PHONE_OFF',
      label: 'Téléphone éteint',
      icon: '📱'
    }, {
      value: 'OUT_OF_CIRCLE',
      label: 'Hors zone',
      icon: '🌍'
    }, {
      value: 'ENTER_ZONE',
      label: 'Entrée zone',
      icon: '📍'
    }, {
      value: 'EXIT_ZONE',
      label: 'Sortie zone',
      icon: '🚪'
    }, {
      value: 'SPEED_ALERT',
      label: 'Excès de vitesse',
      icon: '🏎️'
    }];
    this.subscriptions = [];
  }
  ngOnInit() {
    this.loadDevices();
    this.loadNotifications();
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  loadDevices() {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.subscriptions.push(this.deviceService.getDevicesByUserId(userId).subscribe({
      next: devices => {
        devices.forEach(device => {
          this.devices.set(device.id, device);
        });
      },
      error: error => {
        console.error('Error loading devices:', error);
      }
    }));
  }
  loadNotifications() {
    this.isLoading = true;
    let request;
    if (this.selectedReadStatus === 'unread') {
      request = this.notificationService.getUnreadNotifications();
    } else if (this.selectedReadStatus === 'read') {
      request = this.notificationService.getReadNotifications();
    } else {
      request = this.notificationService.getTop10RecentNotifications();
    }
    this.subscriptions.push(request.subscribe({
      next: notifications => {
        this.notifications = notifications;
        this.applyFilters();
        this.isLoading = false;
      },
      error: error => {
        console.error('Error loading notifications:', error);
        this.loadingService.error('Erreur lors du chargement des notifications');
        this.isLoading = false;
      }
    }));
  }
  applyFilters() {
    let filtered = [...this.notifications];
    if (this.searchTerm) {
      filtered = filtered.filter(notif => notif.message.toLowerCase().includes(this.searchTerm.toLowerCase()));
    }
    if (this.selectedType) {
      filtered = filtered.filter(notif => notif.type === this.selectedType);
    }
    if (this.selectedDeviceId) {
      filtered = filtered.filter(notif => notif.deviceIds?.includes(this.selectedDeviceId));
    }
    if (this.startDate) {
      const start = new Date(this.startDate);
      filtered = filtered.filter(notif => new Date(notif.createdAt) >= start);
    }
    if (this.endDate) {
      const end = new Date(this.endDate);
      end.setHours(23, 59, 59);
      filtered = filtered.filter(notif => new Date(notif.createdAt) <= end);
    }
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    this.filteredNotifications = filtered;
    this.totalItems = this.filteredNotifications.length;
  }
  onSearch(term) {
    this.searchTerm = term;
    this.applyFilters();
  }
  onTypeChange(type) {
    this.selectedType = type;
    this.applyFilters();
  }
  onReadStatusChange(status) {
    this.selectedReadStatus = status;
    this.loadNotifications();
  }
  onDeviceChange(deviceId) {
    this.selectedDeviceId = deviceId || null;
    this.applyFilters();
  }
  onDateChange() {
    this.applyFilters();
  }
  resetFilters() {
    this.searchTerm = '';
    this.selectedType = null;
    this.selectedReadStatus = 'all';
    this.startDate = '';
    this.endDate = '';
    this.selectedDeviceId = null;
    this.loadNotifications();
  }
  markAllAsRead() {
    this.subscriptions.push(this.notificationService.markAllAsRead().subscribe({
      next: () => {
        this.loadingService.success('Toutes les notifications ont été marquées comme lues');
        this.loadNotifications();
      },
      error: error => {
        console.error('Error marking all as read:', error);
        this.loadingService.error('Erreur lors du marquage');
      }
    }));
  }
  viewNotification(id) {
    this.router.navigate(['/notifications/detail', id]);
  }
  onPageChange(page) {
    this.currentPage = page;
  }
  getDeviceNames(deviceIds) {
    if (!deviceIds || deviceIds.length === 0) return 'Tous';
    return deviceIds.map(id => this.devices.get(id)?.name || id.slice(0, 8)).join(', ');
  }
  getTypeIcon(type) {
    const icons = {
      'INFO': 'ℹ️',
      'WARNING': '⚠️',
      'ALERT': '🚨',
      'LOW_BATTERY': '🔋',
      'PHONE_OFF': '📱',
      'OUT_OF_CIRCLE': '🌍',
      'ENTER_ZONE': '📍',
      'EXIT_ZONE': '🚪',
      'SPEED_ALERT': '🏎️'
    };
    return icons[type] || '📢';
  }
  getTypeClass(type) {
    const classes = {
      'INFO': 'info',
      'WARNING': 'warning',
      'ALERT': 'alert',
      'LOW_BATTERY': 'low-battery',
      'PHONE_OFF': 'phone-off',
      'OUT_OF_CIRCLE': 'out-circle',
      'ENTER_ZONE': 'enter',
      'EXIT_ZONE': 'exit',
      'SPEED_ALERT': 'speed'
    };
    return classes[type] || 'info';
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_notification_service__WEBPACK_IMPORTED_MODULE_2__.NotificationService
    }, {
      type: _app_core_services_device_service__WEBPACK_IMPORTED_MODULE_3__.DeviceService
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_4__.KeycloakAuthService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_5__.LoadingService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router
    }];
  }
};
NotificationListComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
  selector: 'app-notification-list',
  template: _notification_list_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_notification_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], NotificationListComponent);


/***/ }),

/***/ 6682:
/*!****************************************************************************!*\
  !*** ./src/app/features/users/components/user-card/user-card.component.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UserCardComponent: () => (/* binding */ UserCardComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _user_card_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./user-card.component.html?ngResource */ 822);
/* harmony import */ var _user_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./user-card.component.scss?ngResource */ 4312);
/* harmony import */ var _user_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_user_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);




let UserCardComponent = class UserCardComponent {
  constructor() {
    this.initials = '';
    this.view = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.edit = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.delete = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
  }
  onView() {
    this.view.emit(this.user.id);
  }
  onEdit(event) {
    event.stopPropagation();
    this.edit.emit(this.user.id);
  }
  onDelete(event) {
    event.stopPropagation();
    this.delete.emit(this.user.id);
  }
  getRoleBadgeClass(role) {
    const classes = {
      'ADMIN': 'admin',
      'PARENT': 'parent',
      'CHILD': 'child'
    };
    return classes[role] || 'default';
  }
  static {
    this.propDecorators = {
      user: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      initials: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      view: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      edit: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      delete: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }]
    };
  }
};
UserCardComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-user-card',
  template: _user_card_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_user_card_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], UserCardComponent);


/***/ }),

/***/ 2058:
/*!**********************************************************************************!*\
  !*** ./src/app/features/users/components/user-filters/user-filters.component.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UserFiltersComponent: () => (/* binding */ UserFiltersComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _user_filters_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./user-filters.component.html?ngResource */ 9846);
/* harmony import */ var _user_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./user-filters.component.scss?ngResource */ 7704);
/* harmony import */ var _user_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_user_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);




let UserFiltersComponent = class UserFiltersComponent {
  constructor() {
    this.searchTerm = '';
    this.selectedRole = null;
    this.filterByNni = null;
    this.availableRoles = [];
    this.searchChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.roleChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.nniFilterChange = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.reset = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
  }
  onSearch(event) {
    const value = event.target.value;
    this.searchChange.emit(value);
  }
  onRoleChange(event) {
    const value = event.target.value;
    this.roleChange.emit(value === '' ? null : value);
  }
  setNniFilter(value) {
    this.filterByNni = value;
    this.nniFilterChange.emit(value);
  }
  onReset() {
    this.reset.emit();
  }
  static {
    this.propDecorators = {
      searchTerm: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      selectedRole: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      filterByNni: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      availableRoles: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      searchChange: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      roleChange: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      nniFilterChange: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      reset: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }]
    };
  }
};
UserFiltersComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-user-filters',
  template: _user_filters_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_user_filters_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], UserFiltersComponent);


/***/ }),

/***/ 5269:
/*!***************************************************************************!*\
  !*** ./src/app/features/users/pages/user-detail/user-detail.component.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UserDetailComponent: () => (/* binding */ UserDetailComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _user_detail_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./user-detail.component.html?ngResource */ 1538);
/* harmony import */ var _user_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./user-detail.component.scss?ngResource */ 9894);
/* harmony import */ var _user_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_user_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_user_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/user.service */ 3443);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);







let UserDetailComponent = class UserDetailComponent {
  constructor(route, router, userService, loadingService) {
    this.route = route;
    this.router = router;
    this.userService = userService;
    this.loadingService = loadingService;
    this.user = null;
    this.isLoading = true;
    this.showResetPassword = false;
    this.newPassword = '';
    this.isTemporary = true;
    this.subscriptions = [];
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadUser(id);
    }
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  loadUser(id) {
    this.subscriptions.push(this.userService.getUserById(id).subscribe({
      next: user => {
        this.user = user;
        this.isLoading = false;
      },
      error: error => {
        console.error('Error loading user:', error);
        this.loadingService.error('Utilisateur non trouvé');
        this.router.navigate(['/users']);
      }
    }));
  }
  goBack() {
    this.router.navigate(['/users']);
  }
  edit() {
    if (this.user) {
      this.router.navigate(['/users/edit', this.user.id]);
    }
  }
  deleteUser() {
    if (this.user && confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ? Cette action est irréversible.')) {
      this.subscriptions.push(this.userService.deleteUser(this.user.id).subscribe({
        next: () => {
          this.loadingService.success('Utilisateur supprimé avec succès');
          this.router.navigate(['/users']);
        },
        error: error => {
          console.error('Error deleting user:', error);
          this.loadingService.error('Erreur lors de la suppression');
        }
      }));
    }
  }
  resetPassword() {
    if (!this.user) return;
    if (!this.newPassword || this.newPassword.length < 6) {
      this.loadingService.error('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }
    this.subscriptions.push(this.userService.resetPassword(this.user.id, this.newPassword, this.isTemporary).subscribe({
      next: () => {
        this.loadingService.success('Mot de passe réinitialisé avec succès');
        this.showResetPassword = false;
        this.newPassword = '';
      },
      error: error => {
        console.error('Error resetting password:', error);
        this.loadingService.error('Erreur lors de la réinitialisation');
      }
    }));
  }
  toggleResetPassword() {
    this.showResetPassword = !this.showResetPassword;
    this.newPassword = '';
  }
  formatDate(timestamp) {
    return new Date(timestamp).toLocaleString();
  }
  getRoleBadgeClass(role) {
    const classes = {
      'ADMIN': 'admin',
      'PARENT': 'parent',
      'CHILD': 'child'
    };
    return classes[role] || 'default';
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.ActivatedRoute
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router
    }, {
      type: _app_core_services_user_service__WEBPACK_IMPORTED_MODULE_2__.UserService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_3__.LoadingService
    }];
  }
};
UserDetailComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
  selector: 'app-user-detail',
  template: _user_detail_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_user_detail_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], UserDetailComponent);


/***/ }),

/***/ 2926:
/*!***********************************************************************!*\
  !*** ./src/app/features/users/pages/user-form/user-form.component.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UserFormComponent: () => (/* binding */ UserFormComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _user_form_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./user-form.component.html?ngResource */ 6942);
/* harmony import */ var _user_form_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./user-form.component.scss?ngResource */ 2498);
/* harmony import */ var _user_form_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_user_form_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_user_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/user.service */ 3443);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);








let UserFormComponent = class UserFormComponent {
  constructor(fb, route, router, userService, loadingService) {
    this.fb = fb;
    this.route = route;
    this.router = router;
    this.userService = userService;
    this.loadingService = loadingService;
    this.isEditMode = false;
    this.userId = null;
    this.isLoading = false;
    this.availableRoles = ['ADMIN', 'PARENT', 'CHILD'];
    this.subscriptions = [];
  }
  ngOnInit() {
    this.initForm();
    this.checkEditMode();
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  initForm() {
    this.userForm = this.fb.group({
      username: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.minLength(3), _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.maxLength(50)]],
      email: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.email]],
      firstName: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.maxLength(50)]],
      lastName: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.maxLength(50)]],
      password: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.minLength(6)]],
      nni: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.pattern(/^\d{10}$/)]],
      enabled: [true],
      roles: [[], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required]
    });
  }
  checkEditMode() {
    this.userId = this.route.snapshot.paramMap.get('id');
    if (this.userId) {
      this.isEditMode = true;
      this.userForm.get('password')?.clearValidators();
      this.loadUserData();
    } else {
      this.userForm.get('password')?.setValidators([_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.minLength(6)]);
    }
    this.userForm.get('password')?.updateValueAndValidity();
  }
  loadUserData() {
    this.isLoading = true;
    this.subscriptions.push(this.userService.getUserById(this.userId).subscribe({
      next: user => {
        this.userForm.patchValue({
          username: user.username,
          email: user.email,
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          nni: user.nni || '',
          enabled: user.enabled,
          roles: user.roles
        });
        this.isLoading = false;
      },
      error: error => {
        console.error('Error loading user:', error);
        this.loadingService.error('Erreur lors du chargement des données');
        this.router.navigate(['/users']);
      }
    }));
  }
  onSubmit() {
    if (this.userForm.invalid) {
      Object.keys(this.userForm.controls).forEach(key => {
        this.userForm.get(key)?.markAsTouched();
      });
      return;
    }
    this.isLoading = true;
    const formData = this.userForm.value;
    if (this.isEditMode && this.userId) {
      this.updateUser(this.userId, formData);
    } else {
      this.createUser(formData);
    }
  }
  createUser(userData) {
    this.subscriptions.push(this.userService.createUser(userData).subscribe({
      next: () => {
        this.loadingService.success('Utilisateur créé avec succès');
        this.router.navigate(['/users']);
      },
      error: error => {
        console.error('Error creating user:', error);
        this.loadingService.error('Erreur lors de la création');
        this.isLoading = false;
      }
    }));
  }
  updateUser(id, userData) {
    const updateData = {
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      enabled: userData.enabled,
      nni: userData.nni
    };
    this.subscriptions.push(this.userService.updateUser(id, updateData).subscribe({
      next: () => {
        this.loadingService.success('Utilisateur mis à jour avec succès');
        this.router.navigate(['/users']);
      },
      error: error => {
        console.error('Error updating user:', error);
        this.loadingService.error('Erreur lors de la mise à jour');
        this.isLoading = false;
      }
    }));
  }
  cancel() {
    this.router.navigate(['/users']);
  }
  toggleRole(role, event) {
    const checkbox = event.target;
    const currentRoles = this.userForm.get('roles')?.value || [];
    if (checkbox.checked) {
      if (!currentRoles.includes(role)) {
        this.userForm.patchValue({
          roles: [...currentRoles, role]
        });
      }
    } else {
      this.userForm.patchValue({
        roles: currentRoles.filter(r => r !== role)
      });
    }
  }
  isRoleSelected(role) {
    return (this.userForm.get('roles')?.value || []).includes(role);
  }
  getControlError(controlName) {
    const control = this.userForm.get(controlName);
    if (control?.touched && control?.invalid) {
      if (control.errors?.['required']) return 'Ce champ est requis';
      if (control.errors?.['email']) return 'Email invalide';
      if (control.errors?.['minlength']) return `Minimum ${control.errors['minlength'].requiredLength} caractères`;
      if (control.errors?.['maxlength']) return `Maximum ${control.errors['maxlength'].requiredLength} caractères`;
      if (control.errors?.['pattern']) return 'Le NNI doit contenir exactement 10 chiffres';
    }
    return '';
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
    }, {
      type: _app_core_services_user_service__WEBPACK_IMPORTED_MODULE_2__.UserService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_3__.LoadingService
    }];
  }
};
UserFormComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-user-form',
  template: _user_form_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_user_form_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], UserFormComponent);


/***/ }),

/***/ 1834:
/*!***********************************************************************!*\
  !*** ./src/app/features/users/pages/user-list/user-list.component.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UserListComponent: () => (/* binding */ UserListComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _user_list_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./user-list.component.html?ngResource */ 6962);
/* harmony import */ var _user_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./user-list.component.scss?ngResource */ 2870);
/* harmony import */ var _user_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_user_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_user_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/user.service */ 3443);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);







let UserListComponent = class UserListComponent {
  constructor(userService, loadingService, router) {
    this.userService = userService;
    this.loadingService = loadingService;
    this.router = router;
    this.users = [];
    this.filteredUsers = [];
    this.isLoading = true;
    this.currentPage = 1;
    this.pageSize = 12;
    this.totalItems = 0;
    // Filters
    this.searchTerm = '';
    this.selectedRole = null;
    this.filterByNni = null;
    this.availableRoles = ['ADMIN', 'PARENT', 'CHILD'];
    this.subscriptions = [];
  }
  ngOnInit() {
    this.loadUsers();
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  loadUsers() {
    this.isLoading = true;
    this.subscriptions.push(this.userService.getAllUsers().subscribe({
      next: users => {
        this.users = users;
        this.applyFilters();
        this.isLoading = false;
      },
      error: error => {
        console.error('Error loading users:', error);
        this.loadingService.error('Erreur lors du chargement des utilisateurs');
        this.isLoading = false;
      }
    }));
  }
  applyFilters() {
    let filtered = [...this.users];
    if (this.searchTerm) {
      filtered = filtered.filter(user => user.username.toLowerCase().includes(this.searchTerm.toLowerCase()) || user.email.toLowerCase().includes(this.searchTerm.toLowerCase()) || (user.firstName + ' ' + user.lastName).toLowerCase().includes(this.searchTerm.toLowerCase()));
    }
    if (this.selectedRole) {
      filtered = filtered.filter(user => user.roles.includes(this.selectedRole));
    }
    if (this.filterByNni !== null) {
      filtered = filtered.filter(user => this.filterByNni ? !!user.nni : !user.nni);
    }
    this.filteredUsers = filtered;
    this.totalItems = this.filteredUsers.length;
  }
  onSearch(term) {
    this.searchTerm = term;
    this.applyFilters();
  }
  onRoleChange(role) {
    this.selectedRole = role;
    this.applyFilters();
  }
  onNniFilterChange(value) {
    this.filterByNni = value;
    this.applyFilters();
  }
  resetFilters() {
    this.searchTerm = '';
    this.selectedRole = null;
    this.filterByNni = null;
    this.applyFilters();
  }
  viewUser(id) {
    this.router.navigate(['/users/detail', id]);
  }
  editUser(id) {
    this.router.navigate(['/users/edit', id]);
  }
  deleteUser(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ? Cette action est irréversible.')) {
      this.subscriptions.push(this.userService.deleteUser(id).subscribe({
        next: () => {
          this.loadingService.success('Utilisateur supprimé avec succès');
          this.loadUsers();
        },
        error: error => {
          console.error('Error deleting user:', error);
          this.loadingService.error('Erreur lors de la suppression');
        }
      }));
    }
  }
  createUser() {
    this.router.navigate(['/users/create']);
  }
  onPageChange(page) {
    this.currentPage = page;
  }
  getInitials(user) {
    return `${user.firstName?.charAt(0) || ''}${user.lastName?.charAt(0) || ''}`.toUpperCase();
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_user_service__WEBPACK_IMPORTED_MODULE_2__.UserService
    }, {
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_3__.LoadingService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router
    }];
  }
};
UserListComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
  selector: 'app-user-list',
  template: _user_list_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_user_list_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], UserListComponent);


/***/ }),

/***/ 9336:
/*!********************************************************!*\
  !*** ./src/app/features/users/users-routing.module.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UsersRoutingModule: () => (/* binding */ UsersRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _pages_user_list_user_list_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pages/user-list/user-list.component */ 1834);
/* harmony import */ var _pages_user_detail_user_detail_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pages/user-detail/user-detail.component */ 5269);
/* harmony import */ var _pages_user_form_user_form_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./pages/user-form/user-form.component */ 2926);
/* harmony import */ var _app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/guards/auth.guard */ 4978);
/* harmony import */ var _app_core_guards_role_guard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app/core/guards/role.guard */ 400);








const routes = [{
  path: '',
  component: _pages_user_list_user_list_component__WEBPACK_IMPORTED_MODULE_0__.UserListComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__.AuthGuard, _app_core_guards_role_guard__WEBPACK_IMPORTED_MODULE_4__.RoleGuard],
  data: {
    roles: ['ADMIN']
  }
}, {
  path: 'detail/:id',
  component: _pages_user_detail_user_detail_component__WEBPACK_IMPORTED_MODULE_1__.UserDetailComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__.AuthGuard, _app_core_guards_role_guard__WEBPACK_IMPORTED_MODULE_4__.RoleGuard],
  data: {
    roles: ['ADMIN']
  }
}, {
  path: 'create',
  component: _pages_user_form_user_form_component__WEBPACK_IMPORTED_MODULE_2__.UserFormComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__.AuthGuard, _app_core_guards_role_guard__WEBPACK_IMPORTED_MODULE_4__.RoleGuard],
  data: {
    roles: ['ADMIN']
  }
}, {
  path: 'edit/:id',
  component: _pages_user_form_user_form_component__WEBPACK_IMPORTED_MODULE_2__.UserFormComponent,
  canActivate: [_app_core_guards_auth_guard__WEBPACK_IMPORTED_MODULE_3__.AuthGuard, _app_core_guards_role_guard__WEBPACK_IMPORTED_MODULE_4__.RoleGuard],
  data: {
    roles: ['ADMIN']
  }
}];
let UsersRoutingModule = class UsersRoutingModule {};
UsersRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.NgModule)({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule.forChild(routes)],
  exports: [_angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule]
})], UsersRoutingModule);


/***/ }),

/***/ 5401:
/*!************************************************!*\
  !*** ./src/app/features/users/users.module.ts ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UsersModule: () => (/* binding */ UsersModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var ngx_pagination__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ngx-pagination */ 2423);
/* harmony import */ var _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @app/shared/shared.module */ 3887);
/* harmony import */ var _users_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./users-routing.module */ 9336);
/* harmony import */ var _pages_user_list_user_list_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./pages/user-list/user-list.component */ 1834);
/* harmony import */ var _pages_user_detail_user_detail_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./pages/user-detail/user-detail.component */ 5269);
/* harmony import */ var _pages_user_form_user_form_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./pages/user-form/user-form.component */ 2926);
/* harmony import */ var _components_user_card_user_card_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/user-card/user-card.component */ 6682);
/* harmony import */ var _components_user_filters_user_filters_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/user-filters/user-filters.component */ 2058);







// Pages



// Components


let UsersModule = class UsersModule {};
UsersModule = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.NgModule)({
  declarations: [_pages_user_list_user_list_component__WEBPACK_IMPORTED_MODULE_2__.UserListComponent, _pages_user_detail_user_detail_component__WEBPACK_IMPORTED_MODULE_3__.UserDetailComponent, _pages_user_form_user_form_component__WEBPACK_IMPORTED_MODULE_4__.UserFormComponent, _components_user_card_user_card_component__WEBPACK_IMPORTED_MODULE_5__.UserCardComponent, _components_user_filters_user_filters_component__WEBPACK_IMPORTED_MODULE_6__.UserFiltersComponent],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_9__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormsModule, ngx_pagination__WEBPACK_IMPORTED_MODULE_11__.NgxPaginationModule, _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__.SharedModule, _users_routing_module__WEBPACK_IMPORTED_MODULE_1__.UsersRoutingModule]
})], UsersModule);


/***/ }),

/***/ 134:
/*!****************************************************************!*\
  !*** ./src/app/layouts/admin-layout/admin-layout.component.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AdminLayoutComponent: () => (/* binding */ AdminLayoutComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _admin_layout_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./admin-layout.component.html?ngResource */ 2882);
/* harmony import */ var _admin_layout_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./admin-layout.component.scss?ngResource */ 496);
/* harmony import */ var _admin_layout_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_admin_layout_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);





let AdminLayoutComponent = class AdminLayoutComponent {
  constructor(authService) {
    this.authService = authService;
    this.isSidebarCollapsed = false;
    this.currentUser = null;
    this.subscriptions = [];
    this.adminMenuItems = [{
      path: '/admin/dashboard',
      icon: '📊',
      label: 'Dashboard'
    }, {
      path: '/admin/users',
      icon: '👥',
      label: 'Utilisateurs'
    }, {
      path: '/admin/devices',
      icon: '📱',
      label: 'Appareils'
    }, {
      path: '/admin/zones',
      icon: '📍',
      label: 'Zones'
    }, {
      path: '/admin/settings',
      icon: '⚙️',
      label: 'Paramètres'
    }, {
      path: '/admin/logs',
      icon: '📝',
      label: 'Logs'
    }];
  }
  ngOnInit() {
    this.subscriptions.push(this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    }));
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
  logout() {
    this.authService.logout();
  }
  getCurrentYear() {
    return new Date().getFullYear();
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_2__.KeycloakAuthService
    }];
  }
};
AdminLayoutComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-admin-layout',
  template: _admin_layout_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_admin_layout_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], AdminLayoutComponent);


/***/ }),

/***/ 5924:
/*!**************************************************************!*\
  !*** ./src/app/layouts/auth-layout/auth-layout.component.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthLayoutComponent: () => (/* binding */ AuthLayoutComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _auth_layout_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./auth-layout.component.html?ngResource */ 7080);
/* harmony import */ var _auth_layout_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./auth-layout.component.scss?ngResource */ 3430);
/* harmony import */ var _auth_layout_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_auth_layout_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);




let AuthLayoutComponent = class AuthLayoutComponent {
  constructor() {
    this.currentYear = new Date().getFullYear();
  }
};
AuthLayoutComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
  selector: 'app-auth-layout',
  template: _auth_layout_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_auth_layout_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], AuthLayoutComponent);


/***/ }),

/***/ 7431:
/*!*******************************************!*\
  !*** ./src/app/layouts/layouts.module.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LayoutsModule: () => (/* binding */ LayoutsModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @app/shared/shared.module */ 3887);
/* harmony import */ var _main_layout_main_layout_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./main-layout/main-layout.component */ 5220);
/* harmony import */ var _auth_layout_auth_layout_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./auth-layout/auth-layout.component */ 5924);
/* harmony import */ var _admin_layout_admin_layout_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./admin-layout/admin-layout.component */ 134);








let LayoutsModule = class LayoutsModule {};
LayoutsModule = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.NgModule)({
  declarations: [_main_layout_main_layout_component__WEBPACK_IMPORTED_MODULE_1__.MainLayoutComponent, _auth_layout_auth_layout_component__WEBPACK_IMPORTED_MODULE_2__.AuthLayoutComponent, _admin_layout_admin_layout_component__WEBPACK_IMPORTED_MODULE_3__.AdminLayoutComponent],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule, _app_shared_shared_module__WEBPACK_IMPORTED_MODULE_0__.SharedModule],
  exports: [_main_layout_main_layout_component__WEBPACK_IMPORTED_MODULE_1__.MainLayoutComponent, _auth_layout_auth_layout_component__WEBPACK_IMPORTED_MODULE_2__.AuthLayoutComponent, _admin_layout_admin_layout_component__WEBPACK_IMPORTED_MODULE_3__.AdminLayoutComponent]
})], LayoutsModule);


/***/ }),

/***/ 5220:
/*!**************************************************************!*\
  !*** ./src/app/layouts/main-layout/main-layout.component.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MainLayoutComponent: () => (/* binding */ MainLayoutComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _main_layout_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./main-layout.component.html?ngResource */ 3096);
/* harmony import */ var _main_layout_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./main-layout.component.scss?ngResource */ 6750);
/* harmony import */ var _main_layout_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_main_layout_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);
/* harmony import */ var _app_core_services_notification_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/notification.service */ 5567);







let MainLayoutComponent = class MainLayoutComponent {
  constructor(authService, notificationService, router) {
    this.authService = authService;
    this.notificationService = notificationService;
    this.router = router;
    this.isSidebarCollapsed = false;
    this.isMobileMenuOpen = false;
    this.currentUser = null;
    this.unreadCount = 0;
    this.subscriptions = [];
  }
  ngOnInit() {
    this.subscriptions.push(this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    }));
    this.loadUnreadCount();
    // Fermer le menu mobile après navigation
    this.subscriptions.push(this.router.events.subscribe(event => {
      if (event instanceof _angular_router__WEBPACK_IMPORTED_MODULE_4__.NavigationEnd) {
        this.isMobileMenuOpen = false;
      }
    }));
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  loadUnreadCount() {
    this.subscriptions.push(this.notificationService.countUnreadNotifications().subscribe({
      next: count => {
        this.unreadCount = count;
      },
      error: error => {
        console.error('Error loading unread count:', error);
      }
    }));
  }
  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
  logout() {
    this.authService.logout();
  }
  getCurrentYear() {
    return new Date().getFullYear();
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_2__.KeycloakAuthService
    }, {
      type: _app_core_services_notification_service__WEBPACK_IMPORTED_MODULE_3__.NotificationService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router
    }];
  }
};
MainLayoutComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
  selector: 'app-main-layout',
  template: _main_layout_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_main_layout_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], MainLayoutComponent);


/***/ }),

/***/ 5077:
/*!****************************************************************************************!*\
  !*** ./src/app/shared/components/confirmation-dialog/confirmation-dialog.component.ts ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConfirmationDialogComponent: () => (/* binding */ ConfirmationDialogComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _confirmation_dialog_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./confirmation-dialog.component.html?ngResource */ 8167);
/* harmony import */ var _confirmation_dialog_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./confirmation-dialog.component.scss?ngResource */ 2609);
/* harmony import */ var _confirmation_dialog_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_confirmation_dialog_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);




let ConfirmationDialogComponent = class ConfirmationDialogComponent {
  constructor() {
    this.visible = false;
    this.data = {
      title: 'Confirmation',
      message: 'Êtes-vous sûr de vouloir continuer ?',
      confirmText: 'Confirmer',
      cancelText: 'Annuler',
      type: 'warning'
    };
    this.confirm = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.cancel = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
  }
  onConfirm() {
    this.confirm.emit();
    this.visible = false;
  }
  onCancel() {
    this.cancel.emit();
    this.visible = false;
  }
  static {
    this.propDecorators = {
      visible: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      data: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      confirm: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }],
      cancel: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }]
    };
  }
};
ConfirmationDialogComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-confirmation-dialog',
  template: _confirmation_dialog_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_confirmation_dialog_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ConfirmationDialogComponent);


/***/ }),

/***/ 1765:
/*!**************************************************************!*\
  !*** ./src/app/shared/components/footer/footer.component.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FooterComponent: () => (/* binding */ FooterComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _footer_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./footer.component.html?ngResource */ 1495);
/* harmony import */ var _footer_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./footer.component.scss?ngResource */ 5997);
/* harmony import */ var _footer_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_footer_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);




let FooterComponent = class FooterComponent {
  constructor() {
    this.currentYear = new Date().getFullYear();
    this.version = '1.0.0';
  }
};
FooterComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
  selector: 'app-footer',
  template: _footer_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_footer_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], FooterComponent);


/***/ }),

/***/ 8537:
/*!********************************************************************!*\
  !*** ./src/app/shared/components/forbidden/forbidden.component.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ForbiddenComponent: () => (/* binding */ ForbiddenComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _forbidden_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./forbidden.component.html?ngResource */ 5795);
/* harmony import */ var _forbidden_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./forbidden.component.scss?ngResource */ 6661);
/* harmony import */ var _forbidden_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_forbidden_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5072);





let ForbiddenComponent = class ForbiddenComponent {
  constructor(router) {
    this.router = router;
  }
  goBack() {
    this.router.navigate(['/dashboard']);
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router
    }];
  }
};
ForbiddenComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-forbidden',
  template: _forbidden_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_forbidden_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ForbiddenComponent);


/***/ }),

/***/ 9381:
/*!**************************************************************!*\
  !*** ./src/app/shared/components/header/header.component.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HeaderComponent: () => (/* binding */ HeaderComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _header_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./header.component.html?ngResource */ 519);
/* harmony import */ var _header_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./header.component.scss?ngResource */ 3665);
/* harmony import */ var _header_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_header_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 1567);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);
/* harmony import */ var _app_core_services_notification_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app/core/services/notification.service */ 5567);








let HeaderComponent = class HeaderComponent {
  constructor(authService, notificationService, router) {
    this.authService = authService;
    this.notificationService = notificationService;
    this.router = router;
    this.isMobileMenuOpen = false;
    this.isUserMenuOpen = false;
    this.user = null;
    this.userInitials = '';
    this.unreadCount = 0;
    this.subscriptions = [];
  }
  ngOnInit() {
    // S'abonner aux changements d'utilisateur
    this.subscriptions.push(this.authService.currentUser$.subscribe(user => {
      this.user = user;
      if (user) {
        this.userInitials = this.getInitials(user.firstName || '', user.lastName || '');
        this.loadUnreadCount();
      }
    }));
    // Fermer les menus après navigation
    this.subscriptions.push(this.router.events.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.filter)(event => event instanceof _angular_router__WEBPACK_IMPORTED_MODULE_5__.NavigationEnd)).subscribe(() => {
      this.closeMenus();
    }));
    // Charger les notifications non lues toutes les 30 secondes
    setInterval(() => {
      if (this.authService.isAuthenticated()) {
        this.loadUnreadCount();
      }
    }, 30000);
  }
  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    if (this.isMobileMenuOpen) {
      this.isUserMenuOpen = false;
    }
  }
  toggleUserMenu() {
    this.isUserMenuOpen = !this.isUserMenuOpen;
    if (this.isUserMenuOpen) {
      this.isMobileMenuOpen = false;
    }
  }
  closeMenus() {
    this.isMobileMenuOpen = false;
    this.isUserMenuOpen = false;
  }
  logout() {
    this.authService.logout();
  }
  goToNotifications() {
    this.router.navigate(['/notifications']);
    this.closeMenus();
  }
  goToProfile() {
    this.router.navigate(['/profile']);
    this.closeMenus();
  }
  goToSettings() {
    this.router.navigate(['/settings']);
    this.closeMenus();
  }
  loadUnreadCount() {
    this.notificationService.countUnreadNotifications().subscribe({
      next: count => this.unreadCount = count,
      error: () => this.unreadCount = 0
    });
  }
  getInitials(firstName, lastName) {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_2__.KeycloakAuthService
    }, {
      type: _app_core_services_notification_service__WEBPACK_IMPORTED_MODULE_3__.NotificationService
    }, {
      type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router
    }];
  }
};
HeaderComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
  selector: 'app-header',
  template: _header_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_header_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], HeaderComponent);


/***/ }),

/***/ 6233:
/*!****************************************************************!*\
  !*** ./src/app/shared/components/loading/loading.component.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoadingComponent: () => (/* binding */ LoadingComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _loading_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./loading.component.html?ngResource */ 3427);
/* harmony import */ var _loading_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./loading.component.scss?ngResource */ 9373);
/* harmony import */ var _loading_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_loading_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);





let LoadingComponent = class LoadingComponent {
  constructor(loadingService) {
    this.loadingService = loadingService;
    this.isLoading = false;
    this.loadingMessage = null;
    this.progress = null;
    this.total = null;
  }
  ngOnInit() {
    this.loadingService.loading$.subscribe(state => {
      this.isLoading = state.isLoading;
      this.loadingMessage = state.message || null;
      this.progress = state.progress || null;
      this.total = state.total || null;
    });
  }
  getProgressPercentage() {
    if (this.progress !== null && this.total !== null && this.total > 0) {
      return this.progress / this.total * 100;
    }
    return 0;
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_2__.LoadingService
    }];
  }
};
LoadingComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-loading',
  template: _loading_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_loading_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], LoadingComponent);


/***/ }),

/***/ 8699:
/*!**********************************************************************!*\
  !*** ./src/app/shared/components/search-bar/search-bar.component.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SearchBarComponent: () => (/* binding */ SearchBarComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _search_bar_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./search-bar.component.html?ngResource */ 9261);
/* harmony import */ var _search_bar_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./search-bar.component.scss?ngResource */ 7755);
/* harmony import */ var _search_bar_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_search_bar_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 819);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 2575);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 1817);






let SearchBarComponent = class SearchBarComponent {
  constructor() {
    this.placeholder = 'Rechercher...';
    this.search = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.searchControl = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControl('');
    this.searchSubject = new rxjs__WEBPACK_IMPORTED_MODULE_4__.Subject();
    this.searchSubject.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.debounceTime)(300), (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.distinctUntilChanged)()).subscribe(term => {
      this.search.emit(term);
    });
  }
  onSearch() {
    const value = this.searchControl.value || '';
    this.searchSubject.next(value);
  }
  clear() {
    this.searchControl.setValue('');
    this.searchSubject.next('');
  }
  static {
    this.ctorParameters = () => [];
  }
  static {
    this.propDecorators = {
      placeholder: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Input
      }],
      search: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_2__.Output
      }]
    };
  }
};
SearchBarComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Component)({
  selector: 'app-search-bar',
  template: _search_bar_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_search_bar_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], SearchBarComponent);


/***/ }),

/***/ 1417:
/*!****************************************************************!*\
  !*** ./src/app/shared/components/sidebar/sidebar.component.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SidebarComponent: () => (/* binding */ SidebarComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _sidebar_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sidebar.component.html?ngResource */ 6371);
/* harmony import */ var _sidebar_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sidebar.component.scss?ngResource */ 341);
/* harmony import */ var _sidebar_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_sidebar_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);





let SidebarComponent = class SidebarComponent {
  constructor(authService) {
    this.authService = authService;
    this.isCollapsed = false;
    this.menuItems = [{
      path: '/dashboard',
      icon: '📊',
      label: 'Dashboard'
    }, {
      path: '/devices',
      icon: '📱',
      label: 'Appareils'
    }, {
      path: '/geofence',
      icon: '📍',
      label: 'Zones'
    }, {
      path: '/locations',
      icon: '🗺️',
      label: 'Localisations'
    }, {
      path: '/notifications',
      icon: '🔔',
      label: 'Notifications'
    }, {
      path: '/users',
      icon: '👥',
      label: 'Utilisateurs',
      roles: ['ADMIN']
    }];
  }
  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }
  hasAccess(item) {
    if (!item.roles || item.roles.length === 0) {
      return true;
    }
    return item.roles.some(role => this.authService.hasRole(role));
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_2__.KeycloakAuthService
    }];
  }
};
SidebarComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-sidebar',
  template: _sidebar_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_sidebar_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], SidebarComponent);


/***/ }),

/***/ 6029:
/*!************************************************************!*\
  !*** ./src/app/shared/components/toast/toast.component.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ToastComponent: () => (/* binding */ ToastComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _toast_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./toast.component.html?ngResource */ 3495);
/* harmony import */ var _toast_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./toast.component.scss?ngResource */ 3593);
/* harmony import */ var _toast_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_toast_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/loading.service */ 8660);





let ToastComponent = class ToastComponent {
  constructor(loadingService) {
    this.loadingService = loadingService;
    this.message = null;
    this.visible = false;
    this.subscription = this.loadingService.message$.subscribe(msg => {
      if (msg) {
        this.showMessage(msg);
      }
    });
  }
  ngOnInit() {}
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
  }
  showMessage(text) {
    const type = this.getTypeFromMessage(text);
    this.message = {
      text,
      type
    };
    this.visible = true;
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
    this.timeout = setTimeout(() => {
      this.visible = false;
      this.message = null;
    }, 5000);
  }
  getTypeFromMessage(message) {
    if (message.includes('✅') || message.includes('succès')) return 'success';
    if (message.includes('❌') || message.includes('erreur')) return 'error';
    if (message.includes('⚠️')) return 'warning';
    return 'info';
  }
  close() {
    this.visible = false;
    this.message = null;
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
  }
  static {
    this.ctorParameters = () => [{
      type: _app_core_services_loading_service__WEBPACK_IMPORTED_MODULE_2__.LoadingService
    }];
  }
};
ToastComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
  selector: 'app-toast',
  template: _toast_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_toast_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], ToastComponent);


/***/ }),

/***/ 6727:
/*!**************************************************************************!*\
  !*** ./src/app/shared/components/unauthorized/unauthorized.component.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UnauthorizedComponent: () => (/* binding */ UnauthorizedComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _unauthorized_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./unauthorized.component.html?ngResource */ 8457);
/* harmony import */ var _unauthorized_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./unauthorized.component.scss?ngResource */ 4859);
/* harmony import */ var _unauthorized_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_unauthorized_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app/core/services/keycloak-auth.service */ 7650);






let UnauthorizedComponent = class UnauthorizedComponent {
  constructor(router, authService) {
    this.router = router;
    this.authService = authService;
  }
  goToLogin() {
    this.authService.redirectToLogin();
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_router__WEBPACK_IMPORTED_MODULE_3__.Router
    }, {
      type: _app_core_services_keycloak_auth_service__WEBPACK_IMPORTED_MODULE_2__.KeycloakAuthService
    }];
  }
};
UnauthorizedComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
  selector: 'app-unauthorized',
  template: _unauthorized_component_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
  styles: [(_unauthorized_component_scss_ngResource__WEBPACK_IMPORTED_MODULE_1___default())]
})], UnauthorizedComponent);


/***/ }),

/***/ 6240:
/*!**************************************************************!*\
  !*** ./src/app/shared/directives/click-outside.directive.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ClickOutsideDirective: () => (/* binding */ ClickOutsideDirective)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);


let ClickOutsideDirective = class ClickOutsideDirective {
  constructor(elementRef) {
    this.elementRef = elementRef;
    this.clickOutside = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
  }
  onClick(target) {
    const clickedInside = this.elementRef.nativeElement.contains(target);
    if (!clickedInside) {
      this.clickOutside.emit();
    }
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef
    }];
  }
  static {
    this.propDecorators = {
      clickOutside: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Output
      }],
      onClick: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.HostListener,
        args: ['document:click', ['$event.target']]
      }]
    };
  }
};
ClickOutsideDirective = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.Directive)({
  selector: '[appClickOutside]'
})], ClickOutsideDirective);


/***/ }),

/***/ 4208:
/*!***************************************************************!*\
  !*** ./src/app/shared/directives/debounce-click.directive.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DebounceClickDirective: () => (/* binding */ DebounceClickDirective)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 819);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 2575);




let DebounceClickDirective = class DebounceClickDirective {
  constructor() {
    this.debounceTime = 500;
    this.debounceClick = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.clicks = new rxjs__WEBPACK_IMPORTED_MODULE_1__.Subject();
    this.subscription = this.clicks.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.debounceTime)(this.debounceTime)).subscribe(e => this.debounceClick.emit(e));
  }
  clickEvent(event) {
    event.stopPropagation();
    this.clicks.next(event);
  }
  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
  static {
    this.ctorParameters = () => [];
  }
  static {
    this.propDecorators = {
      debounceTime: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Input
      }],
      debounceClick: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Output
      }],
      clickEvent: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.HostListener,
        args: ['click', ['$event']]
      }]
    };
  }
};
DebounceClickDirective = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.Directive)({
  selector: '[appDebounceClick]'
})], DebounceClickDirective);


/***/ }),

/***/ 9165:
/*!********************************************************!*\
  !*** ./src/app/shared/directives/tooltip.directive.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TooltipDirective: () => (/* binding */ TooltipDirective)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);


let TooltipDirective = class TooltipDirective {
  constructor(el, renderer) {
    this.el = el;
    this.renderer = renderer;
    this.tooltipText = '';
    this.tooltipElement = null;
  }
  onMouseEnter() {
    if (!this.tooltipText) return;
    this.showTooltip();
  }
  onMouseLeave() {
    this.hideTooltip();
  }
  showTooltip() {
    // Vérification que l'élément existe
    if (!this.el || !this.el.nativeElement) return;
    // Créer l'élément tooltip
    this.tooltipElement = this.renderer.createElement('div');
    this.renderer.addClass(this.tooltipElement, 'tooltip');
    this.renderer.setStyle(this.tooltipElement, 'position', 'absolute');
    this.renderer.setStyle(this.tooltipElement, 'background', '#1f2937');
    this.renderer.setStyle(this.tooltipElement, 'color', 'white');
    this.renderer.setStyle(this.tooltipElement, 'padding', '6px 12px');
    this.renderer.setStyle(this.tooltipElement, 'border-radius', '6px');
    this.renderer.setStyle(this.tooltipElement, 'font-size', '12px');
    this.renderer.setStyle(this.tooltipElement, 'z-index', '10000');
    this.renderer.setStyle(this.tooltipElement, 'white-space', 'nowrap');
    // Ajouter le texte
    const text = this.renderer.createText(this.tooltipText);
    this.renderer.appendChild(this.tooltipElement, text);
    // Ajouter au body avec vérification
    if (document && document.body && this.tooltipElement) {
      document.body.appendChild(this.tooltipElement);
      const rect = this.el.nativeElement.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
      this.renderer.setStyle(this.tooltipElement, 'top', `${rect.top + scrollTop - 30}px`);
      this.renderer.setStyle(this.tooltipElement, 'left', `${rect.left + scrollLeft + rect.width / 2}px`);
      this.renderer.setStyle(this.tooltipElement, 'transform', 'translateX(-50%)');
    }
  }
  hideTooltip() {
    if (this.tooltipElement && this.tooltipElement.parentNode) {
      this.tooltipElement.parentNode.removeChild(this.tooltipElement);
      this.tooltipElement = null;
    }
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef
    }, {
      type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Renderer2
    }];
  }
  static {
    this.propDecorators = {
      tooltipText: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.Input,
        args: ['appTooltip']
      }],
      onMouseEnter: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.HostListener,
        args: ['mouseenter']
      }],
      onMouseLeave: [{
        type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.HostListener,
        args: ['mouseleave']
      }]
    };
  }
};
TooltipDirective = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.Directive)({
  selector: '[appTooltip]'
})], TooltipDirective);


/***/ }),

/***/ 4433:
/*!****************************************************!*\
  !*** ./src/app/shared/pipes/battery-color.pipe.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BatteryColorPipe: () => (/* binding */ BatteryColorPipe)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


let BatteryColorPipe = class BatteryColorPipe {
  transform(level) {
    if (level >= 70) return '#10b981';
    if (level >= 30) return '#f59e0b';
    return '#ef4444';
  }
};
BatteryColorPipe = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.Pipe)({
  name: 'batteryColor'
})], BatteryColorPipe);


/***/ }),

/***/ 8776:
/*!**************************************************!*\
  !*** ./src/app/shared/pipes/date-format.pipe.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DateFormatPipe: () => (/* binding */ DateFormatPipe)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


let DateFormatPipe = class DateFormatPipe {
  transform(value, format = 'dd/MM/yyyy HH:mm') {
    if (!value) return '';
    const date = new Date(value);
    if (isNaN(date.getTime())) return '';
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return format.replace('dd', day).replace('MM', month).replace('yyyy', year.toString()).replace('HH', hours).replace('mm', minutes);
  }
};
DateFormatPipe = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.Pipe)({
  name: 'dateFormat'
})], DateFormatPipe);


/***/ }),

/***/ 4191:
/*!******************************************************!*\
  !*** ./src/app/shared/pipes/distance-format.pipe.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DistanceFormatPipe: () => (/* binding */ DistanceFormatPipe)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


let DistanceFormatPipe = class DistanceFormatPipe {
  transform(value) {
    if (value === null || value === undefined) return '';
    if (value < 1000) {
      return `${Math.round(value)} m`;
    } else {
      return `${(value / 1000).toFixed(1)} km`;
    }
  }
};
DistanceFormatPipe = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.Pipe)({
  name: 'distanceFormat'
})], DistanceFormatPipe);


/***/ }),

/***/ 2965:
/*!******************************************************!*\
  !*** ./src/app/shared/pipes/gps-signal-icon.pipe.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GpsSignalIconPipe: () => (/* binding */ GpsSignalIconPipe)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


let GpsSignalIconPipe = class GpsSignalIconPipe {
  transform(signal) {
    switch (signal) {
      case 'STRONG':
        return '🟢';
      case 'GOOD':
        return '🟡';
      case 'WEAK':
        return '🟠';
      default:
        return '🔴';
    }
  }
};
GpsSignalIconPipe = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.Pipe)({
  name: 'gpsSignalIcon'
})], GpsSignalIconPipe);


/***/ }),

/***/ 247:
/*!************************************************!*\
  !*** ./src/app/shared/pipes/safe-html.pipe.ts ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SafeHtmlPipe: () => (/* binding */ SafeHtmlPipe)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/platform-browser */ 436);



let SafeHtmlPipe = class SafeHtmlPipe {
  constructor(sanitizer) {
    this.sanitizer = sanitizer;
  }
  transform(value) {
    return this.sanitizer.bypassSecurityTrustHtml(value);
  }
  static {
    this.ctorParameters = () => [{
      type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_0__.DomSanitizer
    }];
  }
};
SafeHtmlPipe = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Pipe)({
  name: 'safeHtml'
})], SafeHtmlPipe);


/***/ }),

/***/ 980:
/*!***********************************************!*\
  !*** ./src/app/shared/pipes/truncate.pipe.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TruncatePipe: () => (/* binding */ TruncatePipe)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


let TruncatePipe = class TruncatePipe {
  transform(value, limit = 50, suffix = '...') {
    if (!value) return '';
    if (value.length <= limit) return value;
    return value.substring(0, limit) + suffix;
  }
};
TruncatePipe = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.Pipe)({
  name: 'truncate'
})], TruncatePipe);


/***/ }),

/***/ 3887:
/*!*****************************************!*\
  !*** ./src/app/shared/shared.module.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SharedModule: () => (/* binding */ SharedModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! tslib */ 4398);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _components_header_header_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./components/header/header.component */ 9381);
/* harmony import */ var _components_footer_footer_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/footer/footer.component */ 1765);
/* harmony import */ var _components_sidebar_sidebar_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/sidebar/sidebar.component */ 1417);
/* harmony import */ var _components_loading_loading_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/loading/loading.component */ 6233);
/* harmony import */ var _components_forbidden_forbidden_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/forbidden/forbidden.component */ 8537);
/* harmony import */ var _components_unauthorized_unauthorized_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/unauthorized/unauthorized.component */ 6727);
/* harmony import */ var _components_confirmation_dialog_confirmation_dialog_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/confirmation-dialog/confirmation-dialog.component */ 5077);
/* harmony import */ var _components_toast_toast_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./components/toast/toast.component */ 6029);
/* harmony import */ var _components_search_bar_search_bar_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./components/search-bar/search-bar.component */ 8699);
/* harmony import */ var _directives_click_outside_directive__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./directives/click-outside.directive */ 6240);
/* harmony import */ var _directives_debounce_click_directive__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./directives/debounce-click.directive */ 4208);
/* harmony import */ var _directives_tooltip_directive__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./directives/tooltip.directive */ 9165);
/* harmony import */ var _pipes_safe_html_pipe__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./pipes/safe-html.pipe */ 247);
/* harmony import */ var _pipes_truncate_pipe__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./pipes/truncate.pipe */ 980);
/* harmony import */ var _pipes_date_format_pipe__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./pipes/date-format.pipe */ 8776);
/* harmony import */ var _pipes_distance_format_pipe__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./pipes/distance-format.pipe */ 4191);
/* harmony import */ var _pipes_battery_color_pipe__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./pipes/battery-color.pipe */ 4433);
/* harmony import */ var _pipes_gps_signal_icon_pipe__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./pipes/gps-signal-icon.pipe */ 2965);





// Components









// Directives



// Pipes






let SharedModule = class SharedModule {};
SharedModule = (0,tslib__WEBPACK_IMPORTED_MODULE_18__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_19__.NgModule)({
  declarations: [
  // Components
  _components_header_header_component__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent, _components_footer_footer_component__WEBPACK_IMPORTED_MODULE_1__.FooterComponent, _components_sidebar_sidebar_component__WEBPACK_IMPORTED_MODULE_2__.SidebarComponent, _components_loading_loading_component__WEBPACK_IMPORTED_MODULE_3__.LoadingComponent, _components_forbidden_forbidden_component__WEBPACK_IMPORTED_MODULE_4__.ForbiddenComponent, _components_unauthorized_unauthorized_component__WEBPACK_IMPORTED_MODULE_5__.UnauthorizedComponent, _components_confirmation_dialog_confirmation_dialog_component__WEBPACK_IMPORTED_MODULE_6__.ConfirmationDialogComponent, _components_toast_toast_component__WEBPACK_IMPORTED_MODULE_7__.ToastComponent, _components_search_bar_search_bar_component__WEBPACK_IMPORTED_MODULE_8__.SearchBarComponent,
  // Directives
  _directives_click_outside_directive__WEBPACK_IMPORTED_MODULE_9__.ClickOutsideDirective, _directives_debounce_click_directive__WEBPACK_IMPORTED_MODULE_10__.DebounceClickDirective, _directives_tooltip_directive__WEBPACK_IMPORTED_MODULE_11__.TooltipDirective,
  // Pipes
  _pipes_safe_html_pipe__WEBPACK_IMPORTED_MODULE_12__.SafeHtmlPipe, _pipes_truncate_pipe__WEBPACK_IMPORTED_MODULE_13__.TruncatePipe, _pipes_date_format_pipe__WEBPACK_IMPORTED_MODULE_14__.DateFormatPipe, _pipes_distance_format_pipe__WEBPACK_IMPORTED_MODULE_15__.DistanceFormatPipe, _pipes_battery_color_pipe__WEBPACK_IMPORTED_MODULE_16__.BatteryColorPipe, _pipes_gps_signal_icon_pipe__WEBPACK_IMPORTED_MODULE_17__.GpsSignalIconPipe],
  imports: [_angular_common__WEBPACK_IMPORTED_MODULE_20__.CommonModule, _angular_router__WEBPACK_IMPORTED_MODULE_21__.RouterModule, _angular_forms__WEBPACK_IMPORTED_MODULE_22__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_22__.FormsModule],
  exports: [
  // Components
  _components_header_header_component__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent, _components_footer_footer_component__WEBPACK_IMPORTED_MODULE_1__.FooterComponent, _components_sidebar_sidebar_component__WEBPACK_IMPORTED_MODULE_2__.SidebarComponent, _components_loading_loading_component__WEBPACK_IMPORTED_MODULE_3__.LoadingComponent, _components_forbidden_forbidden_component__WEBPACK_IMPORTED_MODULE_4__.ForbiddenComponent, _components_unauthorized_unauthorized_component__WEBPACK_IMPORTED_MODULE_5__.UnauthorizedComponent, _components_confirmation_dialog_confirmation_dialog_component__WEBPACK_IMPORTED_MODULE_6__.ConfirmationDialogComponent, _components_toast_toast_component__WEBPACK_IMPORTED_MODULE_7__.ToastComponent, _components_search_bar_search_bar_component__WEBPACK_IMPORTED_MODULE_8__.SearchBarComponent,
  // Directives
  _directives_click_outside_directive__WEBPACK_IMPORTED_MODULE_9__.ClickOutsideDirective, _directives_debounce_click_directive__WEBPACK_IMPORTED_MODULE_10__.DebounceClickDirective, _directives_tooltip_directive__WEBPACK_IMPORTED_MODULE_11__.TooltipDirective,
  // Pipes
  _pipes_safe_html_pipe__WEBPACK_IMPORTED_MODULE_12__.SafeHtmlPipe, _pipes_truncate_pipe__WEBPACK_IMPORTED_MODULE_13__.TruncatePipe, _pipes_date_format_pipe__WEBPACK_IMPORTED_MODULE_14__.DateFormatPipe, _pipes_distance_format_pipe__WEBPACK_IMPORTED_MODULE_15__.DistanceFormatPipe, _pipes_battery_color_pipe__WEBPACK_IMPORTED_MODULE_16__.BatteryColorPipe, _pipes_gps_signal_icon_pipe__WEBPACK_IMPORTED_MODULE_17__.GpsSignalIconPipe,
  // Modules
  _angular_common__WEBPACK_IMPORTED_MODULE_20__.CommonModule, _angular_router__WEBPACK_IMPORTED_MODULE_21__.RouterModule, _angular_forms__WEBPACK_IMPORTED_MODULE_22__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_22__.FormsModule]
})], SharedModule);


/***/ }),

/***/ 5312:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   environment: () => (/* binding */ environment)
/* harmony export */ });
// src/environments/environment.ts
const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  keycloakUrl: 'http://localhost:8081',
  keycloakRealm: 'master',
  keycloakClientId: 'family-tracker-app',
  keycloak: {
    url: 'http://localhost:8081',
    realm: 'master',
    clientId: 'family-tracker-app',
    redirectUri: 'http://localhost:4200/auth/callback'
  },
  wsUrl: 'ws://localhost:8080/ws'
};

/***/ }),

/***/ 4429:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/platform-browser-dynamic */ 2476);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.module */ 635);


(0,_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_1__.platformBrowserDynamic)().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_0__.AppModule).catch(err => console.error('Erreur lors du démarrage de l\'application:', err));

/***/ }),

/***/ 4184:
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./src/app/features/auth/auth-callback/auth-callback.component.ts.css?ngResource!=!./node_modules/@ngtools/webpack/src/loaders/inline-resource.js?data=CiAgICAuY2FsbGJhY2stY29udGFpbmVyIHsKICAgICAgZGlzcGxheTogZmxleDsKICAgICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7CiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7CiAgICAgIGhlaWdodDogMTAwdmg7CiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM2NjdlZWEgMCUsICM3NjRiYTIgMTAwJSk7CiAgICB9CiAgICAubG9hZGluZy1zcGlubmVyIHsKICAgICAgdGV4dC1hbGlnbjogY2VudGVyOwogICAgICBjb2xvcjogd2hpdGU7CiAgICB9CiAgICAuc3Bpbm5lciB7CiAgICAgIHdpZHRoOiA1MHB4OwogICAgICBoZWlnaHQ6IDUwcHg7CiAgICAgIGJvcmRlcjogM3B4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4zKTsKICAgICAgYm9yZGVyLXRvcC1jb2xvcjogd2hpdGU7CiAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTsKICAgICAgYW5pbWF0aW9uOiBzcGluIDFzIGxpbmVhciBpbmZpbml0ZTsKICAgICAgbWFyZ2luOiAwIGF1dG8gMjBweDsKICAgIH0KICAgIC5kZWJ1ZyB7CiAgICAgIG1hcmdpbi10b3A6IDIwcHg7CiAgICAgIGZvbnQtc2l6ZTogMTJweDsKICAgICAgb3BhY2l0eTogMC44OwogICAgfQogICAgQGtleWZyYW1lcyBzcGluIHsKICAgICAgdG8geyB0cmFuc2Zvcm06IHJvdGF0ZSgzNjBkZWcpOyB9CiAgICB9CiAgICBwIHsKICAgICAgZm9udC1zaXplOiAxNnB4OwogICAgICBtYXJnaW46IDA7CiAgICB9CiAg!./src/app/features/auth/auth-callback/auth-callback.component.ts ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `
    .callback-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .loading-spinner {
      text-align: center;
      color: white;
    }
    .spinner {
      width: 50px;
      height: 50px;
      border: 3px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    .debug {
      margin-top: 20px;
      font-size: 12px;
      opacity: 0.8;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    p {
      font-size: 16px;
      margin: 0;
    }
  `, "",{"version":3,"sources":["webpack://./src/app/features/auth/auth-callback/auth-callback.component.ts"],"names":[],"mappings":";IACI;MACE,aAAa;MACb,uBAAuB;MACvB,mBAAmB;MACnB,aAAa;MACb,6DAA6D;IAC/D;IACA;MACE,kBAAkB;MAClB,YAAY;IACd;IACA;MACE,WAAW;MACX,YAAY;MACZ,uCAAuC;MACvC,uBAAuB;MACvB,kBAAkB;MAClB,kCAAkC;MAClC,mBAAmB;IACrB;IACA;MACE,gBAAgB;MAChB,eAAe;MACf,YAAY;IACd;IACA;MACE,KAAK,yBAAyB,EAAE;IAClC;IACA;MACE,eAAe;MACf,SAAS;IACX","sourcesContent":["\n    .callback-container {\n      display: flex;\n      justify-content: center;\n      align-items: center;\n      height: 100vh;\n      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n    }\n    .loading-spinner {\n      text-align: center;\n      color: white;\n    }\n    .spinner {\n      width: 50px;\n      height: 50px;\n      border: 3px solid rgba(255,255,255,0.3);\n      border-top-color: white;\n      border-radius: 50%;\n      animation: spin 1s linear infinite;\n      margin: 0 auto 20px;\n    }\n    .debug {\n      margin-top: 20px;\n      font-size: 12px;\n      opacity: 0.8;\n    }\n    @keyframes spin {\n      to { transform: rotate(360deg); }\n    }\n    p {\n      font-size: 16px;\n      margin: 0;\n    }\n  "],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 7282:
/*!***********************************************!*\
  !*** ./src/app/app.component.scss?ngResource ***!
  \***********************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.app-main {
  display: flex;
  min-height: calc(100vh - 120px);
  margin-top: 64px; /* Hauteur du header */
}

.app-content {
  flex: 1;
  margin-left: 260px; /* Largeur de la sidebar */
  padding: 20px;
  transition: margin-left 0.3s;
}

@media (max-width: 768px) {
  .app-content {
    margin-left: 0;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/app.component.scss"],"names":[],"mappings":"AACA;EACE,aAAA;EACA,+BAAA;EACA,gBAAA,EAAA,sBAAA;AAAF;;AAGA;EACE,OAAA;EACA,kBAAA,EAAA,0BAAA;EACA,aAAA;EACA,4BAAA;AAAF;;AAGA;EACE;IACE,cAAA;EAAF;AACF","sourcesContent":["// src/app/app.component.scss\r\n.app-main {\r\n  display: flex;\r\n  min-height: calc(100vh - 120px);\r\n  margin-top: 64px; /* Hauteur du header */\r\n}\r\n\r\n.app-content {\r\n  flex: 1;\r\n  margin-left: 260px; /* Largeur de la sidebar */\r\n  padding: 20px;\r\n  transition: margin-left 0.3s;\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .app-content {\r\n    margin-left: 0;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 5362:
/*!*******************************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/battery-status/battery-status.component.scss?ngResource ***!
  \*******************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.battery-status {
  background: white;
  border-radius: 12px;
  padding: 20px;
}

.loading-state {
  display: flex;
  justify-content: center;
  padding: 40px;
}
.loading-state .spinner {
  width: 30px;
  height: 30px;
  border: 2px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #9ca3af;
}

.battery-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f3f4f6;
}
.battery-summary .average-battery {
  text-align: center;
}
.battery-summary .average-battery .average-value {
  font-size: 36px;
  font-weight: 700;
  color: #1f2937;
}
.battery-summary .average-battery .average-label {
  font-size: 12px;
  color: #6b7280;
}
.battery-summary .battery-stats {
  display: flex;
  gap: 20px;
}
.battery-summary .battery-stats .stat {
  display: flex;
  align-items: center;
  gap: 6px;
}
.battery-summary .battery-stats .stat .dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.battery-summary .battery-stats .stat .count {
  font-weight: 600;
  font-size: 16px;
}
.battery-summary .battery-stats .stat .label {
  font-size: 12px;
  color: #6b7280;
}
.battery-summary .battery-stats .stat.good .dot {
  background: #10b981;
}
.battery-summary .battery-stats .stat.low .dot {
  background: #f59e0b;
}
.battery-summary .battery-stats .stat.critical .dot {
  background: #ef4444;
}

.battery-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.battery-list .battery-item {
  display: flex;
  align-items: center;
  gap: 12px;
}
.battery-list .battery-item .device-name {
  width: 100px;
  font-size: 13px;
  font-weight: 500;
  color: #374151;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.battery-list .battery-item .battery-bar-container {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
}
.battery-list .battery-item .battery-bar-container .battery-bar {
  flex: 1;
  height: 8px;
  background: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
}
.battery-list .battery-item .battery-bar-container .battery-bar .battery-fill {
  height: 100%;
  transition: width 0.3s;
}
.battery-list .battery-item .battery-bar-container .battery-value {
  width: 40px;
  font-size: 12px;
  font-weight: 500;
  text-align: right;
}
.battery-list .battery-item.good .battery-fill {
  background: #10b981;
}
.battery-list .battery-item.low .battery-fill {
  background: #f59e0b;
}
.battery-list .battery-item.critical .battery-fill {
  background: #ef4444;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/dashboard/components/battery-status/battery-status.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;AACF;;AAEA;EACE,aAAA;EACA,uBAAA;EACA,aAAA;AACF;AACE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AACJ;;AAGA;EACE,kBAAA;EACA,aAAA;EACA,cAAA;AAAF;;AAGA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;EACA,oBAAA;EACA,gCAAA;AAAF;AAEE;EACE,kBAAA;AAAJ;AAEI;EACE,eAAA;EACA,gBAAA;EACA,cAAA;AAAN;AAGI;EACE,eAAA;EACA,cAAA;AADN;AAKE;EACE,aAAA;EACA,SAAA;AAHJ;AAKI;EACE,aAAA;EACA,mBAAA;EACA,QAAA;AAHN;AAKM;EACE,WAAA;EACA,YAAA;EACA,kBAAA;AAHR;AAMM;EACE,gBAAA;EACA,eAAA;AAJR;AAOM;EACE,eAAA;EACA,cAAA;AALR;AAQM;EAAc,mBAAA;AALpB;AAMM;EAAa,mBAAA;AAHnB;AAIM;EAAkB,mBAAA;AADxB;;AAMA;EACE,aAAA;EACA,sBAAA;EACA,SAAA;AAHF;AAKE;EACE,aAAA;EACA,mBAAA;EACA,SAAA;AAHJ;AAKI;EACE,YAAA;EACA,eAAA;EACA,gBAAA;EACA,cAAA;EACA,mBAAA;EACA,gBAAA;EACA,uBAAA;AAHN;AAMI;EACE,OAAA;EACA,aAAA;EACA,mBAAA;EACA,SAAA;AAJN;AAMM;EACE,OAAA;EACA,WAAA;EACA,mBAAA;EACA,kBAAA;EACA,gBAAA;AAJR;AAMQ;EACE,YAAA;EACA,sBAAA;AAJV;AAQM;EACE,WAAA;EACA,eAAA;EACA,gBAAA;EACA,iBAAA;AANR;AAUI;EAAuB,mBAAA;AAP3B;AAQI;EAAsB,mBAAA;AAL1B;AAMI;EAA2B,mBAAA;AAH/B;;AAOA;EACE;IAAK,yBAAA;EAHL;AACF","sourcesContent":[".battery-status {\r\n  background: white;\r\n  border-radius: 12px;\r\n  padding: 20px;\r\n}\r\n\r\n.loading-state {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 40px;\r\n  \r\n  .spinner {\r\n    width: 30px;\r\n    height: 30px;\r\n    border: 2px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n  }\r\n}\r\n\r\n.empty-state {\r\n  text-align: center;\r\n  padding: 40px;\r\n  color: #9ca3af;\r\n}\r\n\r\n.battery-summary {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n  padding-bottom: 16px;\r\n  border-bottom: 1px solid #f3f4f6;\r\n  \r\n  .average-battery {\r\n    text-align: center;\r\n    \r\n    .average-value {\r\n      font-size: 36px;\r\n      font-weight: 700;\r\n      color: #1f2937;\r\n    }\r\n    \r\n    .average-label {\r\n      font-size: 12px;\r\n      color: #6b7280;\r\n    }\r\n  }\r\n  \r\n  .battery-stats {\r\n    display: flex;\r\n    gap: 20px;\r\n    \r\n    .stat {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 6px;\r\n      \r\n      .dot {\r\n        width: 10px;\r\n        height: 10px;\r\n        border-radius: 50%;\r\n      }\r\n      \r\n      .count {\r\n        font-weight: 600;\r\n        font-size: 16px;\r\n      }\r\n      \r\n      .label {\r\n        font-size: 12px;\r\n        color: #6b7280;\r\n      }\r\n      \r\n      &.good .dot { background: #10b981; }\r\n      &.low .dot { background: #f59e0b; }\r\n      &.critical .dot { background: #ef4444; }\r\n    }\r\n  }\r\n}\r\n\r\n.battery-list {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n  \r\n  .battery-item {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 12px;\r\n    \r\n    .device-name {\r\n      width: 100px;\r\n      font-size: 13px;\r\n      font-weight: 500;\r\n      color: #374151;\r\n      white-space: nowrap;\r\n      overflow: hidden;\r\n      text-overflow: ellipsis;\r\n    }\r\n    \r\n    .battery-bar-container {\r\n      flex: 1;\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 10px;\r\n      \r\n      .battery-bar {\r\n        flex: 1;\r\n        height: 8px;\r\n        background: #e5e7eb;\r\n        border-radius: 4px;\r\n        overflow: hidden;\r\n        \r\n        .battery-fill {\r\n          height: 100%;\r\n          transition: width 0.3s;\r\n        }\r\n      }\r\n      \r\n      .battery-value {\r\n        width: 40px;\r\n        font-size: 12px;\r\n        font-weight: 500;\r\n        text-align: right;\r\n      }\r\n    }\r\n    \r\n    &.good .battery-fill { background: #10b981; }\r\n    &.low .battery-fill { background: #f59e0b; }\r\n    &.critical .battery-fill { background: #ef4444; }\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 6042:
/*!***************************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/location-map/location-map.component.scss?ngResource ***!
  \***************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.location-map-container {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
}
.location-map-container .map-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #f3f4f6;
}
.location-map-container .map-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}
.location-map-container .map-header .refresh-btn {
  padding: 6px 12px;
  background: #f3f4f6;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}
.location-map-container .map-header .refresh-btn:hover:not(:disabled) {
  background: #e5e7eb;
}
.location-map-container .map-header .refresh-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.location-map-container .loading-overlay {
  position: absolute;
  top: 60px;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
}
.location-map-container .loading-overlay .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
.location-map-container .map {
  height: 400px;
  width: 100%;
}
.location-map-container .map-legend {
  display: flex;
  gap: 16px;
  padding: 12px 16px;
  border-top: 1px solid #f3f4f6;
  font-size: 12px;
  color: #6b7280;
}
.location-map-container .map-legend span {
  display: flex;
  align-items: center;
  gap: 4px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/dashboard/components/location-map/location-map.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;EACA,kBAAA;AACF;AACE;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,aAAA;EACA,gCAAA;AACJ;AACI;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AACN;AAEI;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;EACA,oBAAA;AAAN;AAEM;EACE,mBAAA;AAAR;AAGM;EACE,YAAA;EACA,mBAAA;AADR;AAME;EACE,kBAAA;EACA,SAAA;EACA,OAAA;EACA,QAAA;EACA,SAAA;EACA,oCAAA;EACA,aAAA;EACA,uBAAA;EACA,mBAAA;EACA,WAAA;AAJJ;AAMI;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AAJN;AAQE;EACE,aAAA;EACA,WAAA;AANJ;AASE;EACE,aAAA;EACA,SAAA;EACA,kBAAA;EACA,6BAAA;EACA,eAAA;EACA,cAAA;AAPJ;AASI;EACE,aAAA;EACA,mBAAA;EACA,QAAA;AAPN;;AAYA;EACE;IAAK,yBAAA;EARL;AACF","sourcesContent":[".location-map-container {\r\n  background: white;\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n  position: relative;\r\n  \r\n  .map-header {\r\n    display: flex;\r\n    justify-content: space-between;\r\n    align-items: center;\r\n    padding: 16px;\r\n    border-bottom: 1px solid #f3f4f6;\r\n    \r\n    h3 {\r\n      font-size: 16px;\r\n      font-weight: 600;\r\n      color: #1f2937;\r\n      margin: 0;\r\n    }\r\n    \r\n    .refresh-btn {\r\n      padding: 6px 12px;\r\n      background: #f3f4f6;\r\n      border: none;\r\n      border-radius: 6px;\r\n      font-size: 12px;\r\n      cursor: pointer;\r\n      transition: all 0.2s;\r\n      \r\n      &:hover:not(:disabled) {\r\n        background: #e5e7eb;\r\n      }\r\n      \r\n      &:disabled {\r\n        opacity: 0.5;\r\n        cursor: not-allowed;\r\n      }\r\n    }\r\n  }\r\n  \r\n  .loading-overlay {\r\n    position: absolute;\r\n    top: 60px;\r\n    left: 0;\r\n    right: 0;\r\n    bottom: 0;\r\n    background: rgba(255, 255, 255, 0.8);\r\n    display: flex;\r\n    justify-content: center;\r\n    align-items: center;\r\n    z-index: 10;\r\n    \r\n    .spinner {\r\n      width: 40px;\r\n      height: 40px;\r\n      border: 3px solid #e5e7eb;\r\n      border-top-color: #667eea;\r\n      border-radius: 50%;\r\n      animation: spin 0.8s linear infinite;\r\n    }\r\n  }\r\n  \r\n  .map {\r\n    height: 400px;\r\n    width: 100%;\r\n  }\r\n  \r\n  .map-legend {\r\n    display: flex;\r\n    gap: 16px;\r\n    padding: 12px 16px;\r\n    border-top: 1px solid #f3f4f6;\r\n    font-size: 12px;\r\n    color: #6b7280;\r\n    \r\n    span {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 4px;\r\n    }\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 2788:
/*!*****************************************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/notifications-panel/notifications-panel.component.scss?ngResource ***!
  \*****************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.notifications-panel {
  background: white;
  border-radius: 12px;
  overflow: hidden;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #f3f4f6;
}
.panel-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}
.panel-header .mark-all-btn {
  font-size: 12px;
  color: #667eea;
  background: none;
  border: none;
  cursor: pointer;
}
.panel-header .mark-all-btn:hover {
  text-decoration: underline;
}

.loading-state {
  display: flex;
  justify-content: center;
  padding: 40px;
}
.loading-state .spinner {
  width: 30px;
  height: 30px;
  border: 2px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #9ca3af;
}
.empty-state .empty-icon {
  font-size: 48px;
  display: block;
  margin-bottom: 12px;
}
.empty-state p {
  margin: 0;
}

.notifications-list {
  max-height: 400px;
  overflow-y: auto;
}
.notifications-list .notification-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 1px solid #f3f4f6;
  cursor: pointer;
  transition: background 0.2s;
  position: relative;
}
.notifications-list .notification-item:hover {
  background: #f9fafb;
}
.notifications-list .notification-item.alert {
  border-left: 3px solid #ef4444;
}
.notifications-list .notification-item.warning {
  border-left: 3px solid #f59e0b;
}
.notifications-list .notification-item.info {
  border-left: 3px solid #3b82f6;
}
.notifications-list .notification-item .notification-icon {
  font-size: 18px;
}
.notifications-list .notification-item .notification-content {
  flex: 1;
}
.notifications-list .notification-item .notification-content .notification-message {
  font-size: 14px;
  color: #374151;
  margin-bottom: 4px;
}
.notifications-list .notification-item .notification-content .notification-time {
  font-size: 11px;
  color: #9ca3af;
}
.notifications-list .notification-item .mark-read-btn {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  color: #9ca3af;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s;
}
.notifications-list .notification-item .mark-read-btn:hover {
  background: #e5e7eb;
  color: #10b981;
}

.view-all {
  padding: 12px 16px;
  text-align: center;
  border-top: 1px solid #f3f4f6;
}
.view-all .view-all-btn {
  color: #667eea;
  background: none;
  border: none;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}
.view-all .view-all-btn:hover {
  text-decoration: underline;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/dashboard/components/notifications-panel/notifications-panel.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,aAAA;EACA,gCAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AACJ;AAEE;EACE,eAAA;EACA,cAAA;EACA,gBAAA;EACA,YAAA;EACA,eAAA;AAAJ;AAEI;EACE,0BAAA;AAAN;;AAKA;EACE,aAAA;EACA,uBAAA;EACA,aAAA;AAFF;AAIE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AAFJ;;AAMA;EACE,kBAAA;EACA,aAAA;EACA,cAAA;AAHF;AAKE;EACE,eAAA;EACA,cAAA;EACA,mBAAA;AAHJ;AAME;EACE,SAAA;AAJJ;;AAQA;EACE,iBAAA;EACA,gBAAA;AALF;AAOE;EACE,aAAA;EACA,uBAAA;EACA,SAAA;EACA,kBAAA;EACA,gCAAA;EACA,eAAA;EACA,2BAAA;EACA,kBAAA;AALJ;AAOI;EACE,mBAAA;AALN;AAQI;EACE,8BAAA;AANN;AASI;EACE,8BAAA;AAPN;AAUI;EACE,8BAAA;AARN;AAWI;EACE,eAAA;AATN;AAYI;EACE,OAAA;AAVN;AAYM;EACE,eAAA;EACA,cAAA;EACA,kBAAA;AAVR;AAaM;EACE,eAAA;EACA,cAAA;AAXR;AAeI;EACE,gBAAA;EACA,YAAA;EACA,eAAA;EACA,eAAA;EACA,cAAA;EACA,gBAAA;EACA,kBAAA;EACA,oBAAA;AAbN;AAeM;EACE,mBAAA;EACA,cAAA;AAbR;;AAmBA;EACE,kBAAA;EACA,kBAAA;EACA,6BAAA;AAhBF;AAkBE;EACE,cAAA;EACA,gBAAA;EACA,YAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;AAhBJ;AAkBI;EACE,0BAAA;AAhBN;;AAqBA;EACE;IAAK,yBAAA;EAjBL;AACF","sourcesContent":[".notifications-panel {\r\n  background: white;\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n}\r\n\r\n.panel-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 16px;\r\n  border-bottom: 1px solid #f3f4f6;\r\n  \r\n  h3 {\r\n    font-size: 16px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0;\r\n  }\r\n  \r\n  .mark-all-btn {\r\n    font-size: 12px;\r\n    color: #667eea;\r\n    background: none;\r\n    border: none;\r\n    cursor: pointer;\r\n    \r\n    &:hover {\r\n      text-decoration: underline;\r\n    }\r\n  }\r\n}\r\n\r\n.loading-state {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 40px;\r\n  \r\n  .spinner {\r\n    width: 30px;\r\n    height: 30px;\r\n    border: 2px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n  }\r\n}\r\n\r\n.empty-state {\r\n  text-align: center;\r\n  padding: 40px;\r\n  color: #9ca3af;\r\n  \r\n  .empty-icon {\r\n    font-size: 48px;\r\n    display: block;\r\n    margin-bottom: 12px;\r\n  }\r\n  \r\n  p {\r\n    margin: 0;\r\n  }\r\n}\r\n\r\n.notifications-list {\r\n  max-height: 400px;\r\n  overflow-y: auto;\r\n  \r\n  .notification-item {\r\n    display: flex;\r\n    align-items: flex-start;\r\n    gap: 12px;\r\n    padding: 14px 16px;\r\n    border-bottom: 1px solid #f3f4f6;\r\n    cursor: pointer;\r\n    transition: background 0.2s;\r\n    position: relative;\r\n    \r\n    &:hover {\r\n      background: #f9fafb;\r\n    }\r\n    \r\n    &.alert {\r\n      border-left: 3px solid #ef4444;\r\n    }\r\n    \r\n    &.warning {\r\n      border-left: 3px solid #f59e0b;\r\n    }\r\n    \r\n    &.info {\r\n      border-left: 3px solid #3b82f6;\r\n    }\r\n    \r\n    .notification-icon {\r\n      font-size: 18px;\r\n    }\r\n    \r\n    .notification-content {\r\n      flex: 1;\r\n      \r\n      .notification-message {\r\n        font-size: 14px;\r\n        color: #374151;\r\n        margin-bottom: 4px;\r\n      }\r\n      \r\n      .notification-time {\r\n        font-size: 11px;\r\n        color: #9ca3af;\r\n      }\r\n    }\r\n    \r\n    .mark-read-btn {\r\n      background: none;\r\n      border: none;\r\n      font-size: 16px;\r\n      cursor: pointer;\r\n      color: #9ca3af;\r\n      padding: 4px 8px;\r\n      border-radius: 4px;\r\n      transition: all 0.2s;\r\n      \r\n      &:hover {\r\n        background: #e5e7eb;\r\n        color: #10b981;\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n.view-all {\r\n  padding: 12px 16px;\r\n  text-align: center;\r\n  border-top: 1px solid #f3f4f6;\r\n  \r\n  .view-all-btn {\r\n    color: #667eea;\r\n    background: none;\r\n    border: none;\r\n    font-size: 14px;\r\n    font-weight: 500;\r\n    cursor: pointer;\r\n    \r\n    &:hover {\r\n      text-decoration: underline;\r\n    }\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 6248:
/*!*******************************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/recent-devices/recent-devices.component.scss?ngResource ***!
  \*******************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.recent-devices {
  background: white;
  border-radius: 12px;
  overflow: hidden;
}

.loading-state {
  display: flex;
  justify-content: center;
  padding: 40px;
}
.loading-state .spinner {
  width: 30px;
  height: 30px;
  border: 2px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #9ca3af;
}

.devices-list .device-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid #f3f4f6;
  cursor: pointer;
  transition: background 0.2s;
}
.devices-list .device-item:hover {
  background: #f9fafb;
}
.devices-list .device-item .device-icon {
  font-size: 20px;
}
.devices-list .device-item .device-info {
  flex: 1;
}
.devices-list .device-item .device-info .device-name {
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 2px;
}
.devices-list .device-item .device-info .device-phone {
  font-size: 12px;
  color: #9ca3af;
}
.devices-list .device-item .device-battery {
  display: flex;
  align-items: center;
  gap: 8px;
}
.devices-list .device-item .device-battery .battery-bar {
  width: 60px;
  height: 6px;
  background: #e5e7eb;
  border-radius: 3px;
  overflow: hidden;
}
.devices-list .device-item .device-battery .battery-bar .battery-fill {
  height: 100%;
  transition: width 0.3s;
}
.devices-list .device-item .device-battery .battery-value {
  font-size: 12px;
  font-weight: 500;
  color: #374151;
}

.view-all {
  padding: 12px 16px;
  text-align: center;
  border-top: 1px solid #f3f4f6;
}
.view-all a {
  color: #667eea;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
}
.view-all a:hover {
  text-decoration: underline;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/dashboard/components/recent-devices/recent-devices.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;AACF;;AAEA;EACE,aAAA;EACA,uBAAA;EACA,aAAA;AACF;AACE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AACJ;;AAGA;EACE,kBAAA;EACA,aAAA;EACA,cAAA;AAAF;;AAIE;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,kBAAA;EACA,gCAAA;EACA,eAAA;EACA,2BAAA;AADJ;AAGI;EACE,mBAAA;AADN;AAII;EACE,eAAA;AAFN;AAKI;EACE,OAAA;AAHN;AAKM;EACE,gBAAA;EACA,cAAA;EACA,kBAAA;AAHR;AAMM;EACE,eAAA;EACA,cAAA;AAJR;AAQI;EACE,aAAA;EACA,mBAAA;EACA,QAAA;AANN;AAQM;EACE,WAAA;EACA,WAAA;EACA,mBAAA;EACA,kBAAA;EACA,gBAAA;AANR;AAQQ;EACE,YAAA;EACA,sBAAA;AANV;AAUM;EACE,eAAA;EACA,gBAAA;EACA,cAAA;AARR;;AAcA;EACE,kBAAA;EACA,kBAAA;EACA,6BAAA;AAXF;AAaE;EACE,cAAA;EACA,qBAAA;EACA,eAAA;EACA,gBAAA;AAXJ;AAaI;EACE,0BAAA;AAXN;;AAgBA;EACE;IAAK,yBAAA;EAZL;AACF","sourcesContent":[".recent-devices {\r\n  background: white;\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n}\r\n\r\n.loading-state {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 40px;\r\n  \r\n  .spinner {\r\n    width: 30px;\r\n    height: 30px;\r\n    border: 2px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n  }\r\n}\r\n\r\n.empty-state {\r\n  text-align: center;\r\n  padding: 40px;\r\n  color: #9ca3af;\r\n}\r\n\r\n.devices-list {\r\n  .device-item {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 12px;\r\n    padding: 12px 16px;\r\n    border-bottom: 1px solid #f3f4f6;\r\n    cursor: pointer;\r\n    transition: background 0.2s;\r\n    \r\n    &:hover {\r\n      background: #f9fafb;\r\n    }\r\n    \r\n    .device-icon {\r\n      font-size: 20px;\r\n    }\r\n    \r\n    .device-info {\r\n      flex: 1;\r\n      \r\n      .device-name {\r\n        font-weight: 500;\r\n        color: #1f2937;\r\n        margin-bottom: 2px;\r\n      }\r\n      \r\n      .device-phone {\r\n        font-size: 12px;\r\n        color: #9ca3af;\r\n      }\r\n    }\r\n    \r\n    .device-battery {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 8px;\r\n      \r\n      .battery-bar {\r\n        width: 60px;\r\n        height: 6px;\r\n        background: #e5e7eb;\r\n        border-radius: 3px;\r\n        overflow: hidden;\r\n        \r\n        .battery-fill {\r\n          height: 100%;\r\n          transition: width 0.3s;\r\n        }\r\n      }\r\n      \r\n      .battery-value {\r\n        font-size: 12px;\r\n        font-weight: 500;\r\n        color: #374151;\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n.view-all {\r\n  padding: 12px 16px;\r\n  text-align: center;\r\n  border-top: 1px solid #f3f4f6;\r\n  \r\n  a {\r\n    color: #667eea;\r\n    text-decoration: none;\r\n    font-size: 14px;\r\n    font-weight: 500;\r\n    \r\n    &:hover {\r\n      text-decoration: underline;\r\n    }\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 1014:
/*!***********************************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/recent-locations/recent-locations.component.scss?ngResource ***!
  \***********************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.recent-locations {
  background: white;
  border-radius: 12px;
  overflow: hidden;
}

.loading-state {
  display: flex;
  justify-content: center;
  padding: 40px;
}
.loading-state .spinner {
  width: 30px;
  height: 30px;
  border: 2px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #9ca3af;
}

.locations-list .location-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid #f3f4f6;
  cursor: pointer;
  transition: background 0.2s;
}
.locations-list .location-item:hover {
  background: #f9fafb;
}
.locations-list .location-item .location-icon {
  font-size: 20px;
}
.locations-list .location-item .location-info {
  flex: 1;
}
.locations-list .location-item .location-info .location-device {
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 2px;
}
.locations-list .location-item .location-info .location-coords {
  font-size: 12px;
  color: #9ca3af;
}
.locations-list .location-item .location-time {
  font-size: 12px;
  color: #9ca3af;
}

.view-all {
  padding: 12px 16px;
  text-align: center;
  border-top: 1px solid #f3f4f6;
}
.view-all a {
  color: #667eea;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
}
.view-all a:hover {
  text-decoration: underline;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/dashboard/components/recent-locations/recent-locations.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;AACF;;AAEA;EACE,aAAA;EACA,uBAAA;EACA,aAAA;AACF;AACE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AACJ;;AAGA;EACE,kBAAA;EACA,aAAA;EACA,cAAA;AAAF;;AAIE;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,kBAAA;EACA,gCAAA;EACA,eAAA;EACA,2BAAA;AADJ;AAGI;EACE,mBAAA;AADN;AAII;EACE,eAAA;AAFN;AAKI;EACE,OAAA;AAHN;AAKM;EACE,gBAAA;EACA,cAAA;EACA,kBAAA;AAHR;AAMM;EACE,eAAA;EACA,cAAA;AAJR;AAQI;EACE,eAAA;EACA,cAAA;AANN;;AAWA;EACE,kBAAA;EACA,kBAAA;EACA,6BAAA;AARF;AAUE;EACE,cAAA;EACA,qBAAA;EACA,eAAA;EACA,gBAAA;AARJ;AAUI;EACE,0BAAA;AARN;;AAaA;EACE;IAAK,yBAAA;EATL;AACF","sourcesContent":[".recent-locations {\r\n  background: white;\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n}\r\n\r\n.loading-state {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 40px;\r\n  \r\n  .spinner {\r\n    width: 30px;\r\n    height: 30px;\r\n    border: 2px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n  }\r\n}\r\n\r\n.empty-state {\r\n  text-align: center;\r\n  padding: 40px;\r\n  color: #9ca3af;\r\n}\r\n\r\n.locations-list {\r\n  .location-item {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 12px;\r\n    padding: 12px 16px;\r\n    border-bottom: 1px solid #f3f4f6;\r\n    cursor: pointer;\r\n    transition: background 0.2s;\r\n    \r\n    &:hover {\r\n      background: #f9fafb;\r\n    }\r\n    \r\n    .location-icon {\r\n      font-size: 20px;\r\n    }\r\n    \r\n    .location-info {\r\n      flex: 1;\r\n      \r\n      .location-device {\r\n        font-weight: 500;\r\n        color: #1f2937;\r\n        margin-bottom: 2px;\r\n      }\r\n      \r\n      .location-coords {\r\n        font-size: 12px;\r\n        color: #9ca3af;\r\n      }\r\n    }\r\n    \r\n    .location-time {\r\n      font-size: 12px;\r\n      color: #9ca3af;\r\n    }\r\n  }\r\n}\r\n\r\n.view-all {\r\n  padding: 12px 16px;\r\n  text-align: center;\r\n  border-top: 1px solid #f3f4f6;\r\n  \r\n  a {\r\n    color: #667eea;\r\n    text-decoration: none;\r\n    font-size: 14px;\r\n    font-weight: 500;\r\n    \r\n    &:hover {\r\n      text-decoration: underline;\r\n    }\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 8258:
/*!***********************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/stats-card/stats-card.component.scss?ngResource ***!
  \***********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.stats-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}
.stats-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
.stats-card.blue .stats-header {
  color: #3b82f6;
}
.stats-card.green .stats-header {
  color: #10b981;
}
.stats-card.purple .stats-header {
  color: #8b5cf6;
}
.stats-card.red .stats-header {
  color: #ef4444;
}
.stats-card.orange .stats-header {
  color: #f59e0b;
}

.stats-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.stats-icon {
  font-size: 24px;
}

.stats-title {
  font-size: 14px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.stats-value {
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 12px;
}

.stats-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stats-sub {
  font-size: 13px;
  color: #6b7280;
}

.stats-trend {
  font-size: 12px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 20px;
}
.stats-trend.positive {
  background: #d1fae5;
  color: #059669;
}
.stats-trend.negative {
  background: #fee2e2;
  color: #dc2626;
}`, "",{"version":3,"sources":["webpack://./src/app/features/dashboard/components/stats-card/stats-card.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;EACA,wCAAA;EACA,2CAAA;AACF;AACE;EACE,2BAAA;EACA,0CAAA;AACJ;AAEE;EAAuB,cAAA;AACzB;AAAE;EAAwB,cAAA;AAG1B;AAFE;EAAyB,cAAA;AAK3B;AAJE;EAAsB,cAAA;AAOxB;AANE;EAAyB,cAAA;AAS3B;;AANA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,mBAAA;AASF;;AANA;EACE,eAAA;AASF;;AANA;EACE,eAAA;EACA,gBAAA;EACA,yBAAA;EACA,qBAAA;AASF;;AANA;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,mBAAA;AASF;;AANA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;AASF;;AANA;EACE,eAAA;EACA,cAAA;AASF;;AANA;EACE,eAAA;EACA,gBAAA;EACA,gBAAA;EACA,mBAAA;AASF;AAPE;EACE,mBAAA;EACA,cAAA;AASJ;AANE;EACE,mBAAA;EACA,cAAA;AAQJ","sourcesContent":[".stats-card {\r\n  background: white;\r\n  border-radius: 12px;\r\n  padding: 20px;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n  transition: transform 0.2s, box-shadow 0.2s;\r\n  \r\n  &:hover {\r\n    transform: translateY(-2px);\r\n    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\r\n  }\r\n  \r\n  &.blue .stats-header { color: #3b82f6; }\r\n  &.green .stats-header { color: #10b981; }\r\n  &.purple .stats-header { color: #8b5cf6; }\r\n  &.red .stats-header { color: #ef4444; }\r\n  &.orange .stats-header { color: #f59e0b; }\r\n}\r\n\r\n.stats-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.stats-icon {\r\n  font-size: 24px;\r\n}\r\n\r\n.stats-title {\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  text-transform: uppercase;\r\n  letter-spacing: 0.5px;\r\n}\r\n\r\n.stats-value {\r\n  font-size: 32px;\r\n  font-weight: 700;\r\n  color: #1f2937;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.stats-footer {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n}\r\n\r\n.stats-sub {\r\n  font-size: 13px;\r\n  color: #6b7280;\r\n}\r\n\r\n.stats-trend {\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  padding: 2px 8px;\r\n  border-radius: 20px;\r\n  \r\n  &.positive {\r\n    background: #d1fae5;\r\n    color: #059669;\r\n  }\r\n  \r\n  &.negative {\r\n    background: #fee2e2;\r\n    color: #dc2626;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 2254:
/*!************************************************************************!*\
  !*** ./src/app/features/dashboard/dashboard.component.scss?ngResource ***!
  \************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.dashboard-container {
  padding: 24px;
  min-height: 100vh;
  background: #f5f7fa;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}
.dashboard-header h1 {
  font-size: 28px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}
.dashboard-header .refresh-btn {
  padding: 8px 20px;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}
.dashboard-header .refresh-btn:hover:not(:disabled) {
  background: #f9fafb;
  border-color: #d1d5db;
  transform: translateY(-1px);
}
.dashboard-header .refresh-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.loading-overlay {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}
.loading-overlay .spinner {
  width: 50px;
  height: 50px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
}

.charts-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
}

.bottom-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
}

.chart-card, .notifications-card, .battery-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}
.chart-card h3, .notifications-card h3, .battery-card h3 {
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  margin: 0;
  padding: 16px;
  border-bottom: 1px solid #f3f4f6;
}

.map-section {
  background: white;
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 1024px) {
  .charts-row, .bottom-row {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 768px) {
  .dashboard-container {
    padding: 16px;
  }
  .stats-grid {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  }
  .dashboard-header {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }
  .dashboard-header h1 {
    text-align: center;
  }
  .dashboard-header .refresh-btn {
    width: 100%;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/dashboard/dashboard.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,iBAAA;EACA,mBAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AACJ;AAEE;EACE,iBAAA;EACA,iBAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AAAJ;AAEI;EACE,mBAAA;EACA,qBAAA;EACA,2BAAA;AAAN;AAGI;EACE,YAAA;EACA,mBAAA;AADN;;AAMA;EACE,aAAA;EACA,uBAAA;EACA,mBAAA;EACA,iBAAA;AAHF;AAKE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AAHJ;;AAOA;EACE,aAAA;EACA,2DAAA;EACA,SAAA;EACA,mBAAA;AAJF;;AAOA;EACE,aAAA;EACA,2DAAA;EACA,SAAA;EACA,mBAAA;AAJF;;AAOA;EACE,aAAA;EACA,2DAAA;EACA,SAAA;EACA,mBAAA;AAJF;;AAOA;EACE,iBAAA;EACA,mBAAA;EACA,wCAAA;EACA,gBAAA;AAJF;AAME;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;EACA,aAAA;EACA,gCAAA;AAJJ;;AAQA;EACE,iBAAA;EACA,mBAAA;EACA,wCAAA;EACA,gBAAA;AALF;;AAQA;EACE;IAAK,yBAAA;EAJL;AACF;AAOA;EACE;IACE,0BAAA;EALF;AACF;AAQA;EACE;IACE,aAAA;EANF;EASA;IACE,2DAAA;EAPF;EAUA;IACE,sBAAA;IACA,SAAA;IACA,oBAAA;EARF;EAUE;IACE,kBAAA;EARJ;EAWE;IACE,WAAA;EATJ;AACF","sourcesContent":[".dashboard-container {\r\n  padding: 24px;\r\n  min-height: 100vh;\r\n  background: #f5f7fa;\r\n}\r\n\r\n.dashboard-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n  \r\n  h1 {\r\n    font-size: 28px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0;\r\n  }\r\n  \r\n  .refresh-btn {\r\n    padding: 8px 20px;\r\n    background: white;\r\n    border: 1px solid #e5e7eb;\r\n    border-radius: 8px;\r\n    font-size: 14px;\r\n    font-weight: 500;\r\n    cursor: pointer;\r\n    transition: all 0.2s;\r\n    \r\n    &:hover:not(:disabled) {\r\n      background: #f9fafb;\r\n      border-color: #d1d5db;\r\n      transform: translateY(-1px);\r\n    }\r\n    \r\n    &:disabled {\r\n      opacity: 0.5;\r\n      cursor: not-allowed;\r\n    }\r\n  }\r\n}\r\n\r\n.loading-overlay {\r\n  display: flex;\r\n  justify-content: center;\r\n  align-items: center;\r\n  min-height: 400px;\r\n  \r\n  .spinner {\r\n    width: 50px;\r\n    height: 50px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n  }\r\n}\r\n\r\n.stats-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\r\n  gap: 20px;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.charts-row {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));\r\n  gap: 20px;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.bottom-row {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));\r\n  gap: 20px;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.chart-card, .notifications-card, .battery-card {\r\n  background: white;\r\n  border-radius: 16px;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n  overflow: hidden;\r\n  \r\n  h3 {\r\n    font-size: 16px;\r\n    font-weight: 600;\r\n    color: #374151;\r\n    margin: 0;\r\n    padding: 16px;\r\n    border-bottom: 1px solid #f3f4f6;\r\n  }\r\n}\r\n\r\n.map-section {\r\n  background: white;\r\n  border-radius: 16px;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n  overflow: hidden;\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n// Responsive\r\n@media (max-width: 1024px) {\r\n  .charts-row, .bottom-row {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .dashboard-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .stats-grid {\r\n    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\r\n  }\r\n  \r\n  .dashboard-header {\r\n    flex-direction: column;\r\n    gap: 12px;\r\n    align-items: stretch;\r\n    \r\n    h1 {\r\n      text-align: center;\r\n    }\r\n    \r\n    .refresh-btn {\r\n      width: 100%;\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 3151:
/*!***********************************************************************************************!*\
  !*** ./src/app/features/devices/components/device-card/device-card.component.scss?ngResource ***!
  \***********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.device-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s;
}
.device-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
.card-header .device-icon {
  font-size: 28px;
}
.card-header .status-badge {
  padding: 4px 8px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}
.card-header .status-badge.online {
  background: rgba(16, 185, 129, 0.2);
}
.card-header .status-badge.offline {
  background: rgba(239, 68, 68, 0.2);
}

.card-body {
  padding: 16px;
}
.card-body .device-name {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 4px 0;
}
.card-body .device-phone {
  font-size: 12px;
  color: #6b7280;
  margin: 0 0 12px 0;
}
.card-body .device-stats {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
}
.card-body .device-stats .stat {
  display: flex;
  align-items: center;
  gap: 6px;
}
.card-body .device-stats .stat .stat-icon {
  font-size: 16px;
}
.card-body .device-stats .stat .stat-value {
  font-size: 14px;
  font-weight: 500;
}
.card-body .battery-bar {
  height: 6px;
  background: #e5e7eb;
  border-radius: 3px;
  overflow: hidden;
}
.card-body .battery-bar .battery-fill {
  height: 100%;
  transition: width 0.3s;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #f9fafb;
  border-top: 1px solid #f3f4f6;
}
.card-footer .last-connection {
  font-size: 11px;
  color: #9ca3af;
}
.card-footer .card-actions {
  display: flex;
  gap: 8px;
}
.card-footer .card-actions .action-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  padding: 4px;
  border-radius: 6px;
  transition: all 0.2s;
}
.card-footer .card-actions .action-btn.edit:hover {
  background: #e0e7ff;
}
.card-footer .card-actions .action-btn.delete:hover {
  background: #fee2e2;
}`, "",{"version":3,"sources":["webpack://./src/app/features/devices/components/device-card/device-card.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;EACA,wCAAA;EACA,eAAA;EACA,oBAAA;AACF;AACE;EACE,2BAAA;EACA,+CAAA;AACJ;;AAGA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,aAAA;EACA,6DAAA;EACA,YAAA;AAAF;AAEE;EACE,eAAA;AAAJ;AAGE;EACE,gBAAA;EACA,mBAAA;EACA,eAAA;EACA,gBAAA;AADJ;AAGI;EACE,mCAAA;AADN;AAII;EACE,kCAAA;AAFN;;AAOA;EACE,aAAA;AAJF;AAME;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,iBAAA;AAJJ;AAOE;EACE,eAAA;EACA,cAAA;EACA,kBAAA;AALJ;AAQE;EACE,aAAA;EACA,SAAA;EACA,mBAAA;AANJ;AAQI;EACE,aAAA;EACA,mBAAA;EACA,QAAA;AANN;AAQM;EACE,eAAA;AANR;AASM;EACE,eAAA;EACA,gBAAA;AAPR;AAYE;EACE,WAAA;EACA,mBAAA;EACA,kBAAA;EACA,gBAAA;AAVJ;AAYI;EACE,YAAA;EACA,sBAAA;AAVN;;AAeA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,kBAAA;EACA,mBAAA;EACA,6BAAA;AAZF;AAcE;EACE,eAAA;EACA,cAAA;AAZJ;AAeE;EACE,aAAA;EACA,QAAA;AAbJ;AAeI;EACE,gBAAA;EACA,YAAA;EACA,eAAA;EACA,eAAA;EACA,YAAA;EACA,kBAAA;EACA,oBAAA;AAbN;AAeM;EACE,mBAAA;AAbR;AAgBM;EACE,mBAAA;AAdR","sourcesContent":[".device-card {\r\n  background: white;\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover {\r\n    transform: translateY(-4px);\r\n    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);\r\n  }\r\n}\r\n\r\n.card-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 16px;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  color: white;\r\n  \r\n  .device-icon {\r\n    font-size: 28px;\r\n  }\r\n  \r\n  .status-badge {\r\n    padding: 4px 8px;\r\n    border-radius: 20px;\r\n    font-size: 12px;\r\n    font-weight: 500;\r\n    \r\n    &.online {\r\n      background: rgba(16, 185, 129, 0.2);\r\n    }\r\n    \r\n    &.offline {\r\n      background: rgba(239, 68, 68, 0.2);\r\n    }\r\n  }\r\n}\r\n\r\n.card-body {\r\n  padding: 16px;\r\n  \r\n  .device-name {\r\n    font-size: 18px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0 0 4px 0;\r\n  }\r\n  \r\n  .device-phone {\r\n    font-size: 12px;\r\n    color: #6b7280;\r\n    margin: 0 0 12px 0;\r\n  }\r\n  \r\n  .device-stats {\r\n    display: flex;\r\n    gap: 16px;\r\n    margin-bottom: 12px;\r\n    \r\n    .stat {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 6px;\r\n      \r\n      .stat-icon {\r\n        font-size: 16px;\r\n      }\r\n      \r\n      .stat-value {\r\n        font-size: 14px;\r\n        font-weight: 500;\r\n      }\r\n    }\r\n  }\r\n  \r\n  .battery-bar {\r\n    height: 6px;\r\n    background: #e5e7eb;\r\n    border-radius: 3px;\r\n    overflow: hidden;\r\n    \r\n    .battery-fill {\r\n      height: 100%;\r\n      transition: width 0.3s;\r\n    }\r\n  }\r\n}\r\n\r\n.card-footer {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 12px 16px;\r\n  background: #f9fafb;\r\n  border-top: 1px solid #f3f4f6;\r\n  \r\n  .last-connection {\r\n    font-size: 11px;\r\n    color: #9ca3af;\r\n  }\r\n  \r\n  .card-actions {\r\n    display: flex;\r\n    gap: 8px;\r\n    \r\n    .action-btn {\r\n      background: none;\r\n      border: none;\r\n      cursor: pointer;\r\n      font-size: 16px;\r\n      padding: 4px;\r\n      border-radius: 6px;\r\n      transition: all 0.2s;\r\n      \r\n      &.edit:hover {\r\n        background: #e0e7ff;\r\n      }\r\n      \r\n      &.delete:hover {\r\n        background: #fee2e2;\r\n      }\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 2869:
/*!*****************************************************************************************************!*\
  !*** ./src/app/features/devices/components/device-filters/device-filters.component.scss?ngResource ***!
  \*****************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.device-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: white;
  border-radius: 12px;
  margin-bottom: 20px;
}

.search-box {
  flex: 1;
  min-width: 200px;
  position: relative;
}
.search-box .search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 14px;
}
.search-box .search-input {
  width: 100%;
  padding: 10px 12px 10px 36px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
}
.search-box .search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 8px;
}
.filter-group .filter-label {
  font-size: 13px;
  font-weight: 500;
  color: #6b7280;
}
.filter-group .filter-buttons {
  display: flex;
  gap: 4px;
}

.filter-btn {
  padding: 6px 12px;
  background: #f3f4f6;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}
.filter-btn:hover {
  background: #e5e7eb;
}
.filter-btn.active {
  background: #667eea;
  color: white;
}

.reset-btn {
  padding: 6px 16px;
  background: none;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}
.reset-btn:hover {
  background: #f3f4f6;
}

@media (max-width: 768px) {
  .device-filters {
    flex-direction: column;
    align-items: stretch;
  }
  .filter-group {
    justify-content: space-between;
  }
  .reset-btn {
    width: 100%;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/devices/components/device-filters/device-filters.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,eAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;EACA,mBAAA;AACF;;AAEA;EACE,OAAA;EACA,gBAAA;EACA,kBAAA;AACF;AACE;EACE,kBAAA;EACA,UAAA;EACA,QAAA;EACA,2BAAA;EACA,eAAA;AACJ;AAEE;EACE,WAAA;EACA,4BAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;AAAJ;AAEI;EACE,aAAA;EACA,qBAAA;EACA,8CAAA;AAAN;;AAKA;EACE,aAAA;EACA,mBAAA;EACA,QAAA;AAFF;AAIE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;AAFJ;AAKE;EACE,aAAA;EACA,QAAA;AAHJ;;AAOA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;EACA,oBAAA;AAJF;AAME;EACE,mBAAA;AAJJ;AAOE;EACE,mBAAA;EACA,YAAA;AALJ;;AASA;EACE,iBAAA;EACA,gBAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;EACA,oBAAA;AANF;AAQE;EACE,mBAAA;AANJ;;AAUA;EACE;IACE,sBAAA;IACA,oBAAA;EAPF;EAUA;IACE,8BAAA;EARF;EAWA;IACE,WAAA;EATF;AACF","sourcesContent":[".device-filters {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 16px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.search-box {\r\n  flex: 1;\r\n  min-width: 200px;\r\n  position: relative;\r\n  \r\n  .search-icon {\r\n    position: absolute;\r\n    left: 12px;\r\n    top: 50%;\r\n    transform: translateY(-50%);\r\n    font-size: 14px;\r\n  }\r\n  \r\n  .search-input {\r\n    width: 100%;\r\n    padding: 10px 12px 10px 36px;\r\n    border: 1px solid #e5e7eb;\r\n    border-radius: 8px;\r\n    font-size: 14px;\r\n    \r\n    &:focus {\r\n      outline: none;\r\n      border-color: #667eea;\r\n      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\r\n    }\r\n  }\r\n}\r\n\r\n.filter-group {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  \r\n  .filter-label {\r\n    font-size: 13px;\r\n    font-weight: 500;\r\n    color: #6b7280;\r\n  }\r\n  \r\n  .filter-buttons {\r\n    display: flex;\r\n    gap: 4px;\r\n  }\r\n}\r\n\r\n.filter-btn {\r\n  padding: 6px 12px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 6px;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n  transition: all 0.2s;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n  \r\n  &.active {\r\n    background: #667eea;\r\n    color: white;\r\n  }\r\n}\r\n\r\n.reset-btn {\r\n  padding: 6px 16px;\r\n  background: none;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 6px;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n  transition: all 0.2s;\r\n  \r\n  &:hover {\r\n    background: #f3f4f6;\r\n  }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .device-filters {\r\n    flex-direction: column;\r\n    align-items: stretch;\r\n  }\r\n  \r\n  .filter-group {\r\n    justify-content: space-between;\r\n  }\r\n  \r\n  .reset-btn {\r\n    width: 100%;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 2243:
/*!**********************************************************************************************!*\
  !*** ./src/app/features/devices/pages/device-detail/device-detail.component.scss?ngResource ***!
  \**********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.device-detail-container {
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.back-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}
.back-btn:hover {
  background: #e5e7eb;
}

.action-buttons {
  display: flex;
  gap: 12px;
}

.edit-btn, .delete-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}

.edit-btn {
  background: #3b82f6;
  color: white;
}
.edit-btn:hover {
  background: #2563eb;
}

.delete-btn {
  background: #ef4444;
  color: white;
}
.delete-btn:hover {
  background: #dc2626;
}

.detail-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.device-header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
.device-header .device-icon {
  font-size: 48px;
}
.device-header .device-info {
  flex: 1;
}
.device-header .device-info h1 {
  font-size: 28px;
  margin: 0 0 8px 0;
}
.device-header .device-info .phone-ref {
  opacity: 0.8;
  font-size: 14px;
}
.device-header .status-badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}
.device-header .status-badge.online {
  background: rgba(16, 185, 129, 0.2);
}
.device-header .status-badge.offline {
  background: rgba(239, 68, 68, 0.2);
}

.device-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  padding: 24px;
  background: #f9fafb;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: white;
  border-radius: 12px;
}
.stat-card .stat-icon {
  font-size: 32px;
}
.stat-card .stat-info {
  flex: 1;
}
.stat-card .stat-info .stat-value {
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
}
.stat-card .stat-info .stat-label {
  font-size: 12px;
  color: #6b7280;
  margin-top: 4px;
}

.battery-bar {
  width: 100%;
  height: 6px;
  background: #e5e7eb;
  border-radius: 3px;
  overflow: hidden;
  margin-top: 8px;
}
.battery-bar .battery-fill {
  height: 100%;
  transition: width 0.3s;
}

.device-details {
  padding: 24px;
  border-bottom: 1px solid #f3f4f6;
}
.device-details h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #1f2937;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #f3f4f6;
}
.detail-item .detail-label {
  font-weight: 500;
  color: #6b7280;
}
.detail-item .detail-value {
  color: #1f2937;
}

.recent-locations {
  padding: 24px;
}
.recent-locations h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #1f2937;
}

.locations-list .location-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-bottom: 1px solid #f3f4f6;
}
.locations-list .location-item:hover {
  background: #f9fafb;
}
.locations-list .location-item .location-icon {
  font-size: 20px;
}
.locations-list .location-item .location-info {
  flex: 1;
}
.locations-list .location-item .location-info .location-coords {
  font-size: 14px;
  color: #1f2937;
}
.locations-list .location-item .location-info .location-time {
  font-size: 12px;
  color: #9ca3af;
  margin-top: 4px;
}

.loading-state {
  text-align: center;
  padding: 60px;
}
.loading-state .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 20px;
}
.loading-state p {
  color: #6b7280;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .device-detail-container {
    padding: 16px;
  }
  .device-header {
    flex-direction: column;
    text-align: center;
  }
  .device-stats {
    grid-template-columns: 1fr;
  }
  .details-grid {
    grid-template-columns: 1fr;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/devices/pages/device-detail/device-detail.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,iBAAA;EACA,cAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;AACF;;AAEA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AACF;AACE;EACE,mBAAA;AACJ;;AAGA;EACE,aAAA;EACA,SAAA;AAAF;;AAGA;EACE,iBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AAAF;;AAGA;EACE,mBAAA;EACA,YAAA;AAAF;AAEE;EACE,mBAAA;AAAJ;;AAIA;EACE,mBAAA;EACA,YAAA;AADF;AAGE;EACE,mBAAA;AADJ;;AAKA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;EACA,wCAAA;AAFF;;AAKA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,6DAAA;EACA,YAAA;AAFF;AAIE;EACE,eAAA;AAFJ;AAKE;EACE,OAAA;AAHJ;AAKI;EACE,eAAA;EACA,iBAAA;AAHN;AAMI;EACE,YAAA;EACA,eAAA;AAJN;AAQE;EACE,iBAAA;EACA,mBAAA;EACA,eAAA;EACA,gBAAA;AANJ;AAQI;EACE,mCAAA;AANN;AASI;EACE,kCAAA;AAPN;;AAYA;EACE,aAAA;EACA,2DAAA;EACA,SAAA;EACA,aAAA;EACA,mBAAA;AATF;;AAYA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;AATF;AAWE;EACE,eAAA;AATJ;AAYE;EACE,OAAA;AAVJ;AAYI;EACE,eAAA;EACA,gBAAA;EACA,cAAA;AAVN;AAaI;EACE,eAAA;EACA,cAAA;EACA,eAAA;AAXN;;AAgBA;EACE,WAAA;EACA,WAAA;EACA,mBAAA;EACA,kBAAA;EACA,gBAAA;EACA,eAAA;AAbF;AAeE;EACE,YAAA;EACA,sBAAA;AAbJ;;AAiBA;EACE,aAAA;EACA,gCAAA;AAdF;AAgBE;EACE,eAAA;EACA,mBAAA;EACA,cAAA;AAdJ;;AAkBA;EACE,aAAA;EACA,2DAAA;EACA,SAAA;AAfF;;AAkBA;EACE,aAAA;EACA,8BAAA;EACA,cAAA;EACA,gCAAA;AAfF;AAiBE;EACE,gBAAA;EACA,cAAA;AAfJ;AAkBE;EACE,cAAA;AAhBJ;;AAoBA;EACE,aAAA;AAjBF;AAmBE;EACE,eAAA;EACA,mBAAA;EACA,cAAA;AAjBJ;;AAsBE;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,gCAAA;AAnBJ;AAqBI;EACE,mBAAA;AAnBN;AAsBI;EACE,eAAA;AApBN;AAuBI;EACE,OAAA;AArBN;AAuBM;EACE,eAAA;EACA,cAAA;AArBR;AAwBM;EACE,eAAA;EACA,cAAA;EACA,eAAA;AAtBR;;AA4BA;EACE,kBAAA;EACA,aAAA;AAzBF;AA2BE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;EACA,mBAAA;AAzBJ;AA4BE;EACE,cAAA;AA1BJ;;AA8BA;EACE;IAAK,yBAAA;EA1BL;AACF;AA4BA;EACE;IACE,aAAA;EA1BF;EA6BA;IACE,sBAAA;IACA,kBAAA;EA3BF;EA8BA;IACE,0BAAA;EA5BF;EA+BA;IACE,0BAAA;EA7BF;AACF","sourcesContent":[".device-detail-container {\r\n  padding: 24px;\r\n  max-width: 1200px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.detail-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.back-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.action-buttons {\r\n  display: flex;\r\n  gap: 12px;\r\n}\r\n\r\n.edit-btn, .delete-btn {\r\n  padding: 8px 16px;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n}\r\n\r\n.edit-btn {\r\n  background: #3b82f6;\r\n  color: white;\r\n  \r\n  &:hover {\r\n    background: #2563eb;\r\n  }\r\n}\r\n\r\n.delete-btn {\r\n  background: #ef4444;\r\n  color: white;\r\n  \r\n  &:hover {\r\n    background: #dc2626;\r\n  }\r\n}\r\n\r\n.detail-card {\r\n  background: white;\r\n  border-radius: 16px;\r\n  overflow: hidden;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.device-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 20px;\r\n  padding: 24px;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  color: white;\r\n  \r\n  .device-icon {\r\n    font-size: 48px;\r\n  }\r\n  \r\n  .device-info {\r\n    flex: 1;\r\n    \r\n    h1 {\r\n      font-size: 28px;\r\n      margin: 0 0 8px 0;\r\n    }\r\n    \r\n    .phone-ref {\r\n      opacity: 0.8;\r\n      font-size: 14px;\r\n    }\r\n  }\r\n  \r\n  .status-badge {\r\n    padding: 6px 12px;\r\n    border-radius: 20px;\r\n    font-size: 14px;\r\n    font-weight: 500;\r\n    \r\n    &.online {\r\n      background: rgba(16, 185, 129, 0.2);\r\n    }\r\n    \r\n    &.offline {\r\n      background: rgba(239, 68, 68, 0.2);\r\n    }\r\n  }\r\n}\r\n\r\n.device-stats {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\r\n  gap: 20px;\r\n  padding: 24px;\r\n  background: #f9fafb;\r\n}\r\n\r\n.stat-card {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 16px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  \r\n  .stat-icon {\r\n    font-size: 32px;\r\n  }\r\n  \r\n  .stat-info {\r\n    flex: 1;\r\n    \r\n    .stat-value {\r\n      font-size: 20px;\r\n      font-weight: 600;\r\n      color: #1f2937;\r\n    }\r\n    \r\n    .stat-label {\r\n      font-size: 12px;\r\n      color: #6b7280;\r\n      margin-top: 4px;\r\n    }\r\n  }\r\n}\r\n\r\n.battery-bar {\r\n  width: 100%;\r\n  height: 6px;\r\n  background: #e5e7eb;\r\n  border-radius: 3px;\r\n  overflow: hidden;\r\n  margin-top: 8px;\r\n  \r\n  .battery-fill {\r\n    height: 100%;\r\n    transition: width 0.3s;\r\n  }\r\n}\r\n\r\n.device-details {\r\n  padding: 24px;\r\n  border-bottom: 1px solid #f3f4f6;\r\n  \r\n  h3 {\r\n    font-size: 18px;\r\n    margin-bottom: 20px;\r\n    color: #1f2937;\r\n  }\r\n}\r\n\r\n.details-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\r\n  gap: 16px;\r\n}\r\n\r\n.detail-item {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  padding: 8px 0;\r\n  border-bottom: 1px solid #f3f4f6;\r\n  \r\n  .detail-label {\r\n    font-weight: 500;\r\n    color: #6b7280;\r\n  }\r\n  \r\n  .detail-value {\r\n    color: #1f2937;\r\n  }\r\n}\r\n\r\n.recent-locations {\r\n  padding: 24px;\r\n  \r\n  h3 {\r\n    font-size: 18px;\r\n    margin-bottom: 20px;\r\n    color: #1f2937;\r\n  }\r\n}\r\n\r\n.locations-list {\r\n  .location-item {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 12px;\r\n    padding: 12px;\r\n    border-bottom: 1px solid #f3f4f6;\r\n    \r\n    &:hover {\r\n      background: #f9fafb;\r\n    }\r\n    \r\n    .location-icon {\r\n      font-size: 20px;\r\n    }\r\n    \r\n    .location-info {\r\n      flex: 1;\r\n      \r\n      .location-coords {\r\n        font-size: 14px;\r\n        color: #1f2937;\r\n      }\r\n      \r\n      .location-time {\r\n        font-size: 12px;\r\n        color: #9ca3af;\r\n        margin-top: 4px;\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n.loading-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n    margin: 0 auto 20px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .device-detail-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .device-header {\r\n    flex-direction: column;\r\n    text-align: center;\r\n  }\r\n  \r\n  .device-stats {\r\n    grid-template-columns: 1fr;\r\n  }\r\n  \r\n  .details-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 9595:
/*!******************************************************************************************!*\
  !*** ./src/app/features/devices/pages/device-form/device-form.component.scss?ngResource ***!
  \******************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.device-form-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 24px;
}

.form-header {
  margin-bottom: 24px;
}
.form-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
}

.loading-state {
  text-align: center;
  padding: 60px;
}
.loading-state .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 20px;
}
.loading-state p {
  color: #6b7280;
}

.form-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 20px;
}
.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #374151;
}
.form-group input, .form-group select, .form-group textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s;
}
.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.form-group input.is-invalid, .form-group select.is-invalid, .form-group textarea.is-invalid {
  border-color: #ef4444;
}
.form-group .hint {
  display: block;
  font-size: 12px;
  color: #9ca3af;
  margin-top: 4px;
}
.form-group .error {
  display: block;
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e5e7eb;
}

.btn-cancel {
  padding: 10px 20px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}
.btn-cancel:hover {
  background: #e5e7eb;
}

.btn-submit {
  padding: 10px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}
.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}
.btn-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .device-form-container {
    padding: 16px;
  }
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .form-actions {
    flex-direction: column;
  }
  .form-actions button {
    width: 100%;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/devices/pages/device-form/device-form.component.scss"],"names":[],"mappings":"AAAA;EACE,gBAAA;EACA,cAAA;EACA,aAAA;AACF;;AAEA;EACE,mBAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;AACJ;;AAGA;EACE,kBAAA;EACA,aAAA;AAAF;AAEE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;EACA,mBAAA;AAAJ;AAGE;EACE,cAAA;AADJ;;AAKA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;EACA,wCAAA;AAFF;;AAKA;EACE,mBAAA;AAFF;AAIE;EACE,cAAA;EACA,kBAAA;EACA,gBAAA;EACA,cAAA;AAFJ;AAKE;EACE,WAAA;EACA,kBAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;EACA,oBAAA;AAHJ;AAKI;EACE,aAAA;EACA,qBAAA;EACA,8CAAA;AAHN;AAMI;EACE,qBAAA;AAJN;AAQE;EACE,cAAA;EACA,eAAA;EACA,cAAA;EACA,eAAA;AANJ;AASE;EACE,cAAA;EACA,eAAA;EACA,cAAA;EACA,eAAA;AAPJ;;AAWA;EACE,aAAA;EACA,2DAAA;EACA,SAAA;AARF;;AAWA;EACE,aAAA;EACA,yBAAA;EACA,SAAA;EACA,gBAAA;EACA,iBAAA;EACA,6BAAA;AARF;;AAWA;EACE,kBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AARF;AAUE;EACE,mBAAA;AARJ;;AAYA;EACE,kBAAA;EACA,6DAAA;EACA,YAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AATF;AAWE;EACE,2BAAA;EACA,+CAAA;AATJ;AAYE;EACE,YAAA;EACA,mBAAA;AAVJ;;AAcA;EACE;IAAK,yBAAA;EAVL;AACF;AAYA;EACE;IACE,aAAA;EAVF;EAaA;IACE,0BAAA;IACA,MAAA;EAXF;EAcA;IACE,sBAAA;EAZF;EAcE;IACE,WAAA;EAZJ;AACF","sourcesContent":[".device-form-container {\r\n  max-width: 800px;\r\n  margin: 0 auto;\r\n  padding: 24px;\r\n}\r\n\r\n.form-header {\r\n  margin-bottom: 24px;\r\n  \r\n  h1 {\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n  }\r\n}\r\n\r\n.loading-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n    margin: 0 auto 20px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n.form-card {\r\n  background: white;\r\n  border-radius: 16px;\r\n  padding: 24px;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.form-group {\r\n  margin-bottom: 20px;\r\n  \r\n  label {\r\n    display: block;\r\n    margin-bottom: 8px;\r\n    font-weight: 500;\r\n    color: #374151;\r\n  }\r\n  \r\n  input, select, textarea {\r\n    width: 100%;\r\n    padding: 10px 12px;\r\n    border: 1px solid #d1d5db;\r\n    border-radius: 8px;\r\n    font-size: 14px;\r\n    transition: all 0.3s;\r\n    \r\n    &:focus {\r\n      outline: none;\r\n      border-color: #667eea;\r\n      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\r\n    }\r\n    \r\n    &.is-invalid {\r\n      border-color: #ef4444;\r\n    }\r\n  }\r\n  \r\n  .hint {\r\n    display: block;\r\n    font-size: 12px;\r\n    color: #9ca3af;\r\n    margin-top: 4px;\r\n  }\r\n  \r\n  .error {\r\n    display: block;\r\n    font-size: 12px;\r\n    color: #ef4444;\r\n    margin-top: 4px;\r\n  }\r\n}\r\n\r\n.form-row {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\r\n  gap: 20px;\r\n}\r\n\r\n.form-actions {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 12px;\r\n  margin-top: 24px;\r\n  padding-top: 24px;\r\n  border-top: 1px solid #e5e7eb;\r\n}\r\n\r\n.btn-cancel {\r\n  padding: 10px 20px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  cursor: pointer;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.btn-submit {\r\n  padding: 10px 24px;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  color: white;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover:not(:disabled) {\r\n    transform: translateY(-2px);\r\n    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);\r\n  }\r\n  \r\n  &:disabled {\r\n    opacity: 0.5;\r\n    cursor: not-allowed;\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .device-form-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .form-row {\r\n    grid-template-columns: 1fr;\r\n    gap: 0;\r\n  }\r\n  \r\n  .form-actions {\r\n    flex-direction: column;\r\n    \r\n    button {\r\n      width: 100%;\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 6359:
/*!******************************************************************************************!*\
  !*** ./src/app/features/devices/pages/device-list/device-list.component.scss?ngResource ***!
  \******************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.device-list-container {
  padding: 24px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}
.header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.btn-primary {
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.btn-secondary {
  padding: 10px 20px;
  background: #f3f4f6;
  color: #4b5563;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}
.btn-secondary:hover {
  background: #e5e7eb;
}

.loading-spinner {
  display: flex;
  justify-content: center;
  padding: 60px;
}
.loading-spinner .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.devices-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px;
  background: white;
  border-radius: 12px;
}
.empty-state .empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}
.empty-state p {
  color: #6b7280;
  margin-bottom: 20px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .device-list-container {
    padding: 16px;
  }
  .header {
    flex-direction: column;
    gap: 16px;
  }
  .header button {
    width: 100%;
  }
  .devices-grid {
    grid-template-columns: 1fr;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/devices/pages/device-list/device-list.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AACJ;;AAGA;EACE,kBAAA;EACA,6DAAA;EACA,YAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AAAF;AAEE;EACE,2BAAA;EACA,+CAAA;AAAJ;;AAIA;EACE,kBAAA;EACA,mBAAA;EACA,cAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AADF;AAGE;EACE,mBAAA;AADJ;;AAKA;EACE,aAAA;EACA,uBAAA;EACA,aAAA;AAFF;AAIE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AAFJ;;AAMA;EACE,aAAA;EACA,4DAAA;EACA,SAAA;EACA,gBAAA;AAHF;;AAMA;EACE,kBAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;AAHF;AAKE;EACE,eAAA;EACA,mBAAA;AAHJ;AAME;EACE,cAAA;EACA,mBAAA;AAJJ;;AAQA;EACE,aAAA;EACA,uBAAA;EACA,gBAAA;AALF;;AAQA;EACE;IAAK,yBAAA;EAJL;AACF;AAMA;EACE;IACE,aAAA;EAJF;EAOA;IACE,sBAAA;IACA,SAAA;EALF;EAOE;IACE,WAAA;EALJ;EASA;IACE,0BAAA;EAPF;AACF","sourcesContent":[".device-list-container {\r\n  padding: 24px;\r\n}\r\n\r\n.header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n  \r\n  h1 {\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0;\r\n  }\r\n}\r\n\r\n.btn-primary {\r\n  padding: 10px 20px;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  color: white;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover {\r\n    transform: translateY(-2px);\r\n    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);\r\n  }\r\n}\r\n\r\n.btn-secondary {\r\n  padding: 10px 20px;\r\n  background: #f3f4f6;\r\n  color: #4b5563;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.loading-spinner {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n  }\r\n}\r\n\r\n.devices-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));\r\n  gap: 20px;\r\n  margin-top: 20px;\r\n}\r\n\r\n.empty-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  \r\n  .empty-icon {\r\n    font-size: 64px;\r\n    margin-bottom: 16px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n    margin-bottom: 20px;\r\n  }\r\n}\r\n\r\n.pagination-container {\r\n  display: flex;\r\n  justify-content: center;\r\n  margin-top: 30px;\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .device-list-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .header {\r\n    flex-direction: column;\r\n    gap: 16px;\r\n    \r\n    button {\r\n      width: 100%;\r\n    }\r\n  }\r\n  \r\n  .devices-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 1622:
/*!********************************************************************************************!*\
  !*** ./src/app/features/geofence/components/zone-card/zone-card.component.scss?ngResource ***!
  \********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.zone-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s;
}
.zone-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
.card-header .zone-icon {
  font-size: 24px;
}
.card-header .zone-name {
  flex: 1;
  font-size: 16px;
  font-weight: 600;
}
.card-header .card-actions {
  display: flex;
  gap: 8px;
}
.card-header .card-actions .action-btn {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  padding: 4px 8px;
  transition: all 0.2s;
}
.card-header .card-actions .action-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}
.card-header .card-actions .action-btn.edit:hover {
  background: rgba(59, 130, 246, 0.8);
}
.card-header .card-actions .action-btn.delete:hover {
  background: rgba(239, 68, 68, 0.8);
}

.card-body {
  padding: 16px;
}
.card-body .zone-info .info-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #f3f4f6;
}
.card-body .zone-info .info-row:last-child {
  border-bottom: none;
}
.card-body .zone-info .info-row .info-label {
  font-size: 13px;
  color: #6b7280;
}
.card-body .zone-info .info-row .info-value {
  font-size: 13px;
  font-weight: 500;
  color: #1f2937;
}

.card-footer {
  padding: 12px 16px;
  background: #f9fafb;
  border-top: 1px solid #f3f4f6;
}
.card-footer .created-date {
  font-size: 11px;
  color: #9ca3af;
}`, "",{"version":3,"sources":["webpack://./src/app/features/geofence/components/zone-card/zone-card.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;EACA,wCAAA;EACA,eAAA;EACA,oBAAA;AACF;AACE;EACE,2BAAA;EACA,+CAAA;AACJ;;AAGA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,6DAAA;EACA,YAAA;AAAF;AAEE;EACE,eAAA;AAAJ;AAGE;EACE,OAAA;EACA,eAAA;EACA,gBAAA;AADJ;AAIE;EACE,aAAA;EACA,QAAA;AAFJ;AAII;EACE,oCAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;EACA,gBAAA;EACA,oBAAA;AAFN;AAIM;EACE,oCAAA;AAFR;AAKM;EACE,mCAAA;AAHR;AAMM;EACE,kCAAA;AAJR;;AAUA;EACE,aAAA;AAPF;AAUI;EACE,aAAA;EACA,8BAAA;EACA,cAAA;EACA,gCAAA;AARN;AAUM;EACE,mBAAA;AARR;AAWM;EACE,eAAA;EACA,cAAA;AATR;AAYM;EACE,eAAA;EACA,gBAAA;EACA,cAAA;AAVR;;AAgBA;EACE,kBAAA;EACA,mBAAA;EACA,6BAAA;AAbF;AAeE;EACE,eAAA;EACA,cAAA;AAbJ","sourcesContent":[".zone-card {\r\n  background: white;\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover {\r\n    transform: translateY(-4px);\r\n    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);\r\n  }\r\n}\r\n\r\n.card-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  padding: 16px;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  color: white;\r\n  \r\n  .zone-icon {\r\n    font-size: 24px;\r\n  }\r\n  \r\n  .zone-name {\r\n    flex: 1;\r\n    font-size: 16px;\r\n    font-weight: 600;\r\n  }\r\n  \r\n  .card-actions {\r\n    display: flex;\r\n    gap: 8px;\r\n    \r\n    .action-btn {\r\n      background: rgba(255, 255, 255, 0.2);\r\n      border: none;\r\n      border-radius: 6px;\r\n      cursor: pointer;\r\n      font-size: 14px;\r\n      padding: 4px 8px;\r\n      transition: all 0.2s;\r\n      \r\n      &:hover {\r\n        background: rgba(255, 255, 255, 0.3);\r\n      }\r\n      \r\n      &.edit:hover {\r\n        background: rgba(59, 130, 246, 0.8);\r\n      }\r\n      \r\n      &.delete:hover {\r\n        background: rgba(239, 68, 68, 0.8);\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n.card-body {\r\n  padding: 16px;\r\n  \r\n  .zone-info {\r\n    .info-row {\r\n      display: flex;\r\n      justify-content: space-between;\r\n      padding: 8px 0;\r\n      border-bottom: 1px solid #f3f4f6;\r\n      \r\n      &:last-child {\r\n        border-bottom: none;\r\n      }\r\n      \r\n      .info-label {\r\n        font-size: 13px;\r\n        color: #6b7280;\r\n      }\r\n      \r\n      .info-value {\r\n        font-size: 13px;\r\n        font-weight: 500;\r\n        color: #1f2937;\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n.card-footer {\r\n  padding: 12px 16px;\r\n  background: #f9fafb;\r\n  border-top: 1px solid #f3f4f6;\r\n  \r\n  .created-date {\r\n    font-size: 11px;\r\n    color: #9ca3af;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 7160:
/*!*******************************************************************************************!*\
  !*** ./src/app/features/geofence/pages/zone-detail/zone-detail.component.scss?ngResource ***!
  \*******************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.zone-detail-container {
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.back-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}
.back-btn:hover {
  background: #e5e7eb;
}

.action-buttons {
  display: flex;
  gap: 12px;
}

.edit-btn, .delete-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}

.edit-btn {
  background: #3b82f6;
  color: white;
}
.edit-btn:hover {
  background: #2563eb;
}

.delete-btn {
  background: #ef4444;
  color: white;
}
.delete-btn:hover {
  background: #dc2626;
}

.detail-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.zone-header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
.zone-header .zone-icon {
  font-size: 48px;
}
.zone-header .zone-info {
  flex: 1;
}
.zone-header .zone-info h1 {
  font-size: 28px;
  margin: 0 0 8px 0;
}
.zone-header .zone-info .zone-id {
  opacity: 0.8;
  font-size: 12px;
}

.zone-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  padding: 24px;
  background: #f9fafb;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: white;
  border-radius: 12px;
}
.stat-card .stat-icon {
  font-size: 32px;
}
.stat-card .stat-info {
  flex: 1;
}
.stat-card .stat-info .stat-value {
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
}
.stat-card .stat-info .stat-label {
  font-size: 12px;
  color: #6b7280;
  margin-top: 4px;
}

.map-section {
  padding: 24px;
  border-bottom: 1px solid #f3f4f6;
}
.map-section h3 {
  font-size: 18px;
  margin-bottom: 16px;
  color: #1f2937;
}

.map-container {
  height: 400px;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
}

.zone-details {
  padding: 24px;
}
.zone-details h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #1f2937;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #f3f4f6;
}
.detail-item .detail-label {
  font-weight: 500;
  color: #6b7280;
}
.detail-item .detail-value {
  color: #1f2937;
}

.loading-state {
  text-align: center;
  padding: 60px;
}
.loading-state .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 20px;
}
.loading-state p {
  color: #6b7280;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .zone-detail-container {
    padding: 16px;
  }
  .zone-header {
    flex-direction: column;
    text-align: center;
  }
  .zone-stats {
    grid-template-columns: 1fr;
  }
  .map-container {
    height: 300px;
  }
  .details-grid {
    grid-template-columns: 1fr;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/geofence/pages/zone-detail/zone-detail.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,iBAAA;EACA,cAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;AACF;;AAEA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AACF;AACE;EACE,mBAAA;AACJ;;AAGA;EACE,aAAA;EACA,SAAA;AAAF;;AAGA;EACE,iBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AAAF;;AAGA;EACE,mBAAA;EACA,YAAA;AAAF;AAEE;EACE,mBAAA;AAAJ;;AAIA;EACE,mBAAA;EACA,YAAA;AADF;AAGE;EACE,mBAAA;AADJ;;AAKA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;EACA,wCAAA;AAFF;;AAKA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,6DAAA;EACA,YAAA;AAFF;AAIE;EACE,eAAA;AAFJ;AAKE;EACE,OAAA;AAHJ;AAKI;EACE,eAAA;EACA,iBAAA;AAHN;AAMI;EACE,YAAA;EACA,eAAA;AAJN;;AASA;EACE,aAAA;EACA,2DAAA;EACA,SAAA;EACA,aAAA;EACA,mBAAA;AANF;;AASA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;AANF;AAQE;EACE,eAAA;AANJ;AASE;EACE,OAAA;AAPJ;AASI;EACE,eAAA;EACA,gBAAA;EACA,cAAA;AAPN;AAUI;EACE,eAAA;EACA,cAAA;EACA,eAAA;AARN;;AAaA;EACE,aAAA;EACA,gCAAA;AAVF;AAYE;EACE,eAAA;EACA,mBAAA;EACA,cAAA;AAVJ;;AAcA;EACE,aAAA;EACA,WAAA;EACA,mBAAA;EACA,gBAAA;AAXF;;AAcA;EACE,aAAA;AAXF;AAaE;EACE,eAAA;EACA,mBAAA;EACA,cAAA;AAXJ;;AAeA;EACE,aAAA;EACA,2DAAA;EACA,SAAA;AAZF;;AAeA;EACE,aAAA;EACA,8BAAA;EACA,cAAA;EACA,gCAAA;AAZF;AAcE;EACE,gBAAA;EACA,cAAA;AAZJ;AAeE;EACE,cAAA;AAbJ;;AAiBA;EACE,kBAAA;EACA,aAAA;AAdF;AAgBE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;EACA,mBAAA;AAdJ;AAiBE;EACE,cAAA;AAfJ;;AAmBA;EACE;IAAK,yBAAA;EAfL;AACF;AAiBA;EACE;IACE,aAAA;EAfF;EAkBA;IACE,sBAAA;IACA,kBAAA;EAhBF;EAmBA;IACE,0BAAA;EAjBF;EAoBA;IACE,aAAA;EAlBF;EAqBA;IACE,0BAAA;EAnBF;AACF","sourcesContent":[".zone-detail-container {\r\n  padding: 24px;\r\n  max-width: 1200px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.detail-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.back-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.action-buttons {\r\n  display: flex;\r\n  gap: 12px;\r\n}\r\n\r\n.edit-btn, .delete-btn {\r\n  padding: 8px 16px;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n}\r\n\r\n.edit-btn {\r\n  background: #3b82f6;\r\n  color: white;\r\n  \r\n  &:hover {\r\n    background: #2563eb;\r\n  }\r\n}\r\n\r\n.delete-btn {\r\n  background: #ef4444;\r\n  color: white;\r\n  \r\n  &:hover {\r\n    background: #dc2626;\r\n  }\r\n}\r\n\r\n.detail-card {\r\n  background: white;\r\n  border-radius: 16px;\r\n  overflow: hidden;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.zone-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 20px;\r\n  padding: 24px;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  color: white;\r\n  \r\n  .zone-icon {\r\n    font-size: 48px;\r\n  }\r\n  \r\n  .zone-info {\r\n    flex: 1;\r\n    \r\n    h1 {\r\n      font-size: 28px;\r\n      margin: 0 0 8px 0;\r\n    }\r\n    \r\n    .zone-id {\r\n      opacity: 0.8;\r\n      font-size: 12px;\r\n    }\r\n  }\r\n}\r\n\r\n.zone-stats {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\r\n  gap: 20px;\r\n  padding: 24px;\r\n  background: #f9fafb;\r\n}\r\n\r\n.stat-card {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 16px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  \r\n  .stat-icon {\r\n    font-size: 32px;\r\n  }\r\n  \r\n  .stat-info {\r\n    flex: 1;\r\n    \r\n    .stat-value {\r\n      font-size: 14px;\r\n      font-weight: 600;\r\n      color: #1f2937;\r\n    }\r\n    \r\n    .stat-label {\r\n      font-size: 12px;\r\n      color: #6b7280;\r\n      margin-top: 4px;\r\n    }\r\n  }\r\n}\r\n\r\n.map-section {\r\n  padding: 24px;\r\n  border-bottom: 1px solid #f3f4f6;\r\n  \r\n  h3 {\r\n    font-size: 18px;\r\n    margin-bottom: 16px;\r\n    color: #1f2937;\r\n  }\r\n}\r\n\r\n.map-container {\r\n  height: 400px;\r\n  width: 100%;\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n}\r\n\r\n.zone-details {\r\n  padding: 24px;\r\n  \r\n  h3 {\r\n    font-size: 18px;\r\n    margin-bottom: 20px;\r\n    color: #1f2937;\r\n  }\r\n}\r\n\r\n.details-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\r\n  gap: 16px;\r\n}\r\n\r\n.detail-item {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  padding: 8px 0;\r\n  border-bottom: 1px solid #f3f4f6;\r\n  \r\n  .detail-label {\r\n    font-weight: 500;\r\n    color: #6b7280;\r\n  }\r\n  \r\n  .detail-value {\r\n    color: #1f2937;\r\n  }\r\n}\r\n\r\n.loading-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n    margin: 0 auto 20px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .zone-detail-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .zone-header {\r\n    flex-direction: column;\r\n    text-align: center;\r\n  }\r\n  \r\n  .zone-stats {\r\n    grid-template-columns: 1fr;\r\n  }\r\n  \r\n  .map-container {\r\n    height: 300px;\r\n  }\r\n  \r\n  .details-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 7320:
/*!***************************************************************************************!*\
  !*** ./src/app/features/geofence/pages/zone-form/zone-form.component.scss?ngResource ***!
  \***************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.zone-form-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 24px;
}

.form-header {
  margin-bottom: 24px;
}
.form-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
}

.loading-state {
  text-align: center;
  padding: 60px;
}
.loading-state .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 20px;
}
.loading-state p {
  color: #6b7280;
}

.form-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 20px;
}
.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #374151;
}
.form-group input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s;
}
.form-group input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.form-group input.is-invalid {
  border-color: #ef4444;
}
.form-group .hint {
  display: block;
  font-size: 12px;
  color: #9ca3af;
  margin-top: 4px;
}
.form-group .error {
  display: block;
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e5e7eb;
}

.btn-cancel {
  padding: 10px 20px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}
.btn-cancel:hover {
  background: #e5e7eb;
}

.btn-submit {
  padding: 10px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}
.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}
.btn-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .zone-form-container {
    padding: 16px;
  }
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .form-actions {
    flex-direction: column;
  }
  .form-actions button {
    width: 100%;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/geofence/pages/zone-form/zone-form.component.scss"],"names":[],"mappings":"AAAA;EACE,gBAAA;EACA,cAAA;EACA,aAAA;AACF;;AAEA;EACE,mBAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;AACJ;;AAGA;EACE,kBAAA;EACA,aAAA;AAAF;AAEE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;EACA,mBAAA;AAAJ;AAGE;EACE,cAAA;AADJ;;AAKA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;EACA,wCAAA;AAFF;;AAKA;EACE,mBAAA;AAFF;AAIE;EACE,cAAA;EACA,kBAAA;EACA,gBAAA;EACA,cAAA;AAFJ;AAKE;EACE,WAAA;EACA,kBAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;EACA,oBAAA;AAHJ;AAKI;EACE,aAAA;EACA,qBAAA;EACA,8CAAA;AAHN;AAMI;EACE,qBAAA;AAJN;AAQE;EACE,cAAA;EACA,eAAA;EACA,cAAA;EACA,eAAA;AANJ;AASE;EACE,cAAA;EACA,eAAA;EACA,cAAA;EACA,eAAA;AAPJ;;AAWA;EACE,aAAA;EACA,2DAAA;EACA,SAAA;AARF;;AAWA;EACE,aAAA;EACA,yBAAA;EACA,SAAA;EACA,gBAAA;EACA,iBAAA;EACA,6BAAA;AARF;;AAWA;EACE,kBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AARF;AAUE;EACE,mBAAA;AARJ;;AAYA;EACE,kBAAA;EACA,6DAAA;EACA,YAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AATF;AAWE;EACE,2BAAA;EACA,+CAAA;AATJ;AAYE;EACE,YAAA;EACA,mBAAA;AAVJ;;AAcA;EACE;IAAK,yBAAA;EAVL;AACF;AAYA;EACE;IACE,aAAA;EAVF;EAaA;IACE,0BAAA;IACA,MAAA;EAXF;EAcA;IACE,sBAAA;EAZF;EAcE;IACE,WAAA;EAZJ;AACF","sourcesContent":[".zone-form-container {\r\n  max-width: 800px;\r\n  margin: 0 auto;\r\n  padding: 24px;\r\n}\r\n\r\n.form-header {\r\n  margin-bottom: 24px;\r\n  \r\n  h1 {\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n  }\r\n}\r\n\r\n.loading-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n    margin: 0 auto 20px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n.form-card {\r\n  background: white;\r\n  border-radius: 16px;\r\n  padding: 24px;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.form-group {\r\n  margin-bottom: 20px;\r\n  \r\n  label {\r\n    display: block;\r\n    margin-bottom: 8px;\r\n    font-weight: 500;\r\n    color: #374151;\r\n  }\r\n  \r\n  input {\r\n    width: 100%;\r\n    padding: 10px 12px;\r\n    border: 1px solid #d1d5db;\r\n    border-radius: 8px;\r\n    font-size: 14px;\r\n    transition: all 0.3s;\r\n    \r\n    &:focus {\r\n      outline: none;\r\n      border-color: #667eea;\r\n      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\r\n    }\r\n    \r\n    &.is-invalid {\r\n      border-color: #ef4444;\r\n    }\r\n  }\r\n  \r\n  .hint {\r\n    display: block;\r\n    font-size: 12px;\r\n    color: #9ca3af;\r\n    margin-top: 4px;\r\n  }\r\n  \r\n  .error {\r\n    display: block;\r\n    font-size: 12px;\r\n    color: #ef4444;\r\n    margin-top: 4px;\r\n  }\r\n}\r\n\r\n.form-row {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\r\n  gap: 20px;\r\n}\r\n\r\n.form-actions {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 12px;\r\n  margin-top: 24px;\r\n  padding-top: 24px;\r\n  border-top: 1px solid #e5e7eb;\r\n}\r\n\r\n.btn-cancel {\r\n  padding: 10px 20px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  cursor: pointer;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.btn-submit {\r\n  padding: 10px 24px;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  color: white;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover:not(:disabled) {\r\n    transform: translateY(-2px);\r\n    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);\r\n  }\r\n  \r\n  &:disabled {\r\n    opacity: 0.5;\r\n    cursor: not-allowed;\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .zone-form-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .form-row {\r\n    grid-template-columns: 1fr;\r\n    gap: 0;\r\n  }\r\n  \r\n  .form-actions {\r\n    flex-direction: column;\r\n    \r\n    button {\r\n      width: 100%;\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 2096:
/*!***************************************************************************************!*\
  !*** ./src/app/features/geofence/pages/zone-list/zone-list.component.scss?ngResource ***!
  \***************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.zone-list-container {
  padding: 24px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}
.header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.btn-primary {
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.btn-map {
  padding: 10px 20px;
  background: #10b981;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}
.btn-map:hover {
  background: #059669;
  transform: translateY(-2px);
}

.btn-secondary {
  padding: 10px 20px;
  background: #f3f4f6;
  color: #4b5563;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}
.btn-secondary:hover {
  background: #e5e7eb;
}

.search-bar {
  position: relative;
  margin-bottom: 20px;
}
.search-bar .search-input {
  width: 100%;
  padding: 12px 16px 12px 48px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  font-size: 14px;
}
.search-bar .search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.search-bar .search-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 18px;
}

.sort-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding: 12px;
  background: white;
  border-radius: 12px;
}
.sort-bar .sort-label {
  font-size: 13px;
  color: #6b7280;
}
.sort-bar .sort-btn {
  padding: 6px 12px;
  background: #f3f4f6;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}
.sort-bar .sort-btn:hover {
  background: #e5e7eb;
}

.loading-spinner {
  display: flex;
  justify-content: center;
  padding: 60px;
}
.loading-spinner .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.zones-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px;
  background: white;
  border-radius: 12px;
}
.empty-state .empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}
.empty-state p {
  color: #6b7280;
  margin-bottom: 20px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .zone-list-container {
    padding: 16px;
  }
  .header {
    flex-direction: column;
    gap: 16px;
  }
  .header .header-actions {
    width: 100%;
  }
  .header .header-actions button {
    flex: 1;
  }
  .zones-grid {
    grid-template-columns: 1fr;
  }
  .sort-bar {
    flex-wrap: wrap;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/geofence/pages/zone-list/zone-list.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AACJ;;AAGA;EACE,aAAA;EACA,SAAA;AAAF;;AAGA;EACE,kBAAA;EACA,6DAAA;EACA,YAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AAAF;AAEE;EACE,2BAAA;EACA,+CAAA;AAAJ;;AAIA;EACE,kBAAA;EACA,mBAAA;EACA,YAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AADF;AAGE;EACE,mBAAA;EACA,2BAAA;AADJ;;AAKA;EACE,kBAAA;EACA,mBAAA;EACA,cAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;AAFF;AAIE;EACE,mBAAA;AAFJ;;AAMA;EACE,kBAAA;EACA,mBAAA;AAHF;AAKE;EACE,WAAA;EACA,4BAAA;EACA,yBAAA;EACA,mBAAA;EACA,eAAA;AAHJ;AAKI;EACE,aAAA;EACA,qBAAA;EACA,8CAAA;AAHN;AAOE;EACE,kBAAA;EACA,UAAA;EACA,QAAA;EACA,2BAAA;EACA,eAAA;AALJ;;AASA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,mBAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;AANF;AAQE;EACE,eAAA;EACA,cAAA;AANJ;AASE;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;EACA,oBAAA;AAPJ;AASI;EACE,mBAAA;AAPN;;AAYA;EACE,aAAA;EACA,uBAAA;EACA,aAAA;AATF;AAWE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AATJ;;AAaA;EACE,aAAA;EACA,4DAAA;EACA,SAAA;EACA,gBAAA;AAVF;;AAaA;EACE,kBAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;AAVF;AAYE;EACE,eAAA;EACA,mBAAA;AAVJ;AAaE;EACE,cAAA;EACA,mBAAA;AAXJ;;AAeA;EACE,aAAA;EACA,uBAAA;EACA,gBAAA;AAZF;;AAeA;EACE;IAAK,yBAAA;EAXL;AACF;AAaA;EACE;IACE,aAAA;EAXF;EAcA;IACE,sBAAA;IACA,SAAA;EAZF;EAcE;IACE,WAAA;EAZJ;EAcI;IACE,OAAA;EAZN;EAiBA;IACE,0BAAA;EAfF;EAkBA;IACE,eAAA;EAhBF;AACF","sourcesContent":[".zone-list-container {\r\n  padding: 24px;\r\n}\r\n\r\n.header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n  \r\n  h1 {\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0;\r\n  }\r\n}\r\n\r\n.header-actions {\r\n  display: flex;\r\n  gap: 12px;\r\n}\r\n\r\n.btn-primary {\r\n  padding: 10px 20px;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  color: white;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover {\r\n    transform: translateY(-2px);\r\n    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);\r\n  }\r\n}\r\n\r\n.btn-map {\r\n  padding: 10px 20px;\r\n  background: #10b981;\r\n  color: white;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover {\r\n    background: #059669;\r\n    transform: translateY(-2px);\r\n  }\r\n}\r\n\r\n.btn-secondary {\r\n  padding: 10px 20px;\r\n  background: #f3f4f6;\r\n  color: #4b5563;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.search-bar {\r\n  position: relative;\r\n  margin-bottom: 20px;\r\n  \r\n  .search-input {\r\n    width: 100%;\r\n    padding: 12px 16px 12px 48px;\r\n    border: 1px solid #e5e7eb;\r\n    border-radius: 12px;\r\n    font-size: 14px;\r\n    \r\n    &:focus {\r\n      outline: none;\r\n      border-color: #667eea;\r\n      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\r\n    }\r\n  }\r\n  \r\n  .search-icon {\r\n    position: absolute;\r\n    left: 16px;\r\n    top: 50%;\r\n    transform: translateY(-50%);\r\n    font-size: 18px;\r\n  }\r\n}\r\n\r\n.sort-bar {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-bottom: 20px;\r\n  padding: 12px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  \r\n  .sort-label {\r\n    font-size: 13px;\r\n    color: #6b7280;\r\n  }\r\n  \r\n  .sort-btn {\r\n    padding: 6px 12px;\r\n    background: #f3f4f6;\r\n    border: none;\r\n    border-radius: 6px;\r\n    font-size: 12px;\r\n    cursor: pointer;\r\n    transition: all 0.2s;\r\n    \r\n    &:hover {\r\n      background: #e5e7eb;\r\n    }\r\n  }\r\n}\r\n\r\n.loading-spinner {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n  }\r\n}\r\n\r\n.zones-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));\r\n  gap: 20px;\r\n  margin-top: 20px;\r\n}\r\n\r\n.empty-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  \r\n  .empty-icon {\r\n    font-size: 64px;\r\n    margin-bottom: 16px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n    margin-bottom: 20px;\r\n  }\r\n}\r\n\r\n.pagination-container {\r\n  display: flex;\r\n  justify-content: center;\r\n  margin-top: 30px;\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .zone-list-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .header {\r\n    flex-direction: column;\r\n    gap: 16px;\r\n    \r\n    .header-actions {\r\n      width: 100%;\r\n      \r\n      button {\r\n        flex: 1;\r\n      }\r\n    }\r\n  }\r\n  \r\n  .zones-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n  \r\n  .sort-bar {\r\n    flex-wrap: wrap;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 7608:
/*!*************************************************************************************!*\
  !*** ./src/app/features/geofence/pages/zone-map/zone-map.component.scss?ngResource ***!
  \*************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.zone-map-container {
  padding: 24px;
  height: calc(100vh - 64px);
  display: flex;
  flex-direction: column;
}

.map-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.map-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.back-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}
.back-btn:hover {
  background: #e5e7eb;
}

.refresh-btn {
  padding: 8px 16px;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}
.refresh-btn:hover:not(:disabled) {
  background: #f9fafb;
}
.refresh-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.loading-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1000;
}
.loading-overlay .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.map-container {
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.map-legend {
  display: flex;
  gap: 24px;
  padding: 12px 16px;
  background: white;
  border-radius: 8px;
  margin-top: 16px;
}
.map-legend .legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #6b7280;
}
.map-legend .legend-item .legend-color {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  opacity: 0.5;
}
.map-legend .legend-item .legend-marker {
  font-size: 16px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .zone-map-container {
    padding: 16px;
  }
  .map-header {
    flex-wrap: wrap;
    gap: 12px;
  }
  .map-header h1 {
    order: 1;
    width: 100%;
    text-align: center;
  }
  .map-header .back-btn, .map-header .refresh-btn {
    order: 2;
    flex: 1;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/geofence/pages/zone-map/zone-map.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,0BAAA;EACA,aAAA;EACA,sBAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AACJ;;AAGA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AAAF;AAEE;EACE,mBAAA;AAAJ;;AAIA;EACE,iBAAA;EACA,iBAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AADF;AAGE;EACE,mBAAA;AADJ;AAIE;EACE,YAAA;EACA,mBAAA;AAFJ;;AAMA;EACE,kBAAA;EACA,QAAA;EACA,SAAA;EACA,gCAAA;EACA,aAAA;AAHF;AAKE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AAHJ;;AAOA;EACE,OAAA;EACA,mBAAA;EACA,gBAAA;EACA,wCAAA;AAJF;;AAOA;EACE,aAAA;EACA,SAAA;EACA,kBAAA;EACA,iBAAA;EACA,kBAAA;EACA,gBAAA;AAJF;AAME;EACE,aAAA;EACA,mBAAA;EACA,QAAA;EACA,eAAA;EACA,cAAA;AAJJ;AAMI;EACE,WAAA;EACA,YAAA;EACA,kBAAA;EACA,YAAA;AAJN;AAOI;EACE,eAAA;AALN;;AAUA;EACE;IAAK,yBAAA;EANL;AACF;AAQA;EACE;IACE,aAAA;EANF;EASA;IACE,eAAA;IACA,SAAA;EAPF;EASE;IACE,QAAA;IACA,WAAA;IACA,kBAAA;EAPJ;EAUE;IACE,QAAA;IACA,OAAA;EARJ;AACF","sourcesContent":[".zone-map-container {\r\n  padding: 24px;\r\n  height: calc(100vh - 64px);\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n.map-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 20px;\r\n  \r\n  h1 {\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0;\r\n  }\r\n}\r\n\r\n.back-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.refresh-btn {\r\n  padding: 8px 16px;\r\n  background: white;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  \r\n  &:hover:not(:disabled) {\r\n    background: #f9fafb;\r\n  }\r\n  \r\n  &:disabled {\r\n    opacity: 0.5;\r\n    cursor: not-allowed;\r\n  }\r\n}\r\n\r\n.loading-overlay {\r\n  position: absolute;\r\n  top: 50%;\r\n  left: 50%;\r\n  transform: translate(-50%, -50%);\r\n  z-index: 1000;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n  }\r\n}\r\n\r\n.map-container {\r\n  flex: 1;\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.map-legend {\r\n  display: flex;\r\n  gap: 24px;\r\n  padding: 12px 16px;\r\n  background: white;\r\n  border-radius: 8px;\r\n  margin-top: 16px;\r\n  \r\n  .legend-item {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 8px;\r\n    font-size: 14px;\r\n    color: #6b7280;\r\n    \r\n    .legend-color {\r\n      width: 20px;\r\n      height: 20px;\r\n      border-radius: 50%;\r\n      opacity: 0.5;\r\n    }\r\n    \r\n    .legend-marker {\r\n      font-size: 16px;\r\n    }\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .zone-map-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .map-header {\r\n    flex-wrap: wrap;\r\n    gap: 12px;\r\n    \r\n    h1 {\r\n      order: 1;\r\n      width: 100%;\r\n      text-align: center;\r\n    }\r\n    \r\n    .back-btn, .refresh-btn {\r\n      order: 2;\r\n      flex: 1;\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 7508:
/*!***********************************************************************************************************!*\
  !*** ./src/app/features/locations/components/location-filters/location-filters.component.scss?ngResource ***!
  \***********************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.location-filters {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
}

.filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.filter-group {
  flex: 1;
  min-width: 150px;
}

.filter-input, .filter-select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
}
.filter-input:focus, .filter-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.reset-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
}
.reset-btn:hover {
  background: #e5e7eb;
}

@media (max-width: 768px) {
  .filter-row {
    flex-direction: column;
    align-items: stretch;
  }
  .reset-btn {
    width: 100%;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/locations/components/location-filters/location-filters.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;EACA,mBAAA;AACF;;AAEA;EACE,aAAA;EACA,eAAA;EACA,SAAA;EACA,mBAAA;AACF;;AAEA;EACE,OAAA;EACA,gBAAA;AACF;;AAEA;EACE,WAAA;EACA,kBAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;AACF;AACE;EACE,aAAA;EACA,qBAAA;EACA,8CAAA;AACJ;;AAGA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AAAF;AAEE;EACE,mBAAA;AAAJ;;AAIA;EACE;IACE,sBAAA;IACA,oBAAA;EADF;EAIA;IACE,WAAA;EAFF;AACF","sourcesContent":[".location-filters {\r\n  background: white;\r\n  border-radius: 12px;\r\n  padding: 16px;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.filter-row {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 12px;\r\n  align-items: center;\r\n}\r\n\r\n.filter-group {\r\n  flex: 1;\r\n  min-width: 150px;\r\n}\r\n\r\n.filter-input, .filter-select {\r\n  width: 100%;\r\n  padding: 10px 12px;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  \r\n  &:focus {\r\n    outline: none;\r\n    border-color: #667eea;\r\n    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\r\n  }\r\n}\r\n\r\n.reset-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 13px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .filter-row {\r\n    flex-direction: column;\r\n    align-items: stretch;\r\n  }\r\n  \r\n  .reset-btn {\r\n    width: 100%;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 6520:
/*!*************************************************************************************************************!*\
  !*** ./src/app/features/locations/components/location-timeline/location-timeline.component.scss?ngResource ***!
  \*************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.location-timeline {
  padding: 16px;
}

.timeline-container {
  margin-bottom: 24px;
}

.timeline-date {
  margin-bottom: 12px;
}
.timeline-date .date-badge {
  display: inline-block;
  padding: 4px 12px;
  background: #667eea;
  color: white;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.timeline-items {
  position: relative;
  padding-left: 24px;
}
.timeline-items::before {
  content: "";
  position: absolute;
  left: 8px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #e5e7eb;
}

.timeline-item {
  position: relative;
  display: flex;
  margin-bottom: 16px;
}
.timeline-item:last-child {
  margin-bottom: 0;
}
.timeline-item .timeline-marker {
  position: absolute;
  left: -16px;
  top: 4px;
  width: 10px;
  height: 10px;
  background: #667eea;
  border-radius: 50%;
  border: 2px solid white;
  box-shadow: 0 0 0 2px #e5e7eb;
}
.timeline-item .timeline-content {
  flex: 1;
  background: white;
  padding: 12px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.timeline-item .timeline-content .timeline-time {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;
}
.timeline-item .timeline-content .timeline-coords {
  font-size: 13px;
  font-weight: 500;
  color: #1f2937;
  font-family: monospace;
}`, "",{"version":3,"sources":["webpack://./src/app/features/locations/components/location-timeline/location-timeline.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;AACF;;AAEA;EACE,mBAAA;AACF;;AAEA;EACE,mBAAA;AACF;AACE;EACE,qBAAA;EACA,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,mBAAA;EACA,eAAA;EACA,gBAAA;AACJ;;AAGA;EACE,kBAAA;EACA,kBAAA;AAAF;AAEE;EACE,WAAA;EACA,kBAAA;EACA,SAAA;EACA,MAAA;EACA,SAAA;EACA,UAAA;EACA,mBAAA;AAAJ;;AAIA;EACE,kBAAA;EACA,aAAA;EACA,mBAAA;AADF;AAGE;EACE,gBAAA;AADJ;AAIE;EACE,kBAAA;EACA,WAAA;EACA,QAAA;EACA,WAAA;EACA,YAAA;EACA,mBAAA;EACA,kBAAA;EACA,uBAAA;EACA,6BAAA;AAFJ;AAKE;EACE,OAAA;EACA,iBAAA;EACA,aAAA;EACA,kBAAA;EACA,wCAAA;AAHJ;AAKI;EACE,eAAA;EACA,cAAA;EACA,kBAAA;AAHN;AAMI;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,sBAAA;AAJN","sourcesContent":[".location-timeline {\r\n  padding: 16px;\r\n}\r\n\r\n.timeline-container {\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.timeline-date {\r\n  margin-bottom: 12px;\r\n  \r\n  .date-badge {\r\n    display: inline-block;\r\n    padding: 4px 12px;\r\n    background: #667eea;\r\n    color: white;\r\n    border-radius: 20px;\r\n    font-size: 12px;\r\n    font-weight: 500;\r\n  }\r\n}\r\n\r\n.timeline-items {\r\n  position: relative;\r\n  padding-left: 24px;\r\n  \r\n  &::before {\r\n    content: '';\r\n    position: absolute;\r\n    left: 8px;\r\n    top: 0;\r\n    bottom: 0;\r\n    width: 2px;\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.timeline-item {\r\n  position: relative;\r\n  display: flex;\r\n  margin-bottom: 16px;\r\n  \r\n  &:last-child {\r\n    margin-bottom: 0;\r\n  }\r\n  \r\n  .timeline-marker {\r\n    position: absolute;\r\n    left: -16px;\r\n    top: 4px;\r\n    width: 10px;\r\n    height: 10px;\r\n    background: #667eea;\r\n    border-radius: 50%;\r\n    border: 2px solid white;\r\n    box-shadow: 0 0 0 2px #e5e7eb;\r\n  }\r\n  \r\n  .timeline-content {\r\n    flex: 1;\r\n    background: white;\r\n    padding: 12px;\r\n    border-radius: 8px;\r\n    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n    \r\n    .timeline-time {\r\n      font-size: 12px;\r\n      color: #6b7280;\r\n      margin-bottom: 4px;\r\n    }\r\n    \r\n    .timeline-coords {\r\n      font-size: 13px;\r\n      font-weight: 500;\r\n      color: #1f2937;\r\n      font-family: monospace;\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 5218:
/*!****************************************************************************************************!*\
  !*** ./src/app/features/locations/pages/location-detail/location-detail.component.scss?ngResource ***!
  \****************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.location-detail-container {
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 24px;
}
.detail-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.back-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}
.back-btn:hover {
  background: #e5e7eb;
}

.detail-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.info-section {
  padding: 24px;
  border-bottom: 1px solid #f3f4f6;
}
.info-section h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #1f2937;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #f3f4f6;
}
.info-item .info-label {
  font-weight: 500;
  color: #6b7280;
}
.info-item .info-value {
  color: #1f2937;
  font-family: monospace;
}

.map-section {
  padding: 24px;
}
.map-section h3 {
  font-size: 18px;
  margin-bottom: 16px;
  color: #1f2937;
}

.map-container {
  height: 400px;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
}

.loading-state {
  text-align: center;
  padding: 60px;
}
.loading-state .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 20px;
}
.loading-state p {
  color: #6b7280;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .location-detail-container {
    padding: 16px;
  }
  .detail-header {
    flex-direction: column;
    text-align: center;
  }
  .info-grid {
    grid-template-columns: 1fr;
  }
  .map-container {
    height: 300px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/locations/pages/location-detail/location-detail.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,iBAAA;EACA,cAAA;AACF;;AAEA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,mBAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AACJ;;AAGA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AAAF;AAEE;EACE,mBAAA;AAAJ;;AAIA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;EACA,wCAAA;AADF;;AAIA;EACE,aAAA;EACA,gCAAA;AADF;AAGE;EACE,eAAA;EACA,mBAAA;EACA,cAAA;AADJ;;AAKA;EACE,aAAA;EACA,2DAAA;EACA,SAAA;AAFF;;AAKA;EACE,aAAA;EACA,8BAAA;EACA,cAAA;EACA,gCAAA;AAFF;AAIE;EACE,gBAAA;EACA,cAAA;AAFJ;AAKE;EACE,cAAA;EACA,sBAAA;AAHJ;;AAOA;EACE,aAAA;AAJF;AAME;EACE,eAAA;EACA,mBAAA;EACA,cAAA;AAJJ;;AAQA;EACE,aAAA;EACA,WAAA;EACA,mBAAA;EACA,gBAAA;AALF;;AAQA;EACE,kBAAA;EACA,aAAA;AALF;AAOE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;EACA,mBAAA;AALJ;AAQE;EACE,cAAA;AANJ;;AAUA;EACE;IAAK,yBAAA;EANL;AACF;AAQA;EACE;IACE,aAAA;EANF;EASA;IACE,sBAAA;IACA,kBAAA;EAPF;EAUA;IACE,0BAAA;EARF;EAWA;IACE,aAAA;EATF;AACF","sourcesContent":[".location-detail-container {\r\n  padding: 24px;\r\n  max-width: 1200px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.detail-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 20px;\r\n  margin-bottom: 24px;\r\n  \r\n  h1 {\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0;\r\n  }\r\n}\r\n\r\n.back-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.detail-card {\r\n  background: white;\r\n  border-radius: 16px;\r\n  overflow: hidden;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.info-section {\r\n  padding: 24px;\r\n  border-bottom: 1px solid #f3f4f6;\r\n  \r\n  h3 {\r\n    font-size: 18px;\r\n    margin-bottom: 20px;\r\n    color: #1f2937;\r\n  }\r\n}\r\n\r\n.info-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\r\n  gap: 16px;\r\n}\r\n\r\n.info-item {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  padding: 8px 0;\r\n  border-bottom: 1px solid #f3f4f6;\r\n  \r\n  .info-label {\r\n    font-weight: 500;\r\n    color: #6b7280;\r\n  }\r\n  \r\n  .info-value {\r\n    color: #1f2937;\r\n    font-family: monospace;\r\n  }\r\n}\r\n\r\n.map-section {\r\n  padding: 24px;\r\n  \r\n  h3 {\r\n    font-size: 18px;\r\n    margin-bottom: 16px;\r\n    color: #1f2937;\r\n  }\r\n}\r\n\r\n.map-container {\r\n  height: 400px;\r\n  width: 100%;\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n}\r\n\r\n.loading-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n    margin: 0 auto 20px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .location-detail-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .detail-header {\r\n    flex-direction: column;\r\n    text-align: center;\r\n  }\r\n  \r\n  .info-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n  \r\n  .map-container {\r\n    height: 300px;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 5850:
/*!************************************************************************************************!*\
  !*** ./src/app/features/locations/pages/location-list/location-list.component.scss?ngResource ***!
  \************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.location-list-container {
  padding: 24px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}
.header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.btn-map {
  padding: 10px 20px;
  background: #10b981;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}
.btn-map:hover {
  background: #059669;
  transform: translateY(-2px);
}

.filters-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: white;
  border-radius: 12px;
  margin-bottom: 20px;
}

.search-box {
  flex: 1;
  min-width: 200px;
  position: relative;
}
.search-box .search-input {
  width: 100%;
  padding: 10px 12px 10px 36px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
}
.search-box .search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.search-box .search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
}

.filter-group .filter-select, .filter-group .date-input {
  padding: 10px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  background: white;
}
.filter-group .filter-select:focus, .filter-group .date-input:focus {
  outline: none;
  border-color: #667eea;
}

.reset-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
}
.reset-btn:hover {
  background: #e5e7eb;
}

.loading-spinner {
  display: flex;
  justify-content: center;
  padding: 60px;
}
.loading-spinner .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.locations-table-container {
  background: white;
  border-radius: 12px;
  overflow-x: auto;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.locations-table {
  width: 100%;
  border-collapse: collapse;
}
.locations-table th, .locations-table td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid #f3f4f6;
}
.locations-table th {
  background: #f9fafb;
  font-weight: 600;
  color: #374151;
  font-size: 13px;
}
.locations-table tr:hover {
  background: #f9fafb;
}
.locations-table .device-name {
  font-weight: 500;
}
.locations-table .device-name .device-icon {
  margin-right: 8px;
}
.locations-table .coordinates {
  font-family: monospace;
  font-size: 13px;
}
.locations-table .timestamp {
  font-size: 13px;
  color: #6b7280;
}
.locations-table .zone-badge {
  display: inline-block;
  padding: 4px 10px;
  background: #dbeafe;
  color: #2563eb;
  border-radius: 20px;
  font-size: 12px;
}
.locations-table .no-zone-badge {
  display: inline-block;
  padding: 4px 10px;
  background: #f3f4f6;
  color: #6b7280;
  border-radius: 20px;
  font-size: 12px;
}
.locations-table .view-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
  padding: 4px 8px;
  border-radius: 6px;
}
.locations-table .view-btn:hover {
  background: #f3f4f6;
}

.empty-state {
  text-align: center;
  padding: 60px;
  background: white;
  border-radius: 12px;
}
.empty-state .empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}
.empty-state p {
  color: #6b7280;
  margin-bottom: 20px;
}

.btn-secondary {
  padding: 10px 20px;
  background: #f3f4f6;
  color: #4b5563;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
.btn-secondary:hover {
  background: #e5e7eb;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .location-list-container {
    padding: 16px;
  }
  .filters-bar {
    flex-direction: column;
    align-items: stretch;
  }
  .search-box, .filter-group, .reset-btn {
    width: 100%;
  }
  .locations-table {
    font-size: 12px;
  }
  .locations-table th, .locations-table td {
    padding: 10px 12px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/locations/pages/location-list/location-list.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AACJ;;AAGA;EACE,kBAAA;EACA,mBAAA;EACA,YAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AAAF;AAEE;EACE,mBAAA;EACA,2BAAA;AAAJ;;AAIA;EACE,aAAA;EACA,eAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;EACA,mBAAA;AADF;;AAIA;EACE,OAAA;EACA,gBAAA;EACA,kBAAA;AADF;AAGE;EACE,WAAA;EACA,4BAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;AADJ;AAGI;EACE,aAAA;EACA,qBAAA;EACA,8CAAA;AADN;AAKE;EACE,kBAAA;EACA,UAAA;EACA,QAAA;EACA,2BAAA;AAHJ;;AAQE;EACE,kBAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;EACA,iBAAA;AALJ;AAOI;EACE,aAAA;EACA,qBAAA;AALN;;AAUA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AAPF;AASE;EACE,mBAAA;AAPJ;;AAWA;EACE,aAAA;EACA,uBAAA;EACA,aAAA;AARF;AAUE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AARJ;;AAYA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;EACA,wCAAA;AATF;;AAYA;EACE,WAAA;EACA,yBAAA;AATF;AAWE;EACE,kBAAA;EACA,gBAAA;EACA,gCAAA;AATJ;AAYE;EACE,mBAAA;EACA,gBAAA;EACA,cAAA;EACA,eAAA;AAVJ;AAaE;EACE,mBAAA;AAXJ;AAcE;EACE,gBAAA;AAZJ;AAcI;EACE,iBAAA;AAZN;AAgBE;EACE,sBAAA;EACA,eAAA;AAdJ;AAiBE;EACE,eAAA;EACA,cAAA;AAfJ;AAkBE;EACE,qBAAA;EACA,iBAAA;EACA,mBAAA;EACA,cAAA;EACA,mBAAA;EACA,eAAA;AAhBJ;AAmBE;EACE,qBAAA;EACA,iBAAA;EACA,mBAAA;EACA,cAAA;EACA,mBAAA;EACA,eAAA;AAjBJ;AAoBE;EACE,gBAAA;EACA,YAAA;EACA,eAAA;EACA,eAAA;EACA,gBAAA;EACA,kBAAA;AAlBJ;AAoBI;EACE,mBAAA;AAlBN;;AAuBA;EACE,kBAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;AApBF;AAsBE;EACE,eAAA;EACA,mBAAA;AApBJ;AAuBE;EACE,cAAA;EACA,mBAAA;AArBJ;;AAyBA;EACE,kBAAA;EACA,mBAAA;EACA,cAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;AAtBF;AAwBE;EACE,mBAAA;AAtBJ;;AA0BA;EACE,aAAA;EACA,uBAAA;EACA,gBAAA;AAvBF;;AA0BA;EACE;IAAK,yBAAA;EAtBL;AACF;AAwBA;EACE;IACE,aAAA;EAtBF;EAyBA;IACE,sBAAA;IACA,oBAAA;EAvBF;EA0BA;IACE,WAAA;EAxBF;EA2BA;IACE,eAAA;EAzBF;EA2BE;IACE,kBAAA;EAzBJ;AACF","sourcesContent":[".location-list-container {\r\n  padding: 24px;\r\n}\r\n\r\n.header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n  \r\n  h1 {\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0;\r\n  }\r\n}\r\n\r\n.btn-map {\r\n  padding: 10px 20px;\r\n  background: #10b981;\r\n  color: white;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover {\r\n    background: #059669;\r\n    transform: translateY(-2px);\r\n  }\r\n}\r\n\r\n.filters-bar {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 12px;\r\n  padding: 16px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.search-box {\r\n  flex: 1;\r\n  min-width: 200px;\r\n  position: relative;\r\n  \r\n  .search-input {\r\n    width: 100%;\r\n    padding: 10px 12px 10px 36px;\r\n    border: 1px solid #e5e7eb;\r\n    border-radius: 8px;\r\n    font-size: 14px;\r\n    \r\n    &:focus {\r\n      outline: none;\r\n      border-color: #667eea;\r\n      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\r\n    }\r\n  }\r\n  \r\n  .search-icon {\r\n    position: absolute;\r\n    left: 12px;\r\n    top: 50%;\r\n    transform: translateY(-50%);\r\n  }\r\n}\r\n\r\n.filter-group {\r\n  .filter-select, .date-input {\r\n    padding: 10px 12px;\r\n    border: 1px solid #e5e7eb;\r\n    border-radius: 8px;\r\n    font-size: 14px;\r\n    background: white;\r\n    \r\n    &:focus {\r\n      outline: none;\r\n      border-color: #667eea;\r\n    }\r\n  }\r\n}\r\n\r\n.reset-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 13px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.loading-spinner {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n  }\r\n}\r\n\r\n.locations-table-container {\r\n  background: white;\r\n  border-radius: 12px;\r\n  overflow-x: auto;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.locations-table {\r\n  width: 100%;\r\n  border-collapse: collapse;\r\n  \r\n  th, td {\r\n    padding: 14px 16px;\r\n    text-align: left;\r\n    border-bottom: 1px solid #f3f4f6;\r\n  }\r\n  \r\n  th {\r\n    background: #f9fafb;\r\n    font-weight: 600;\r\n    color: #374151;\r\n    font-size: 13px;\r\n  }\r\n  \r\n  tr:hover {\r\n    background: #f9fafb;\r\n  }\r\n  \r\n  .device-name {\r\n    font-weight: 500;\r\n    \r\n    .device-icon {\r\n      margin-right: 8px;\r\n    }\r\n  }\r\n  \r\n  .coordinates {\r\n    font-family: monospace;\r\n    font-size: 13px;\r\n  }\r\n  \r\n  .timestamp {\r\n    font-size: 13px;\r\n    color: #6b7280;\r\n  }\r\n  \r\n  .zone-badge {\r\n    display: inline-block;\r\n    padding: 4px 10px;\r\n    background: #dbeafe;\r\n    color: #2563eb;\r\n    border-radius: 20px;\r\n    font-size: 12px;\r\n  }\r\n  \r\n  .no-zone-badge {\r\n    display: inline-block;\r\n    padding: 4px 10px;\r\n    background: #f3f4f6;\r\n    color: #6b7280;\r\n    border-radius: 20px;\r\n    font-size: 12px;\r\n  }\r\n  \r\n  .view-btn {\r\n    background: none;\r\n    border: none;\r\n    cursor: pointer;\r\n    font-size: 18px;\r\n    padding: 4px 8px;\r\n    border-radius: 6px;\r\n    \r\n    &:hover {\r\n      background: #f3f4f6;\r\n    }\r\n  }\r\n}\r\n\r\n.empty-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  \r\n  .empty-icon {\r\n    font-size: 64px;\r\n    margin-bottom: 16px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n    margin-bottom: 20px;\r\n  }\r\n}\r\n\r\n.btn-secondary {\r\n  padding: 10px 20px;\r\n  background: #f3f4f6;\r\n  color: #4b5563;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.pagination-container {\r\n  display: flex;\r\n  justify-content: center;\r\n  margin-top: 30px;\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .location-list-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .filters-bar {\r\n    flex-direction: column;\r\n    align-items: stretch;\r\n  }\r\n  \r\n  .search-box, .filter-group, .reset-btn {\r\n    width: 100%;\r\n  }\r\n  \r\n  .locations-table {\r\n    font-size: 12px;\r\n    \r\n    th, td {\r\n      padding: 10px 12px;\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 5912:
/*!**********************************************************************************************!*\
  !*** ./src/app/features/locations/pages/location-map/location-map.component.scss?ngResource ***!
  \**********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.location-map-container {
  padding: 24px;
  height: calc(100vh - 64px);
  display: flex;
  flex-direction: column;
}

.map-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 12px;
}
.map-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.back-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}
.back-btn:hover {
  background: #e5e7eb;
}

.map-controls {
  display: flex;
  gap: 12px;
  align-items: center;
}

.device-select {
  padding: 8px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: white;
  font-size: 14px;
}
.device-select:focus {
  outline: none;
  border-color: #667eea;
}

.trajectory-btn, .refresh-btn {
  padding: 8px 16px;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}
.trajectory-btn:hover:not(:disabled), .refresh-btn:hover:not(:disabled) {
  background: #f9fafb;
}
.trajectory-btn.active, .refresh-btn.active {
  background: #667eea;
  color: white;
  border-color: #667eea;
}
.trajectory-btn:disabled, .refresh-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.loading-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1000;
}
.loading-overlay .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.map-container {
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  min-height: 500px;
}

.map-info {
  display: flex;
  gap: 24px;
  padding: 12px 16px;
  background: white;
  border-radius: 8px;
  margin-top: 16px;
  flex-wrap: wrap;
}
.map-info .info-item {
  display: flex;
  gap: 8px;
  font-size: 13px;
}
.map-info .info-item .info-label {
  color: #6b7280;
}
.map-info .info-item .info-value {
  font-weight: 500;
  color: #1f2937;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .location-map-container {
    padding: 16px;
  }
  .map-header {
    flex-direction: column;
    align-items: stretch;
  }
  .map-header h1 {
    text-align: center;
  }
  .map-controls {
    flex-wrap: wrap;
  }
  .map-controls select, .map-controls button {
    flex: 1;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/locations/pages/location-map/location-map.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,0BAAA;EACA,aAAA;EACA,sBAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;EACA,eAAA;EACA,SAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AACJ;;AAGA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AAAF;AAEE;EACE,mBAAA;AAAJ;;AAIA;EACE,aAAA;EACA,SAAA;EACA,mBAAA;AADF;;AAIA;EACE,iBAAA;EACA,yBAAA;EACA,kBAAA;EACA,iBAAA;EACA,eAAA;AADF;AAGE;EACE,aAAA;EACA,qBAAA;AADJ;;AAKA;EACE,iBAAA;EACA,iBAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;EACA,oBAAA;AAFF;AAIE;EACE,mBAAA;AAFJ;AAKE;EACE,mBAAA;EACA,YAAA;EACA,qBAAA;AAHJ;AAME;EACE,YAAA;EACA,mBAAA;AAJJ;;AAQA;EACE,kBAAA;EACA,QAAA;EACA,SAAA;EACA,gCAAA;EACA,aAAA;AALF;AAOE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AALJ;;AASA;EACE,OAAA;EACA,mBAAA;EACA,gBAAA;EACA,wCAAA;EACA,iBAAA;AANF;;AASA;EACE,aAAA;EACA,SAAA;EACA,kBAAA;EACA,iBAAA;EACA,kBAAA;EACA,gBAAA;EACA,eAAA;AANF;AAQE;EACE,aAAA;EACA,QAAA;EACA,eAAA;AANJ;AAQI;EACE,cAAA;AANN;AASI;EACE,gBAAA;EACA,cAAA;AAPN;;AAYA;EACE;IAAK,yBAAA;EARL;AACF;AAUA;EACE;IACE,aAAA;EARF;EAWA;IACE,sBAAA;IACA,oBAAA;EATF;EAWE;IACE,kBAAA;EATJ;EAaA;IACE,eAAA;EAXF;EAaE;IACE,OAAA;EAXJ;AACF","sourcesContent":[".location-map-container {\r\n  padding: 24px;\r\n  height: calc(100vh - 64px);\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n.map-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 20px;\r\n  flex-wrap: wrap;\r\n  gap: 12px;\r\n  \r\n  h1 {\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0;\r\n  }\r\n}\r\n\r\n.back-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.map-controls {\r\n  display: flex;\r\n  gap: 12px;\r\n  align-items: center;\r\n}\r\n\r\n.device-select {\r\n  padding: 8px 12px;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  background: white;\r\n  font-size: 14px;\r\n  \r\n  &:focus {\r\n    outline: none;\r\n    border-color: #667eea;\r\n  }\r\n}\r\n\r\n.trajectory-btn, .refresh-btn {\r\n  padding: 8px 16px;\r\n  background: white;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  transition: all 0.2s;\r\n  \r\n  &:hover:not(:disabled) {\r\n    background: #f9fafb;\r\n  }\r\n  \r\n  &.active {\r\n    background: #667eea;\r\n    color: white;\r\n    border-color: #667eea;\r\n  }\r\n  \r\n  &:disabled {\r\n    opacity: 0.5;\r\n    cursor: not-allowed;\r\n  }\r\n}\r\n\r\n.loading-overlay {\r\n  position: absolute;\r\n  top: 50%;\r\n  left: 50%;\r\n  transform: translate(-50%, -50%);\r\n  z-index: 1000;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n  }\r\n}\r\n\r\n.map-container {\r\n  flex: 1;\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n  min-height: 500px;\r\n}\r\n\r\n.map-info {\r\n  display: flex;\r\n  gap: 24px;\r\n  padding: 12px 16px;\r\n  background: white;\r\n  border-radius: 8px;\r\n  margin-top: 16px;\r\n  flex-wrap: wrap;\r\n  \r\n  .info-item {\r\n    display: flex;\r\n    gap: 8px;\r\n    font-size: 13px;\r\n    \r\n    .info-label {\r\n      color: #6b7280;\r\n    }\r\n    \r\n    .info-value {\r\n      font-weight: 500;\r\n      color: #1f2937;\r\n    }\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .location-map-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .map-header {\r\n    flex-direction: column;\r\n    align-items: stretch;\r\n    \r\n    h1 {\r\n      text-align: center;\r\n    }\r\n  }\r\n  \r\n  .map-controls {\r\n    flex-wrap: wrap;\r\n    \r\n    select, button {\r\n      flex: 1;\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 9338:
/*!**************************************************************************************************!*\
  !*** ./src/app/features/locations/pages/location-track/location-track.component.scss?ngResource ***!
  \**************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.location-track-container {
  padding: 24px;
}

.track-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}
.track-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.back-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}
.back-btn:hover {
  background: #e5e7eb;
}

.device-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: #f3f4f6;
  border-radius: 8px;
  font-weight: 500;
}

.loading-state {
  text-align: center;
  padding: 60px;
}
.loading-state .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 20px;
}
.loading-state p {
  color: #6b7280;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.stat-card .stat-icon {
  font-size: 32px;
}
.stat-card .stat-info .stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
}
.stat-card .stat-info .stat-label {
  font-size: 13px;
  color: #6b7280;
  margin-top: 4px;
}

.map-container {
  margin-bottom: 24px;
}
.map-container .map {
  height: 400px;
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.chart-container {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  height: 300px;
}

.empty-state {
  text-align: center;
  padding: 60px;
  background: white;
  border-radius: 12px;
}
.empty-state .empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}
.empty-state p {
  color: #6b7280;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .location-track-container {
    padding: 16px;
  }
  .track-header {
    flex-direction: column;
    text-align: center;
  }
  .stats-cards {
    grid-template-columns: 1fr;
  }
  .map-container .map {
    height: 300px;
  }
  .chart-container {
    height: 250px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/locations/pages/location-track/location-track.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;EACA,eAAA;EACA,SAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AACJ;;AAGA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AAAF;AAEE;EACE,mBAAA;AAAJ;;AAIA;EACE,aAAA;EACA,mBAAA;EACA,QAAA;EACA,iBAAA;EACA,mBAAA;EACA,kBAAA;EACA,gBAAA;AADF;;AAIA;EACE,kBAAA;EACA,aAAA;AADF;AAGE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;EACA,mBAAA;AADJ;AAIE;EACE,cAAA;AAFJ;;AAMA;EACE,aAAA;EACA,2DAAA;EACA,SAAA;EACA,mBAAA;AAHF;;AAMA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;EACA,wCAAA;AAHF;AAKE;EACE,eAAA;AAHJ;AAOI;EACE,eAAA;EACA,gBAAA;EACA,cAAA;AALN;AAQI;EACE,eAAA;EACA,cAAA;EACA,eAAA;AANN;;AAWA;EACE,mBAAA;AARF;AAUE;EACE,aAAA;EACA,WAAA;EACA,mBAAA;EACA,gBAAA;EACA,wCAAA;AARJ;;AAYA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;EACA,wCAAA;EACA,aAAA;AATF;;AAYA;EACE,kBAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;AATF;AAWE;EACE,eAAA;EACA,mBAAA;AATJ;AAYE;EACE,cAAA;AAVJ;;AAcA;EACE;IAAK,yBAAA;EAVL;AACF;AAYA;EACE;IACE,aAAA;EAVF;EAaA;IACE,sBAAA;IACA,kBAAA;EAXF;EAcA;IACE,0BAAA;EAZF;EAeA;IACE,aAAA;EAbF;EAgBA;IACE,aAAA;EAdF;AACF","sourcesContent":[".location-track-container {\r\n  padding: 24px;\r\n}\r\n\r\n.track-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n  flex-wrap: wrap;\r\n  gap: 16px;\r\n  \r\n  h1 {\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0;\r\n  }\r\n}\r\n\r\n.back-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.device-info {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border-radius: 8px;\r\n  font-weight: 500;\r\n}\r\n\r\n.loading-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n    margin: 0 auto 20px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n.stats-cards {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\r\n  gap: 20px;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.stat-card {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 20px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n  \r\n  .stat-icon {\r\n    font-size: 32px;\r\n  }\r\n  \r\n  .stat-info {\r\n    .stat-value {\r\n      font-size: 24px;\r\n      font-weight: 700;\r\n      color: #1f2937;\r\n    }\r\n    \r\n    .stat-label {\r\n      font-size: 13px;\r\n      color: #6b7280;\r\n      margin-top: 4px;\r\n    }\r\n  }\r\n}\r\n\r\n.map-container {\r\n  margin-bottom: 24px;\r\n  \r\n  .map {\r\n    height: 400px;\r\n    width: 100%;\r\n    border-radius: 12px;\r\n    overflow: hidden;\r\n    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n  }\r\n}\r\n\r\n.chart-container {\r\n  background: white;\r\n  border-radius: 12px;\r\n  padding: 20px;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n  height: 300px;\r\n}\r\n\r\n.empty-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  \r\n  .empty-icon {\r\n    font-size: 64px;\r\n    margin-bottom: 16px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .location-track-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .track-header {\r\n    flex-direction: column;\r\n    text-align: center;\r\n  }\r\n  \r\n  .stats-cards {\r\n    grid-template-columns: 1fr;\r\n  }\r\n  \r\n  .map-container .map {\r\n    height: 300px;\r\n  }\r\n  \r\n  .chart-container {\r\n    height: 250px;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 5964:
/*!*****************************************************************************************************************!*\
  !*** ./src/app/features/notifications/components/notification-card/notification-card.component.scss?ngResource ***!
  \*****************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.notification-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s;
}
.notification-card:hover {
  transform: translateX(4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
.notification-card.read {
  opacity: 0.7;
  background: #f9fafb;
}
.notification-card.info {
  border-left: 4px solid #3b82f6;
}
.notification-card.warning {
  border-left: 4px solid #f59e0b;
}
.notification-card.alert {
  border-left: 4px solid #ef4444;
}
.notification-card.low-battery {
  border-left: 4px solid #10b981;
}
.notification-card.phone-off {
  border-left: 4px solid #6b7280;
}
.notification-card.out-circle {
  border-left: 4px solid #8b5cf6;
}
.notification-card.enter {
  border-left: 4px solid #10b981;
}
.notification-card.exit {
  border-left: 4px solid #ef4444;
}
.notification-card.speed {
  border-left: 4px solid #f59e0b;
}

.card-icon {
  font-size: 28px;
}

.card-content {
  flex: 1;
}
.card-content .card-message {
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 6px;
}
.card-content .card-details {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #9ca3af;
}
.card-content .card-details .detail {
  display: flex;
  align-items: center;
  gap: 4px;
}

.card-status .unread-dot {
  width: 10px;
  height: 10px;
  background: #3b82f6;
  border-radius: 50%;
}

@media (max-width: 768px) {
  .notification-card {
    padding: 12px 16px;
  }
  .card-icon {
    font-size: 24px;
  }
  .card-content .card-message {
    font-size: 13px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/notifications/components/notification-card/notification-card.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,kBAAA;EACA,iBAAA;EACA,mBAAA;EACA,wCAAA;EACA,eAAA;EACA,oBAAA;AACF;AACE;EACE,0BAAA;EACA,0CAAA;AACJ;AAEE;EACE,YAAA;EACA,mBAAA;AAAJ;AAGE;EAAS,8BAAA;AAAX;AACE;EAAY,8BAAA;AAEd;AADE;EAAU,8BAAA;AAIZ;AAHE;EAAgB,8BAAA;AAMlB;AALE;EAAc,8BAAA;AAQhB;AAPE;EAAe,8BAAA;AAUjB;AATE;EAAU,8BAAA;AAYZ;AAXE;EAAS,8BAAA;AAcX;AAbE;EAAU,8BAAA;AAgBZ;;AAbA;EACE,eAAA;AAgBF;;AAbA;EACE,OAAA;AAgBF;AAdE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,kBAAA;AAgBJ;AAbE;EACE,aAAA;EACA,SAAA;EACA,eAAA;EACA,cAAA;AAeJ;AAbI;EACE,aAAA;EACA,mBAAA;EACA,QAAA;AAeN;;AATE;EACE,WAAA;EACA,YAAA;EACA,mBAAA;EACA,kBAAA;AAYJ;;AARA;EACE;IACE,kBAAA;EAWF;EARA;IACE,eAAA;EAUF;EAPA;IACE,eAAA;EASF;AACF","sourcesContent":[".notification-card {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 16px 20px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover {\r\n    transform: translateX(4px);\r\n    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\r\n  }\r\n  \r\n  &.read {\r\n    opacity: 0.7;\r\n    background: #f9fafb;\r\n  }\r\n  \r\n  &.info { border-left: 4px solid #3b82f6; }\r\n  &.warning { border-left: 4px solid #f59e0b; }\r\n  &.alert { border-left: 4px solid #ef4444; }\r\n  &.low-battery { border-left: 4px solid #10b981; }\r\n  &.phone-off { border-left: 4px solid #6b7280; }\r\n  &.out-circle { border-left: 4px solid #8b5cf6; }\r\n  &.enter { border-left: 4px solid #10b981; }\r\n  &.exit { border-left: 4px solid #ef4444; }\r\n  &.speed { border-left: 4px solid #f59e0b; }\r\n}\r\n\r\n.card-icon {\r\n  font-size: 28px;\r\n}\r\n\r\n.card-content {\r\n  flex: 1;\r\n  \r\n  .card-message {\r\n    font-size: 14px;\r\n    font-weight: 500;\r\n    color: #1f2937;\r\n    margin-bottom: 6px;\r\n  }\r\n  \r\n  .card-details {\r\n    display: flex;\r\n    gap: 16px;\r\n    font-size: 12px;\r\n    color: #9ca3af;\r\n    \r\n    .detail {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 4px;\r\n    }\r\n  }\r\n}\r\n\r\n.card-status {\r\n  .unread-dot {\r\n    width: 10px;\r\n    height: 10px;\r\n    background: #3b82f6;\r\n    border-radius: 50%;\r\n  }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .notification-card {\r\n    padding: 12px 16px;\r\n  }\r\n  \r\n  .card-icon {\r\n    font-size: 24px;\r\n  }\r\n  \r\n  .card-content .card-message {\r\n    font-size: 13px;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 9764:
/*!***********************************************************************************************************************!*\
  !*** ./src/app/features/notifications/components/notification-filters/notification-filters.component.scss?ngResource ***!
  \***********************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.notification-filters {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
}

.filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.filter-group {
  flex: 1;
  min-width: 150px;
}

.filter-input, .filter-select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
}
.filter-input:focus, .filter-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.reset-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
}
.reset-btn:hover {
  background: #e5e7eb;
}

@media (max-width: 768px) {
  .filter-row {
    flex-direction: column;
    align-items: stretch;
  }
  .reset-btn {
    width: 100%;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/notifications/components/notification-filters/notification-filters.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;EACA,mBAAA;AACF;;AAEA;EACE,aAAA;EACA,eAAA;EACA,SAAA;EACA,mBAAA;AACF;;AAEA;EACE,OAAA;EACA,gBAAA;AACF;;AAEA;EACE,WAAA;EACA,kBAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;AACF;AACE;EACE,aAAA;EACA,qBAAA;EACA,8CAAA;AACJ;;AAGA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AAAF;AAEE;EACE,mBAAA;AAAJ;;AAIA;EACE;IACE,sBAAA;IACA,oBAAA;EADF;EAIA;IACE,WAAA;EAFF;AACF","sourcesContent":[".notification-filters {\r\n  background: white;\r\n  border-radius: 12px;\r\n  padding: 16px;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.filter-row {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 12px;\r\n  align-items: center;\r\n}\r\n\r\n.filter-group {\r\n  flex: 1;\r\n  min-width: 150px;\r\n}\r\n\r\n.filter-input, .filter-select {\r\n  width: 100%;\r\n  padding: 10px 12px;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  \r\n  &:focus {\r\n    outline: none;\r\n    border-color: #667eea;\r\n    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\r\n  }\r\n}\r\n\r\n.reset-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 13px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .filter-row {\r\n    flex-direction: column;\r\n    align-items: stretch;\r\n  }\r\n  \r\n  .reset-btn {\r\n    width: 100%;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 2202:
/*!****************************************************************************************************************!*\
  !*** ./src/app/features/notifications/pages/notification-detail/notification-detail.component.scss?ngResource ***!
  \****************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.notification-detail-container {
  padding: 24px;
  max-width: 900px;
  margin: 0 auto;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.back-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}
.back-btn:hover {
  background: #e5e7eb;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.mark-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}
.mark-btn:hover {
  background: #e5e7eb;
}

.detail-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.detail-card.info {
  border-top: 4px solid #3b82f6;
}
.detail-card.warning {
  border-top: 4px solid #f59e0b;
}
.detail-card.alert {
  border-top: 4px solid #ef4444;
}
.detail-card.low-battery {
  border-top: 4px solid #10b981;
}
.detail-card.phone-off {
  border-top: 4px solid #6b7280;
}
.detail-card.out-circle {
  border-top: 4px solid #8b5cf6;
}
.detail-card.enter {
  border-top: 4px solid #10b981;
}
.detail-card.exit {
  border-top: 4px solid #ef4444;
}
.detail-card.speed {
  border-top: 4px solid #f59e0b;
}

.notification-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background: #f9fafb;
}
.notification-header .notification-icon {
  font-size: 48px;
}
.notification-header .notification-info {
  flex: 1;
}
.notification-header .notification-info .notification-type {
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}
.status-badge.read {
  background: #d1fae5;
  color: #059669;
}
.status-badge.unread {
  background: #dbeafe;
  color: #2563eb;
}

.notification-body {
  padding: 24px;
  border-bottom: 1px solid #f3f4f6;
}
.notification-body h2 {
  font-size: 18px;
  font-weight: 500;
  color: #374151;
  margin: 0;
  line-height: 1.5;
}

.notification-meta {
  padding: 24px;
}

.meta-item {
  display: flex;
  padding: 10px 0;
  border-bottom: 1px solid #f3f4f6;
}
.meta-item:last-child {
  border-bottom: none;
}
.meta-item .meta-label {
  width: 140px;
  font-weight: 500;
  color: #6b7280;
}
.meta-item .meta-value {
  flex: 1;
  color: #1f2937;
  word-break: break-word;
}

.loading-state {
  text-align: center;
  padding: 60px;
}
.loading-state .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 20px;
}
.loading-state p {
  color: #6b7280;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .notification-detail-container {
    padding: 16px;
  }
  .notification-header {
    flex-direction: column;
    text-align: center;
  }
  .meta-item {
    flex-direction: column;
  }
  .meta-item .meta-label {
    width: 100%;
    margin-bottom: 4px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/notifications/pages/notification-detail/notification-detail.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,gBAAA;EACA,cAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;AACF;;AAEA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AACF;AACE;EACE,mBAAA;AACJ;;AAGA;EACE,aAAA;EACA,SAAA;AAAF;;AAGA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AAAF;AAEE;EACE,mBAAA;AAAJ;;AAIA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;EACA,wCAAA;AADF;AAGE;EAAS,6BAAA;AAAX;AACE;EAAY,6BAAA;AAEd;AADE;EAAU,6BAAA;AAIZ;AAHE;EAAgB,6BAAA;AAMlB;AALE;EAAc,6BAAA;AAQhB;AAPE;EAAe,6BAAA;AAUjB;AATE;EAAU,6BAAA;AAYZ;AAXE;EAAS,6BAAA;AAcX;AAbE;EAAU,6BAAA;AAgBZ;;AAbA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,mBAAA;AAgBF;AAdE;EACE,eAAA;AAgBJ;AAbE;EACE,OAAA;AAeJ;AAbI;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,kBAAA;AAeN;;AAVA;EACE,qBAAA;EACA,iBAAA;EACA,mBAAA;EACA,eAAA;EACA,gBAAA;AAaF;AAXE;EACE,mBAAA;EACA,cAAA;AAaJ;AAVE;EACE,mBAAA;EACA,cAAA;AAYJ;;AARA;EACE,aAAA;EACA,gCAAA;AAWF;AATE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;EACA,gBAAA;AAWJ;;AAPA;EACE,aAAA;AAUF;;AAPA;EACE,aAAA;EACA,eAAA;EACA,gCAAA;AAUF;AARE;EACE,mBAAA;AAUJ;AAPE;EACE,YAAA;EACA,gBAAA;EACA,cAAA;AASJ;AANE;EACE,OAAA;EACA,cAAA;EACA,sBAAA;AAQJ;;AAJA;EACE,kBAAA;EACA,aAAA;AAOF;AALE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;EACA,mBAAA;AAOJ;AAJE;EACE,cAAA;AAMJ;;AAFA;EACE;IAAK,yBAAA;EAML;AACF;AAJA;EACE;IACE,aAAA;EAMF;EAHA;IACE,sBAAA;IACA,kBAAA;EAKF;EAFA;IACE,sBAAA;EAIF;EAFE;IACE,WAAA;IACA,kBAAA;EAIJ;AACF","sourcesContent":[".notification-detail-container {\r\n  padding: 24px;\r\n  max-width: 900px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.detail-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.back-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.header-actions {\r\n  display: flex;\r\n  gap: 12px;\r\n}\r\n\r\n.mark-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.detail-card {\r\n  background: white;\r\n  border-radius: 16px;\r\n  overflow: hidden;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n  \r\n  &.info { border-top: 4px solid #3b82f6; }\r\n  &.warning { border-top: 4px solid #f59e0b; }\r\n  &.alert { border-top: 4px solid #ef4444; }\r\n  &.low-battery { border-top: 4px solid #10b981; }\r\n  &.phone-off { border-top: 4px solid #6b7280; }\r\n  &.out-circle { border-top: 4px solid #8b5cf6; }\r\n  &.enter { border-top: 4px solid #10b981; }\r\n  &.exit { border-top: 4px solid #ef4444; }\r\n  &.speed { border-top: 4px solid #f59e0b; }\r\n}\r\n\r\n.notification-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 24px;\r\n  background: #f9fafb;\r\n  \r\n  .notification-icon {\r\n    font-size: 48px;\r\n  }\r\n  \r\n  .notification-info {\r\n    flex: 1;\r\n    \r\n    .notification-type {\r\n      font-size: 20px;\r\n      font-weight: 600;\r\n      color: #1f2937;\r\n      margin-bottom: 8px;\r\n    }\r\n  }\r\n}\r\n\r\n.status-badge {\r\n  display: inline-block;\r\n  padding: 4px 12px;\r\n  border-radius: 20px;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  \r\n  &.read {\r\n    background: #d1fae5;\r\n    color: #059669;\r\n  }\r\n  \r\n  &.unread {\r\n    background: #dbeafe;\r\n    color: #2563eb;\r\n  }\r\n}\r\n\r\n.notification-body {\r\n  padding: 24px;\r\n  border-bottom: 1px solid #f3f4f6;\r\n  \r\n  h2 {\r\n    font-size: 18px;\r\n    font-weight: 500;\r\n    color: #374151;\r\n    margin: 0;\r\n    line-height: 1.5;\r\n  }\r\n}\r\n\r\n.notification-meta {\r\n  padding: 24px;\r\n}\r\n\r\n.meta-item {\r\n  display: flex;\r\n  padding: 10px 0;\r\n  border-bottom: 1px solid #f3f4f6;\r\n  \r\n  &:last-child {\r\n    border-bottom: none;\r\n  }\r\n  \r\n  .meta-label {\r\n    width: 140px;\r\n    font-weight: 500;\r\n    color: #6b7280;\r\n  }\r\n  \r\n  .meta-value {\r\n    flex: 1;\r\n    color: #1f2937;\r\n    word-break: break-word;\r\n  }\r\n}\r\n\r\n.loading-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n    margin: 0 auto 20px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .notification-detail-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .notification-header {\r\n    flex-direction: column;\r\n    text-align: center;\r\n  }\r\n  \r\n  .meta-item {\r\n    flex-direction: column;\r\n    \r\n    .meta-label {\r\n      width: 100%;\r\n      margin-bottom: 4px;\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 6706:
/*!************************************************************************************************************!*\
  !*** ./src/app/features/notifications/pages/notification-list/notification-list.component.scss?ngResource ***!
  \************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.notification-list-container {
  padding: 24px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}
.header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.btn-read-all {
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}
.btn-read-all:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.loading-spinner {
  display: flex;
  justify-content: center;
  padding: 60px;
}
.loading-spinner .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.notifications-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px;
  background: white;
  border-radius: 12px;
}
.empty-state .empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}
.empty-state p {
  color: #6b7280;
  margin-bottom: 20px;
}

.btn-secondary {
  padding: 10px 20px;
  background: #f3f4f6;
  color: #4b5563;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
.btn-secondary:hover {
  background: #e5e7eb;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .notification-list-container {
    padding: 16px;
  }
  .header {
    flex-direction: column;
    gap: 16px;
  }
  .header .btn-read-all {
    width: 100%;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/notifications/pages/notification-list/notification-list.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AACJ;;AAGA;EACE,kBAAA;EACA,6DAAA;EACA,YAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AAAF;AAEE;EACE,2BAAA;EACA,+CAAA;AAAJ;;AAIA;EACE,aAAA;EACA,uBAAA;EACA,aAAA;AADF;AAGE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AADJ;;AAKA;EACE,aAAA;EACA,sBAAA;EACA,SAAA;EACA,gBAAA;AAFF;;AAKA;EACE,kBAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;AAFF;AAIE;EACE,eAAA;EACA,mBAAA;AAFJ;AAKE;EACE,cAAA;EACA,mBAAA;AAHJ;;AAOA;EACE,kBAAA;EACA,mBAAA;EACA,cAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;AAJF;AAME;EACE,mBAAA;AAJJ;;AAQA;EACE,aAAA;EACA,uBAAA;EACA,gBAAA;AALF;;AAQA;EACE;IAAK,yBAAA;EAJL;AACF;AAMA;EACE;IACE,aAAA;EAJF;EAOA;IACE,sBAAA;IACA,SAAA;EALF;EAOE;IACE,WAAA;EALJ;AACF","sourcesContent":[".notification-list-container {\r\n  padding: 24px;\r\n}\r\n\r\n.header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n  \r\n  h1 {\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0;\r\n  }\r\n}\r\n\r\n.btn-read-all {\r\n  padding: 10px 20px;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  color: white;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover {\r\n    transform: translateY(-2px);\r\n    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);\r\n  }\r\n}\r\n\r\n.loading-spinner {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n  }\r\n}\r\n\r\n.notifications-list {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n  margin-top: 20px;\r\n}\r\n\r\n.empty-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  \r\n  .empty-icon {\r\n    font-size: 64px;\r\n    margin-bottom: 16px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n    margin-bottom: 20px;\r\n  }\r\n}\r\n\r\n.btn-secondary {\r\n  padding: 10px 20px;\r\n  background: #f3f4f6;\r\n  color: #4b5563;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.pagination-container {\r\n  display: flex;\r\n  justify-content: center;\r\n  margin-top: 30px;\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .notification-list-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .header {\r\n    flex-direction: column;\r\n    gap: 16px;\r\n    \r\n    .btn-read-all {\r\n      width: 100%;\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 4312:
/*!*****************************************************************************************!*\
  !*** ./src/app/features/users/components/user-card/user-card.component.scss?ngResource ***!
  \*****************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.user-card {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
}
.user-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
}

.card-avatar .avatar-initials {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 600;
}

.card-info {
  flex: 1;
}
.card-info .user-name {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 4px 0;
}
.card-info .user-email, .card-info .user-username {
  font-size: 13px;
  color: #6b7280;
  margin: 2px 0;
}
.card-info .user-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 10px 0;
}
.card-info .user-nni {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid #f3f4f6;
}
.card-info .user-nni .nni-label {
  font-size: 12px;
  color: #6b7280;
}
.card-info .user-nni .nni-value {
  font-family: monospace;
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
}

.role-badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 500;
}
.role-badge.admin {
  background: #dbeafe;
  color: #2563eb;
}
.role-badge.parent {
  background: #d1fae5;
  color: #059669;
}
.role-badge.child {
  background: #fef3c7;
  color: #d97706;
}
.role-badge.default {
  background: #f3f4f6;
  color: #6b7280;
}

.card-actions {
  display: flex;
  gap: 8px;
}
.card-actions .action-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  padding: 6px;
  border-radius: 6px;
  transition: all 0.2s;
}
.card-actions .action-btn.edit:hover {
  background: #e0e7ff;
}
.card-actions .action-btn.delete:hover {
  background: #fee2e2;
}

.card-status {
  position: absolute;
  bottom: 16px;
  right: 16px;
}
.card-status .status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.card-status .status-dot.active {
  background: #10b981;
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
}
.card-status .status-dot.inactive {
  background: #ef4444;
  box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2);
}

@media (max-width: 768px) {
  .user-card {
    flex-direction: column;
    text-align: center;
  }
  .card-avatar {
    align-self: center;
  }
  .card-actions {
    align-self: center;
  }
  .card-status {
    position: static;
    display: flex;
    justify-content: center;
    margin-top: 12px;
  }
  .user-roles {
    justify-content: center;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/users/components/user-card/user-card.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,uBAAA;EACA,SAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;EACA,wCAAA;EACA,eAAA;EACA,oBAAA;EACA,kBAAA;AACF;AACE;EACE,2BAAA;EACA,+CAAA;AACJ;;AAIE;EACE,WAAA;EACA,YAAA;EACA,6DAAA;EACA,YAAA;EACA,mBAAA;EACA,aAAA;EACA,mBAAA;EACA,uBAAA;EACA,eAAA;EACA,gBAAA;AADJ;;AAKA;EACE,OAAA;AAFF;AAIE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,iBAAA;AAFJ;AAKE;EACE,eAAA;EACA,cAAA;EACA,aAAA;AAHJ;AAME;EACE,aAAA;EACA,eAAA;EACA,QAAA;EACA,cAAA;AAJJ;AAOE;EACE,aAAA;EACA,mBAAA;EACA,QAAA;EACA,eAAA;EACA,gBAAA;EACA,6BAAA;AALJ;AAOI;EACE,eAAA;EACA,cAAA;AALN;AAQI;EACE,sBAAA;EACA,eAAA;EACA,gBAAA;EACA,cAAA;AANN;;AAWA;EACE,iBAAA;EACA,mBAAA;EACA,eAAA;EACA,gBAAA;AARF;AAUE;EACE,mBAAA;EACA,cAAA;AARJ;AAWE;EACE,mBAAA;EACA,cAAA;AATJ;AAYE;EACE,mBAAA;EACA,cAAA;AAVJ;AAaE;EACE,mBAAA;EACA,cAAA;AAXJ;;AAeA;EACE,aAAA;EACA,QAAA;AAZF;AAcE;EACE,gBAAA;EACA,YAAA;EACA,eAAA;EACA,eAAA;EACA,YAAA;EACA,kBAAA;EACA,oBAAA;AAZJ;AAcI;EACE,mBAAA;AAZN;AAeI;EACE,mBAAA;AAbN;;AAkBA;EACE,kBAAA;EACA,YAAA;EACA,WAAA;AAfF;AAiBE;EACE,WAAA;EACA,YAAA;EACA,kBAAA;AAfJ;AAiBI;EACE,mBAAA;EACA,6CAAA;AAfN;AAkBI;EACE,mBAAA;EACA,4CAAA;AAhBN;;AAqBA;EACE;IACE,sBAAA;IACA,kBAAA;EAlBF;EAqBA;IACE,kBAAA;EAnBF;EAsBA;IACE,kBAAA;EApBF;EAuBA;IACE,gBAAA;IACA,aAAA;IACA,uBAAA;IACA,gBAAA;EArBF;EAwBA;IACE,uBAAA;EAtBF;AACF","sourcesContent":[".user-card {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 16px;\r\n  padding: 20px;\r\n  background: white;\r\n  border-radius: 16px;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  position: relative;\r\n  \r\n  &:hover {\r\n    transform: translateY(-4px);\r\n    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);\r\n  }\r\n}\r\n\r\n.card-avatar {\r\n  .avatar-initials {\r\n    width: 60px;\r\n    height: 60px;\r\n    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n    color: white;\r\n    border-radius: 12px;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n  }\r\n}\r\n\r\n.card-info {\r\n  flex: 1;\r\n  \r\n  .user-name {\r\n    font-size: 18px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0 0 4px 0;\r\n  }\r\n  \r\n  .user-email, .user-username {\r\n    font-size: 13px;\r\n    color: #6b7280;\r\n    margin: 2px 0;\r\n  }\r\n  \r\n  .user-roles {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    gap: 6px;\r\n    margin: 10px 0;\r\n  }\r\n  \r\n  .user-nni {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 8px;\r\n    margin-top: 8px;\r\n    padding-top: 8px;\r\n    border-top: 1px solid #f3f4f6;\r\n    \r\n    .nni-label {\r\n      font-size: 12px;\r\n      color: #6b7280;\r\n    }\r\n    \r\n    .nni-value {\r\n      font-family: monospace;\r\n      font-size: 14px;\r\n      font-weight: 500;\r\n      color: #1f2937;\r\n    }\r\n  }\r\n}\r\n\r\n.role-badge {\r\n  padding: 4px 10px;\r\n  border-radius: 20px;\r\n  font-size: 11px;\r\n  font-weight: 500;\r\n  \r\n  &.admin {\r\n    background: #dbeafe;\r\n    color: #2563eb;\r\n  }\r\n  \r\n  &.parent {\r\n    background: #d1fae5;\r\n    color: #059669;\r\n  }\r\n  \r\n  &.child {\r\n    background: #fef3c7;\r\n    color: #d97706;\r\n  }\r\n  \r\n  &.default {\r\n    background: #f3f4f6;\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n.card-actions {\r\n  display: flex;\r\n  gap: 8px;\r\n  \r\n  .action-btn {\r\n    background: none;\r\n    border: none;\r\n    cursor: pointer;\r\n    font-size: 16px;\r\n    padding: 6px;\r\n    border-radius: 6px;\r\n    transition: all 0.2s;\r\n    \r\n    &.edit:hover {\r\n      background: #e0e7ff;\r\n    }\r\n    \r\n    &.delete:hover {\r\n      background: #fee2e2;\r\n    }\r\n  }\r\n}\r\n\r\n.card-status {\r\n  position: absolute;\r\n  bottom: 16px;\r\n  right: 16px;\r\n  \r\n  .status-dot {\r\n    width: 10px;\r\n    height: 10px;\r\n    border-radius: 50%;\r\n    \r\n    &.active {\r\n      background: #10b981;\r\n      box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);\r\n    }\r\n    \r\n    &.inactive {\r\n      background: #ef4444;\r\n      box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.2);\r\n    }\r\n  }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .user-card {\r\n    flex-direction: column;\r\n    text-align: center;\r\n  }\r\n  \r\n  .card-avatar {\r\n    align-self: center;\r\n  }\r\n  \r\n  .card-actions {\r\n    align-self: center;\r\n  }\r\n  \r\n  .card-status {\r\n    position: static;\r\n    display: flex;\r\n    justify-content: center;\r\n    margin-top: 12px;\r\n  }\r\n  \r\n  .user-roles {\r\n    justify-content: center;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 7704:
/*!***********************************************************************************************!*\
  !*** ./src/app/features/users/components/user-filters/user-filters.component.scss?ngResource ***!
  \***********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.user-filters {
  background: white;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
}

.filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.filter-group {
  flex: 1;
  min-width: 150px;
}
.filter-group.search-group {
  flex: 2;
}

.filter-input, .filter-select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
}
.filter-input:focus, .filter-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.nni-filters {
  display: flex;
  gap: 4px;
}

.filter-btn {
  padding: 8px 12px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.2s;
}
.filter-btn:hover {
  background: #e5e7eb;
}
.filter-btn.active {
  background: #667eea;
  color: white;
}

.reset-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
}
.reset-btn:hover {
  background: #e5e7eb;
}

@media (max-width: 768px) {
  .filter-row {
    flex-direction: column;
    align-items: stretch;
  }
  .nni-filters {
    justify-content: space-between;
  }
  .nni-filters .filter-btn {
    flex: 1;
  }
  .reset-btn {
    width: 100%;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/users/components/user-filters/user-filters.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;EACA,mBAAA;AACF;;AAEA;EACE,aAAA;EACA,eAAA;EACA,SAAA;EACA,mBAAA;AACF;;AAEA;EACE,OAAA;EACA,gBAAA;AACF;AACE;EACE,OAAA;AACJ;;AAGA;EACE,WAAA;EACA,kBAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;AAAF;AAEE;EACE,aAAA;EACA,qBAAA;EACA,8CAAA;AAAJ;;AAIA;EACE,aAAA;EACA,QAAA;AADF;;AAIA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;EACA,oBAAA;AADF;AAGE;EACE,mBAAA;AADJ;AAIE;EACE,mBAAA;EACA,YAAA;AAFJ;;AAMA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AAHF;AAKE;EACE,mBAAA;AAHJ;;AAOA;EACE;IACE,sBAAA;IACA,oBAAA;EAJF;EAOA;IACE,8BAAA;EALF;EAOE;IACE,OAAA;EALJ;EASA;IACE,WAAA;EAPF;AACF","sourcesContent":[".user-filters {\r\n  background: white;\r\n  border-radius: 12px;\r\n  padding: 16px;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.filter-row {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 12px;\r\n  align-items: center;\r\n}\r\n\r\n.filter-group {\r\n  flex: 1;\r\n  min-width: 150px;\r\n  \r\n  &.search-group {\r\n    flex: 2;\r\n  }\r\n}\r\n\r\n.filter-input, .filter-select {\r\n  width: 100%;\r\n  padding: 10px 12px;\r\n  border: 1px solid #e5e7eb;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  \r\n  &:focus {\r\n    outline: none;\r\n    border-color: #667eea;\r\n    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\r\n  }\r\n}\r\n\r\n.nni-filters {\r\n  display: flex;\r\n  gap: 4px;\r\n}\r\n\r\n.filter-btn {\r\n  padding: 8px 12px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 13px;\r\n  transition: all 0.2s;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n  \r\n  &.active {\r\n    background: #667eea;\r\n    color: white;\r\n  }\r\n}\r\n\r\n.reset-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 13px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .filter-row {\r\n    flex-direction: column;\r\n    align-items: stretch;\r\n  }\r\n  \r\n  .nni-filters {\r\n    justify-content: space-between;\r\n    \r\n    .filter-btn {\r\n      flex: 1;\r\n    }\r\n  }\r\n  \r\n  .reset-btn {\r\n    width: 100%;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 9894:
/*!****************************************************************************************!*\
  !*** ./src/app/features/users/pages/user-detail/user-detail.component.scss?ngResource ***!
  \****************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.user-detail-container {
  padding: 24px;
  max-width: 1000px;
  margin: 0 auto;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 12px;
}

.back-btn {
  padding: 8px 16px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}
.back-btn:hover {
  background: #e5e7eb;
}

.action-buttons {
  display: flex;
  gap: 12px;
}

.reset-pwd-btn, .edit-btn, .delete-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}

.reset-pwd-btn {
  background: #f59e0b;
  color: white;
}
.reset-pwd-btn:hover {
  background: #d97706;
}

.edit-btn {
  background: #3b82f6;
  color: white;
}
.edit-btn:hover {
  background: #2563eb;
}

.delete-btn {
  background: #ef4444;
  color: white;
}
.delete-btn:hover {
  background: #dc2626;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-container {
  background: white;
  padding: 24px;
  border-radius: 16px;
  width: 90%;
  max-width: 450px;
}
.modal-container h3 {
  font-size: 20px;
  margin-bottom: 20px;
}
.modal-container .form-group {
  margin-bottom: 20px;
}
.modal-container .form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}
.modal-container .form-group .password-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
}
.modal-container .form-group .password-input:focus {
  outline: none;
  border-color: #667eea;
}
.modal-container .form-group small {
  display: block;
  font-size: 12px;
  color: #6b7280;
  margin-top: 4px;
}
.modal-container .modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 20px;
}

.btn-cancel, .btn-confirm {
  padding: 8px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.btn-cancel {
  background: #f3f4f6;
}
.btn-cancel:hover {
  background: #e5e7eb;
}

.btn-confirm {
  background: #667eea;
  color: white;
}
.btn-confirm:hover {
  background: #5a67d8;
}

.detail-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.user-header {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
.user-header .user-avatar .avatar-initials {
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 600;
}
.user-header .user-info {
  flex: 1;
}
.user-header .user-info h1 {
  font-size: 28px;
  margin: 0 0 8px 0;
}
.user-header .user-info .user-username, .user-header .user-info .user-email {
  opacity: 0.8;
  font-size: 14px;
  margin: 4px 0;
}

.status-badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}
.status-badge.enabled {
  background: rgba(16, 185, 129, 0.2);
  color: #10b981;
}
.status-badge.disabled {
  background: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

.user-details {
  padding: 24px;
}

.details-section {
  margin-bottom: 32px;
}
.details-section h3 {
  font-size: 18px;
  color: #1f2937;
  margin-bottom: 20px;
  padding-bottom: 8px;
  border-bottom: 2px solid #f3f4f6;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #f3f4f6;
}
.detail-item .detail-label {
  font-weight: 500;
  color: #6b7280;
}
.detail-item .detail-value {
  color: #1f2937;
}

.nni-info {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: #f9fafb;
  border-radius: 12px;
}
.nni-info .nni-value {
  font-family: monospace;
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
}
.nni-info .nni-status {
  font-size: 13px;
  padding: 4px 12px;
  border-radius: 20px;
}
.nni-info .nni-status.has-nni {
  background: #d1fae5;
  color: #059669;
}
.nni-info .nni-status.no-nni {
  background: #fee2e2;
  color: #dc2626;
}

.roles-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.role-badge {
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
}
.role-badge.admin {
  background: #dbeafe;
  color: #2563eb;
}
.role-badge.parent {
  background: #d1fae5;
  color: #059669;
}
.role-badge.child {
  background: #fef3c7;
  color: #d97706;
}
.role-badge.default {
  background: #f3f4f6;
  color: #6b7280;
}

.loading-state {
  text-align: center;
  padding: 60px;
}
.loading-state .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 20px;
}
.loading-state p {
  color: #6b7280;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .user-detail-container {
    padding: 16px;
  }
  .user-header {
    flex-direction: column;
    text-align: center;
  }
  .action-buttons {
    width: 100%;
  }
  .action-buttons button {
    flex: 1;
  }
  .details-grid {
    grid-template-columns: 1fr;
  }
  .nni-info {
    flex-direction: column;
    text-align: center;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/users/pages/user-detail/user-detail.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,iBAAA;EACA,cAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;EACA,eAAA;EACA,SAAA;AACF;;AAEA;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AACF;AACE;EACE,mBAAA;AACJ;;AAGA;EACE,aAAA;EACA,SAAA;AAAF;;AAGA;EACE,iBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AAAF;;AAGA;EACE,mBAAA;EACA,YAAA;AAAF;AAEE;EACE,mBAAA;AAAJ;;AAIA;EACE,mBAAA;EACA,YAAA;AADF;AAGE;EACE,mBAAA;AADJ;;AAKA;EACE,mBAAA;EACA,YAAA;AAFF;AAIE;EACE,mBAAA;AAFJ;;AAMA;EACE,eAAA;EACA,MAAA;EACA,OAAA;EACA,QAAA;EACA,SAAA;EACA,8BAAA;EACA,aAAA;EACA,uBAAA;EACA,mBAAA;EACA,aAAA;AAHF;;AAMA;EACE,iBAAA;EACA,aAAA;EACA,mBAAA;EACA,UAAA;EACA,gBAAA;AAHF;AAKE;EACE,eAAA;EACA,mBAAA;AAHJ;AAME;EACE,mBAAA;AAJJ;AAMI;EACE,cAAA;EACA,kBAAA;EACA,gBAAA;AAJN;AAOI;EACE,WAAA;EACA,kBAAA;EACA,yBAAA;EACA,kBAAA;AALN;AAOM;EACE,aAAA;EACA,qBAAA;AALR;AASI;EACE,cAAA;EACA,eAAA;EACA,cAAA;EACA,eAAA;AAPN;AAWE;EACE,aAAA;EACA,yBAAA;EACA,SAAA;EACA,gBAAA;AATJ;;AAaA;EACE,iBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;AAVF;;AAaA;EACE,mBAAA;AAVF;AAYE;EACE,mBAAA;AAVJ;;AAcA;EACE,mBAAA;EACA,YAAA;AAXF;AAaE;EACE,mBAAA;AAXJ;;AAeA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;EACA,wCAAA;AAZF;;AAeA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,6DAAA;EACA,YAAA;AAZF;AAeI;EACE,WAAA;EACA,YAAA;EACA,oCAAA;EACA,kBAAA;EACA,aAAA;EACA,mBAAA;EACA,uBAAA;EACA,eAAA;EACA,gBAAA;AAbN;AAiBE;EACE,OAAA;AAfJ;AAiBI;EACE,eAAA;EACA,iBAAA;AAfN;AAkBI;EACE,YAAA;EACA,eAAA;EACA,aAAA;AAhBN;;AAqBA;EACE,iBAAA;EACA,mBAAA;EACA,eAAA;EACA,gBAAA;AAlBF;AAoBE;EACE,mCAAA;EACA,cAAA;AAlBJ;AAqBE;EACE,kCAAA;EACA,cAAA;AAnBJ;;AAuBA;EACE,aAAA;AApBF;;AAuBA;EACE,mBAAA;AApBF;AAsBE;EACE,eAAA;EACA,cAAA;EACA,mBAAA;EACA,mBAAA;EACA,gCAAA;AApBJ;;AAwBA;EACE,aAAA;EACA,2DAAA;EACA,SAAA;AArBF;;AAwBA;EACE,aAAA;EACA,8BAAA;EACA,cAAA;EACA,gCAAA;AArBF;AAuBE;EACE,gBAAA;EACA,cAAA;AArBJ;AAwBE;EACE,cAAA;AAtBJ;;AA0BA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,mBAAA;EACA,mBAAA;AAvBF;AAyBE;EACE,sBAAA;EACA,eAAA;EACA,gBAAA;EACA,cAAA;AAvBJ;AA0BE;EACE,eAAA;EACA,iBAAA;EACA,mBAAA;AAxBJ;AA0BI;EACE,mBAAA;EACA,cAAA;AAxBN;AA2BI;EACE,mBAAA;EACA,cAAA;AAzBN;;AA8BA;EACE,aAAA;EACA,eAAA;EACA,SAAA;AA3BF;;AA8BA;EACE,iBAAA;EACA,mBAAA;EACA,eAAA;EACA,gBAAA;AA3BF;AA6BE;EACE,mBAAA;EACA,cAAA;AA3BJ;AA8BE;EACE,mBAAA;EACA,cAAA;AA5BJ;AA+BE;EACE,mBAAA;EACA,cAAA;AA7BJ;AAgCE;EACE,mBAAA;EACA,cAAA;AA9BJ;;AAkCA;EACE,kBAAA;EACA,aAAA;AA/BF;AAiCE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;EACA,mBAAA;AA/BJ;AAkCE;EACE,cAAA;AAhCJ;;AAoCA;EACE;IAAK,yBAAA;EAhCL;AACF;AAkCA;EACE;IACE,aAAA;EAhCF;EAmCA;IACE,sBAAA;IACA,kBAAA;EAjCF;EAoCA;IACE,WAAA;EAlCF;EAoCE;IACE,OAAA;EAlCJ;EAsCA;IACE,0BAAA;EApCF;EAuCA;IACE,sBAAA;IACA,kBAAA;EArCF;AACF","sourcesContent":[".user-detail-container {\r\n  padding: 24px;\r\n  max-width: 1000px;\r\n  margin: 0 auto;\r\n}\r\n\r\n.detail-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n  flex-wrap: wrap;\r\n  gap: 12px;\r\n}\r\n\r\n.back-btn {\r\n  padding: 8px 16px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.action-buttons {\r\n  display: flex;\r\n  gap: 12px;\r\n}\r\n\r\n.reset-pwd-btn, .edit-btn, .delete-btn {\r\n  padding: 8px 16px;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n}\r\n\r\n.reset-pwd-btn {\r\n  background: #f59e0b;\r\n  color: white;\r\n  \r\n  &:hover {\r\n    background: #d97706;\r\n  }\r\n}\r\n\r\n.edit-btn {\r\n  background: #3b82f6;\r\n  color: white;\r\n  \r\n  &:hover {\r\n    background: #2563eb;\r\n  }\r\n}\r\n\r\n.delete-btn {\r\n  background: #ef4444;\r\n  color: white;\r\n  \r\n  &:hover {\r\n    background: #dc2626;\r\n  }\r\n}\r\n\r\n.modal-overlay {\r\n  position: fixed;\r\n  top: 0;\r\n  left: 0;\r\n  right: 0;\r\n  bottom: 0;\r\n  background: rgba(0, 0, 0, 0.5);\r\n  display: flex;\r\n  justify-content: center;\r\n  align-items: center;\r\n  z-index: 1000;\r\n}\r\n\r\n.modal-container {\r\n  background: white;\r\n  padding: 24px;\r\n  border-radius: 16px;\r\n  width: 90%;\r\n  max-width: 450px;\r\n  \r\n  h3 {\r\n    font-size: 20px;\r\n    margin-bottom: 20px;\r\n  }\r\n  \r\n  .form-group {\r\n    margin-bottom: 20px;\r\n    \r\n    label {\r\n      display: block;\r\n      margin-bottom: 8px;\r\n      font-weight: 500;\r\n    }\r\n    \r\n    .password-input {\r\n      width: 100%;\r\n      padding: 10px 12px;\r\n      border: 1px solid #d1d5db;\r\n      border-radius: 8px;\r\n      \r\n      &:focus {\r\n        outline: none;\r\n        border-color: #667eea;\r\n      }\r\n    }\r\n    \r\n    small {\r\n      display: block;\r\n      font-size: 12px;\r\n      color: #6b7280;\r\n      margin-top: 4px;\r\n    }\r\n  }\r\n  \r\n  .modal-actions {\r\n    display: flex;\r\n    justify-content: flex-end;\r\n    gap: 12px;\r\n    margin-top: 20px;\r\n  }\r\n}\r\n\r\n.btn-cancel, .btn-confirm {\r\n  padding: 8px 20px;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n}\r\n\r\n.btn-cancel {\r\n  background: #f3f4f6;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.btn-confirm {\r\n  background: #667eea;\r\n  color: white;\r\n  \r\n  &:hover {\r\n    background: #5a67d8;\r\n  }\r\n}\r\n\r\n.detail-card {\r\n  background: white;\r\n  border-radius: 16px;\r\n  overflow: hidden;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.user-header {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 24px;\r\n  padding: 24px;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  color: white;\r\n  \r\n  .user-avatar {\r\n    .avatar-initials {\r\n      width: 80px;\r\n      height: 80px;\r\n      background: rgba(255, 255, 255, 0.2);\r\n      border-radius: 50%;\r\n      display: flex;\r\n      align-items: center;\r\n      justify-content: center;\r\n      font-size: 32px;\r\n      font-weight: 600;\r\n    }\r\n  }\r\n  \r\n  .user-info {\r\n    flex: 1;\r\n    \r\n    h1 {\r\n      font-size: 28px;\r\n      margin: 0 0 8px 0;\r\n    }\r\n    \r\n    .user-username, .user-email {\r\n      opacity: 0.8;\r\n      font-size: 14px;\r\n      margin: 4px 0;\r\n    }\r\n  }\r\n}\r\n\r\n.status-badge {\r\n  padding: 6px 12px;\r\n  border-radius: 20px;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  \r\n  &.enabled {\r\n    background: rgba(16, 185, 129, 0.2);\r\n    color: #10b981;\r\n  }\r\n  \r\n  &.disabled {\r\n    background: rgba(239, 68, 68, 0.2);\r\n    color: #ef4444;\r\n  }\r\n}\r\n\r\n.user-details {\r\n  padding: 24px;\r\n}\r\n\r\n.details-section {\r\n  margin-bottom: 32px;\r\n  \r\n  h3 {\r\n    font-size: 18px;\r\n    color: #1f2937;\r\n    margin-bottom: 20px;\r\n    padding-bottom: 8px;\r\n    border-bottom: 2px solid #f3f4f6;\r\n  }\r\n}\r\n\r\n.details-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\r\n  gap: 16px;\r\n}\r\n\r\n.detail-item {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  padding: 8px 0;\r\n  border-bottom: 1px solid #f3f4f6;\r\n  \r\n  .detail-label {\r\n    font-weight: 500;\r\n    color: #6b7280;\r\n  }\r\n  \r\n  .detail-value {\r\n    color: #1f2937;\r\n  }\r\n}\r\n\r\n.nni-info {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 16px;\r\n  background: #f9fafb;\r\n  border-radius: 12px;\r\n  \r\n  .nni-value {\r\n    font-family: monospace;\r\n    font-size: 18px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n  }\r\n  \r\n  .nni-status {\r\n    font-size: 13px;\r\n    padding: 4px 12px;\r\n    border-radius: 20px;\r\n    \r\n    &.has-nni {\r\n      background: #d1fae5;\r\n      color: #059669;\r\n    }\r\n    \r\n    &.no-nni {\r\n      background: #fee2e2;\r\n      color: #dc2626;\r\n    }\r\n  }\r\n}\r\n\r\n.roles-list {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 10px;\r\n}\r\n\r\n.role-badge {\r\n  padding: 6px 14px;\r\n  border-radius: 20px;\r\n  font-size: 13px;\r\n  font-weight: 500;\r\n  \r\n  &.admin {\r\n    background: #dbeafe;\r\n    color: #2563eb;\r\n  }\r\n  \r\n  &.parent {\r\n    background: #d1fae5;\r\n    color: #059669;\r\n  }\r\n  \r\n  &.child {\r\n    background: #fef3c7;\r\n    color: #d97706;\r\n  }\r\n  \r\n  &.default {\r\n    background: #f3f4f6;\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n.loading-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n    margin: 0 auto 20px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .user-detail-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .user-header {\r\n    flex-direction: column;\r\n    text-align: center;\r\n  }\r\n  \r\n  .action-buttons {\r\n    width: 100%;\r\n    \r\n    button {\r\n      flex: 1;\r\n    }\r\n  }\r\n  \r\n  .details-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n  \r\n  .nni-info {\r\n    flex-direction: column;\r\n    text-align: center;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 2498:
/*!************************************************************************************!*\
  !*** ./src/app/features/users/pages/user-form/user-form.component.scss?ngResource ***!
  \************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.user-form-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 24px;
}

.form-header {
  margin-bottom: 24px;
}
.form-header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
}

.loading-state {
  text-align: center;
  padding: 60px;
}
.loading-state .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 20px;
}
.loading-state p {
  color: #6b7280;
}

.form-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 20px;
}
.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #374151;
}
.form-group input, .form-group select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s;
}
.form-group input:focus, .form-group select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.form-group input.is-invalid, .form-group select.is-invalid {
  border-color: #ef4444;
}
.form-group .hint {
  display: block;
  font-size: 12px;
  color: #9ca3af;
  margin-top: 4px;
}
.form-group .error {
  display: block;
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
}

.checkbox-group {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-weight: normal;
}
.checkbox-label input {
  width: auto;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e5e7eb;
}

.btn-cancel {
  padding: 10px 20px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}
.btn-cancel:hover {
  background: #e5e7eb;
}

.btn-submit {
  padding: 10px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}
.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}
.btn-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .user-form-container {
    padding: 16px;
  }
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .checkbox-group {
    flex-direction: column;
    gap: 8px;
  }
  .form-actions {
    flex-direction: column;
  }
  .form-actions button {
    width: 100%;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/users/pages/user-form/user-form.component.scss"],"names":[],"mappings":"AAAA;EACE,gBAAA;EACA,cAAA;EACA,aAAA;AACF;;AAEA;EACE,mBAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;AACJ;;AAGA;EACE,kBAAA;EACA,aAAA;AAAF;AAEE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;EACA,mBAAA;AAAJ;AAGE;EACE,cAAA;AADJ;;AAKA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;EACA,wCAAA;AAFF;;AAKA;EACE,aAAA;EACA,8BAAA;EACA,SAAA;EACA,mBAAA;AAFF;;AAKA;EACE,mBAAA;AAFF;AAIE;EACE,cAAA;EACA,kBAAA;EACA,gBAAA;EACA,cAAA;AAFJ;AAKE;EACE,WAAA;EACA,kBAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;EACA,oBAAA;AAHJ;AAKI;EACE,aAAA;EACA,qBAAA;EACA,8CAAA;AAHN;AAMI;EACE,qBAAA;AAJN;AAQE;EACE,cAAA;EACA,eAAA;EACA,cAAA;EACA,eAAA;AANJ;AASE;EACE,cAAA;EACA,eAAA;EACA,cAAA;EACA,eAAA;AAPJ;;AAWA;EACE,aAAA;EACA,SAAA;EACA,eAAA;AARF;;AAWA;EACE,aAAA;EACA,mBAAA;EACA,QAAA;EACA,eAAA;EACA,mBAAA;AARF;AAUE;EACE,WAAA;AARJ;;AAYA;EACE,aAAA;EACA,yBAAA;EACA,SAAA;EACA,gBAAA;EACA,iBAAA;EACA,6BAAA;AATF;;AAYA;EACE,kBAAA;EACA,mBAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;AATF;AAWE;EACE,mBAAA;AATJ;;AAaA;EACE,kBAAA;EACA,6DAAA;EACA,YAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AAVF;AAYE;EACE,2BAAA;EACA,+CAAA;AAVJ;AAaE;EACE,YAAA;EACA,mBAAA;AAXJ;;AAeA;EACE;IAAK,yBAAA;EAXL;AACF;AAaA;EACE;IACE,aAAA;EAXF;EAcA;IACE,0BAAA;IACA,MAAA;EAZF;EAeA;IACE,sBAAA;IACA,QAAA;EAbF;EAgBA;IACE,sBAAA;EAdF;EAgBE;IACE,WAAA;EAdJ;AACF","sourcesContent":[".user-form-container {\r\n  max-width: 800px;\r\n  margin: 0 auto;\r\n  padding: 24px;\r\n}\r\n\r\n.form-header {\r\n  margin-bottom: 24px;\r\n  \r\n  h1 {\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n  }\r\n}\r\n\r\n.loading-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n    margin: 0 auto 20px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n.form-card {\r\n  background: white;\r\n  border-radius: 16px;\r\n  padding: 24px;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.form-row {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 20px;\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.form-group {\r\n  margin-bottom: 20px;\r\n  \r\n  label {\r\n    display: block;\r\n    margin-bottom: 8px;\r\n    font-weight: 500;\r\n    color: #374151;\r\n  }\r\n  \r\n  input, select {\r\n    width: 100%;\r\n    padding: 10px 12px;\r\n    border: 1px solid #d1d5db;\r\n    border-radius: 8px;\r\n    font-size: 14px;\r\n    transition: all 0.3s;\r\n    \r\n    &:focus {\r\n      outline: none;\r\n      border-color: #667eea;\r\n      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\r\n    }\r\n    \r\n    &.is-invalid {\r\n      border-color: #ef4444;\r\n    }\r\n  }\r\n  \r\n  .hint {\r\n    display: block;\r\n    font-size: 12px;\r\n    color: #9ca3af;\r\n    margin-top: 4px;\r\n  }\r\n  \r\n  .error {\r\n    display: block;\r\n    font-size: 12px;\r\n    color: #ef4444;\r\n    margin-top: 4px;\r\n  }\r\n}\r\n\r\n.checkbox-group {\r\n  display: flex;\r\n  gap: 20px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.checkbox-label {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  cursor: pointer;\r\n  font-weight: normal;\r\n  \r\n  input {\r\n    width: auto;\r\n  }\r\n}\r\n\r\n.form-actions {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 12px;\r\n  margin-top: 24px;\r\n  padding-top: 24px;\r\n  border-top: 1px solid #e5e7eb;\r\n}\r\n\r\n.btn-cancel {\r\n  padding: 10px 20px;\r\n  background: #f3f4f6;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  cursor: pointer;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.btn-submit {\r\n  padding: 10px 24px;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  color: white;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover:not(:disabled) {\r\n    transform: translateY(-2px);\r\n    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);\r\n  }\r\n  \r\n  &:disabled {\r\n    opacity: 0.5;\r\n    cursor: not-allowed;\r\n  }\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .user-form-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .form-row {\r\n    grid-template-columns: 1fr;\r\n    gap: 0;\r\n  }\r\n  \r\n  .checkbox-group {\r\n    flex-direction: column;\r\n    gap: 8px;\r\n  }\r\n  \r\n  .form-actions {\r\n    flex-direction: column;\r\n    \r\n    button {\r\n      width: 100%;\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 2870:
/*!************************************************************************************!*\
  !*** ./src/app/features/users/pages/user-list/user-list.component.scss?ngResource ***!
  \************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.user-list-container {
  padding: 24px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}
.header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.btn-primary {
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.loading-spinner {
  display: flex;
  justify-content: center;
  padding: 60px;
}
.loading-spinner .spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px;
  background: white;
  border-radius: 12px;
}
.empty-state .empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}
.empty-state p {
  color: #6b7280;
  margin-bottom: 20px;
}

.btn-secondary {
  padding: 10px 20px;
  background: #f3f4f6;
  color: #4b5563;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
.btn-secondary:hover {
  background: #e5e7eb;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 768px) {
  .user-list-container {
    padding: 16px;
  }
  .header {
    flex-direction: column;
    gap: 16px;
  }
  .header .btn-primary {
    width: 100%;
  }
  .users-grid {
    grid-template-columns: 1fr;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/features/users/pages/user-list/user-list.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,mBAAA;AACF;AACE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AACJ;;AAGA;EACE,kBAAA;EACA,6DAAA;EACA,YAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AAAF;AAEE;EACE,2BAAA;EACA,+CAAA;AAAJ;;AAIA;EACE,aAAA;EACA,uBAAA;EACA,aAAA;AADF;AAGE;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;AADJ;;AAKA;EACE,aAAA;EACA,4DAAA;EACA,SAAA;EACA,gBAAA;AAFF;;AAKA;EACE,kBAAA;EACA,aAAA;EACA,iBAAA;EACA,mBAAA;AAFF;AAIE;EACE,eAAA;EACA,mBAAA;AAFJ;AAKE;EACE,cAAA;EACA,mBAAA;AAHJ;;AAOA;EACE,kBAAA;EACA,mBAAA;EACA,cAAA;EACA,YAAA;EACA,kBAAA;EACA,eAAA;AAJF;AAME;EACE,mBAAA;AAJJ;;AAQA;EACE,aAAA;EACA,uBAAA;EACA,gBAAA;AALF;;AAQA;EACE;IAAK,yBAAA;EAJL;AACF;AAMA;EACE;IACE,aAAA;EAJF;EAOA;IACE,sBAAA;IACA,SAAA;EALF;EAOE;IACE,WAAA;EALJ;EASA;IACE,0BAAA;EAPF;AACF","sourcesContent":[".user-list-container {\r\n  padding: 24px;\r\n}\r\n\r\n.header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-bottom: 24px;\r\n  \r\n  h1 {\r\n    font-size: 24px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0;\r\n  }\r\n}\r\n\r\n.btn-primary {\r\n  padding: 10px 20px;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  color: white;\r\n  border: none;\r\n  border-radius: 8px;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: all 0.3s;\r\n  \r\n  &:hover {\r\n    transform: translateY(-2px);\r\n    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);\r\n  }\r\n}\r\n\r\n.loading-spinner {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 60px;\r\n  \r\n  .spinner {\r\n    width: 40px;\r\n    height: 40px;\r\n    border: 3px solid #e5e7eb;\r\n    border-top-color: #667eea;\r\n    border-radius: 50%;\r\n    animation: spin 0.8s linear infinite;\r\n  }\r\n}\r\n\r\n.users-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));\r\n  gap: 20px;\r\n  margin-top: 20px;\r\n}\r\n\r\n.empty-state {\r\n  text-align: center;\r\n  padding: 60px;\r\n  background: white;\r\n  border-radius: 12px;\r\n  \r\n  .empty-icon {\r\n    font-size: 64px;\r\n    margin-bottom: 16px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n    margin-bottom: 20px;\r\n  }\r\n}\r\n\r\n.btn-secondary {\r\n  padding: 10px 20px;\r\n  background: #f3f4f6;\r\n  color: #4b5563;\r\n  border: none;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  \r\n  &:hover {\r\n    background: #e5e7eb;\r\n  }\r\n}\r\n\r\n.pagination-container {\r\n  display: flex;\r\n  justify-content: center;\r\n  margin-top: 30px;\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .user-list-container {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .header {\r\n    flex-direction: column;\r\n    gap: 16px;\r\n    \r\n    .btn-primary {\r\n      width: 100%;\r\n    }\r\n  }\r\n  \r\n  .users-grid {\r\n    grid-template-columns: 1fr;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 496:
/*!*****************************************************************************!*\
  !*** ./src/app/layouts/admin-layout/admin-layout.component.scss?ngResource ***!
  \*****************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
.admin-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #f1f5f9;
}

.admin-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: #1e293b;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  z-index: 100;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.toggle-sidebar-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 20px;
  color: white;
  padding: 8px;
  border-radius: 8px;
}
.toggle-sidebar-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.logo-text {
  font-weight: 600;
  font-size: 18px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-info {
  text-align: right;
}
.user-info .user-name {
  display: block;
  font-size: 14px;
  font-weight: 500;
}
.user-info .user-role {
  display: block;
  font-size: 11px;
  opacity: 0.7;
}

.logout-btn {
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
}
.logout-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.admin-sidebar {
  position: fixed;
  top: 60px;
  left: 0;
  bottom: 0;
  width: 260px;
  background: white;
  border-right: 1px solid #e2e8f0;
  transition: width 0.3s ease;
  z-index: 99;
  overflow-y: auto;
}
.admin-sidebar.collapsed {
  width: 70px;
}
.admin-sidebar.collapsed .menu-label {
  display: none;
}

.sidebar-nav {
  padding: 20px 12px;
}
.sidebar-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.sidebar-nav ul li {
  margin-bottom: 4px;
}
.sidebar-nav ul li a {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 10px;
  text-decoration: none;
  color: #475569;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
}
.sidebar-nav ul li a:hover {
  background: #f1f5f9;
  color: #3b82f6;
}
.sidebar-nav ul li a.active {
  background: #3b82f6;
  color: white;
}
.sidebar-nav ul li a .menu-icon {
  font-size: 20px;
}

.admin-content {
  margin-top: 60px;
  margin-left: 260px;
  transition: margin-left 0.3s ease;
  flex: 1;
}
.admin-content.sidebar-collapsed {
  margin-left: 70px;
}

.content-wrapper {
  padding: 24px;
  min-height: calc(100vh - 60px - 50px);
}

.admin-footer {
  margin-left: 260px;
  transition: margin-left 0.3s ease;
  background: white;
  border-top: 1px solid #e2e8f0;
  padding: 16px 24px;
  text-align: center;
  font-size: 12px;
  color: #64748b;
}
.admin-footer.sidebar-collapsed {
  margin-left: 70px;
}

.icon-menu::before {
  content: "☰";
}

@media (max-width: 768px) {
  .admin-sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  .admin-sidebar.mobile-open {
    transform: translateX(0);
  }
  .admin-content, .admin-footer {
    margin-left: 0;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/layouts/admin-layout/admin-layout.component.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB;EACE,aAAA;EACA,sBAAA;EACA,iBAAA;EACA,mBAAA;AAEF;;AAEA;EACE,eAAA;EACA,MAAA;EACA,OAAA;EACA,QAAA;EACA,YAAA;EACA,mBAAA;EACA,YAAA;EACA,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,eAAA;EACA,YAAA;AACF;;AAEA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;AACF;;AAEA;EACE,gBAAA;EACA,YAAA;EACA,eAAA;EACA,eAAA;EACA,YAAA;EACA,YAAA;EACA,kBAAA;AACF;AACE;EACE,oCAAA;AACJ;;AAGA;EACE,gBAAA;EACA,eAAA;AAAF;;AAGA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;AAAF;;AAGA;EACE,iBAAA;AAAF;AAEE;EACE,cAAA;EACA,eAAA;EACA,gBAAA;AAAJ;AAGE;EACE,cAAA;EACA,eAAA;EACA,YAAA;AADJ;;AAKA;EACE,oCAAA;EACA,YAAA;EACA,YAAA;EACA,iBAAA;EACA,kBAAA;EACA,eAAA;AAFF;AAIE;EACE,oCAAA;AAFJ;;AAOA;EACE,eAAA;EACA,SAAA;EACA,OAAA;EACA,SAAA;EACA,YAAA;EACA,iBAAA;EACA,+BAAA;EACA,2BAAA;EACA,WAAA;EACA,gBAAA;AAJF;AAME;EACE,WAAA;AAJJ;AAMI;EACE,aAAA;AAJN;;AASA;EACE,kBAAA;AANF;AAQE;EACE,gBAAA;EACA,UAAA;EACA,SAAA;AANJ;AAQI;EACE,kBAAA;AANN;AAQM;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,mBAAA;EACA,qBAAA;EACA,cAAA;EACA,eAAA;EACA,gBAAA;EACA,oBAAA;AANR;AAQQ;EACE,mBAAA;EACA,cAAA;AANV;AASQ;EACE,mBAAA;EACA,YAAA;AAPV;AAUQ;EACE,eAAA;AARV;;AAgBA;EACE,gBAAA;EACA,kBAAA;EACA,iCAAA;EACA,OAAA;AAbF;AAeE;EACE,iBAAA;AAbJ;;AAiBA;EACE,aAAA;EACA,qCAAA;AAdF;;AAkBA;EACE,kBAAA;EACA,iCAAA;EACA,iBAAA;EACA,6BAAA;EACA,kBAAA;EACA,kBAAA;EACA,eAAA;EACA,cAAA;AAfF;AAiBE;EACE,iBAAA;AAfJ;;AAoBA;EAAqB,YAAA;AAhBrB;;AAmBA;EACE;IACE,4BAAA;IACA,+BAAA;EAhBF;EAkBE;IACE,wBAAA;EAhBJ;EAoBA;IACE,cAAA;EAlBF;AACF","sourcesContent":[".admin-layout {\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-height: 100vh;\r\n  background: #f1f5f9;\r\n}\r\n\r\n// Header\r\n.admin-header {\r\n  position: fixed;\r\n  top: 0;\r\n  left: 0;\r\n  right: 0;\r\n  height: 60px;\r\n  background: #1e293b;\r\n  color: white;\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 0 24px;\r\n  z-index: 100;\r\n}\r\n\r\n.header-left {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 20px;\r\n}\r\n\r\n.toggle-sidebar-btn {\r\n  background: none;\r\n  border: none;\r\n  cursor: pointer;\r\n  font-size: 20px;\r\n  color: white;\r\n  padding: 8px;\r\n  border-radius: 8px;\r\n  \r\n  &:hover {\r\n    background: rgba(255, 255, 255, 0.1);\r\n  }\r\n}\r\n\r\n.logo-text {\r\n  font-weight: 600;\r\n  font-size: 18px;\r\n}\r\n\r\n.header-right {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 20px;\r\n}\r\n\r\n.user-info {\r\n  text-align: right;\r\n  \r\n  .user-name {\r\n    display: block;\r\n    font-size: 14px;\r\n    font-weight: 500;\r\n  }\r\n  \r\n  .user-role {\r\n    display: block;\r\n    font-size: 11px;\r\n    opacity: 0.7;\r\n  }\r\n}\r\n\r\n.logout-btn {\r\n  background: rgba(255, 255, 255, 0.1);\r\n  border: none;\r\n  color: white;\r\n  padding: 8px 16px;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  \r\n  &:hover {\r\n    background: rgba(255, 255, 255, 0.2);\r\n  }\r\n}\r\n\r\n// Sidebar\r\n.admin-sidebar {\r\n  position: fixed;\r\n  top: 60px;\r\n  left: 0;\r\n  bottom: 0;\r\n  width: 260px;\r\n  background: white;\r\n  border-right: 1px solid #e2e8f0;\r\n  transition: width 0.3s ease;\r\n  z-index: 99;\r\n  overflow-y: auto;\r\n  \r\n  &.collapsed {\r\n    width: 70px;\r\n    \r\n    .menu-label {\r\n      display: none;\r\n    }\r\n  }\r\n}\r\n\r\n.sidebar-nav {\r\n  padding: 20px 12px;\r\n  \r\n  ul {\r\n    list-style: none;\r\n    padding: 0;\r\n    margin: 0;\r\n    \r\n    li {\r\n      margin-bottom: 4px;\r\n      \r\n      a {\r\n        display: flex;\r\n        align-items: center;\r\n        gap: 12px;\r\n        padding: 12px;\r\n        border-radius: 10px;\r\n        text-decoration: none;\r\n        color: #475569;\r\n        font-size: 14px;\r\n        font-weight: 500;\r\n        transition: all 0.2s;\r\n        \r\n        &:hover {\r\n          background: #f1f5f9;\r\n          color: #3b82f6;\r\n        }\r\n        \r\n        &.active {\r\n          background: #3b82f6;\r\n          color: white;\r\n        }\r\n        \r\n        .menu-icon {\r\n          font-size: 20px;\r\n        }\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n// Main Content\r\n.admin-content {\r\n  margin-top: 60px;\r\n  margin-left: 260px;\r\n  transition: margin-left 0.3s ease;\r\n  flex: 1;\r\n  \r\n  &.sidebar-collapsed {\r\n    margin-left: 70px;\r\n  }\r\n}\r\n\r\n.content-wrapper {\r\n  padding: 24px;\r\n  min-height: calc(100vh - 60px - 50px);\r\n}\r\n\r\n// Footer\r\n.admin-footer {\r\n  margin-left: 260px;\r\n  transition: margin-left 0.3s ease;\r\n  background: white;\r\n  border-top: 1px solid #e2e8f0;\r\n  padding: 16px 24px;\r\n  text-align: center;\r\n  font-size: 12px;\r\n  color: #64748b;\r\n  \r\n  &.sidebar-collapsed {\r\n    margin-left: 70px;\r\n  }\r\n}\r\n\r\n// Icons\r\n.icon-menu::before { content: '☰'; }\r\n\r\n// Responsive\r\n@media (max-width: 768px) {\r\n  .admin-sidebar {\r\n    transform: translateX(-100%);\r\n    transition: transform 0.3s ease;\r\n    \r\n    &.mobile-open {\r\n      transform: translateX(0);\r\n    }\r\n  }\r\n  \r\n  .admin-content, .admin-footer {\r\n    margin-left: 0;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 3430:
/*!***************************************************************************!*\
  !*** ./src/app/layouts/auth-layout/auth-layout.component.scss?ngResource ***!
  \***************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.auth-layout {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.auth-container {
  width: 100%;
  max-width: 450px;
}

.auth-card {
  background: white;
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.auth-header {
  text-align: center;
  margin-bottom: 32px;
}
.auth-header .auth-logo {
  height: 60px;
  margin-bottom: 20px;
}
.auth-header h1 {
  font-size: 28px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}
.auth-header p {
  color: #6b7280;
  font-size: 14px;
}

.auth-content {
  margin-bottom: 24px;
}

.auth-footer {
  text-align: center;
  font-size: 12px;
  color: #9ca3af;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
}

@media (max-width: 768px) {
  .auth-layout {
    padding: 16px;
  }
  .auth-card {
    padding: 24px;
  }
  .auth-header h1 {
    font-size: 24px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/layouts/auth-layout/auth-layout.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,6DAAA;EACA,aAAA;EACA,mBAAA;EACA,uBAAA;EACA,aAAA;AACF;;AAEA;EACE,WAAA;EACA,gBAAA;AACF;;AAEA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;EACA,0CAAA;AACF;;AAEA;EACE,kBAAA;EACA,mBAAA;AACF;AACE;EACE,YAAA;EACA,mBAAA;AACJ;AAEE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,kBAAA;AAAJ;AAGE;EACE,cAAA;EACA,eAAA;AADJ;;AAKA;EACE,mBAAA;AAFF;;AAKA;EACE,kBAAA;EACA,eAAA;EACA,cAAA;EACA,iBAAA;EACA,6BAAA;AAFF;;AAKA;EACE;IACE,aAAA;EAFF;EAKA;IACE,aAAA;EAHF;EAMA;IACE,eAAA;EAJF;AACF","sourcesContent":[".auth-layout {\r\n  min-height: 100vh;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 24px;\r\n}\r\n\r\n.auth-container {\r\n  width: 100%;\r\n  max-width: 450px;\r\n}\r\n\r\n.auth-card {\r\n  background: white;\r\n  border-radius: 24px;\r\n  padding: 40px;\r\n  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.auth-header {\r\n  text-align: center;\r\n  margin-bottom: 32px;\r\n  \r\n  .auth-logo {\r\n    height: 60px;\r\n    margin-bottom: 20px;\r\n  }\r\n  \r\n  h1 {\r\n    font-size: 28px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin-bottom: 8px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n    font-size: 14px;\r\n  }\r\n}\r\n\r\n.auth-content {\r\n  margin-bottom: 24px;\r\n}\r\n\r\n.auth-footer {\r\n  text-align: center;\r\n  font-size: 12px;\r\n  color: #9ca3af;\r\n  padding-top: 20px;\r\n  border-top: 1px solid #e5e7eb;\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .auth-layout {\r\n    padding: 16px;\r\n  }\r\n  \r\n  .auth-card {\r\n    padding: 24px;\r\n  }\r\n  \r\n  .auth-header h1 {\r\n    font-size: 24px;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 6750:
/*!***************************************************************************!*\
  !*** ./src/app/layouts/main-layout/main-layout.component.scss?ngResource ***!
  \***************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
.main-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  z-index: 100;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.toggle-sidebar-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 20px;
  padding: 8px;
  border-radius: 8px;
}
.toggle-sidebar-btn:hover {
  background: #f5f5f5;
}

.logo a {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}
.logo .logo-img {
  height: 32px;
}
.logo .logo-text {
  font-weight: 600;
  font-size: 18px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.notification-icon {
  position: relative;
}
.notification-icon .icon-link {
  font-size: 22px;
  text-decoration: none;
  color: #666;
  position: relative;
}
.notification-icon .badge {
  position: absolute;
  top: -8px;
  right: -12px;
  background: #ef4444;
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 20px;
  min-width: 18px;
  text-align: center;
}

.user-menu {
  position: relative;
}
.user-menu .user-avatar {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 30px;
  background: #f5f5f5;
}
.user-menu .user-avatar .avatar-initials {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
}
.user-menu .user-avatar .icon-chevron-down {
  font-size: 12px;
}
.user-menu .dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  min-width: 260px;
  z-index: 200;
}
.user-menu .dropdown-menu .user-info {
  padding: 16px;
}
.user-menu .dropdown-menu .user-info .user-name {
  display: block;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}
.user-menu .dropdown-menu .user-info .user-email, .user-menu .dropdown-menu .user-info .user-nni {
  display: block;
  font-size: 12px;
  color: #999;
}
.user-menu .dropdown-menu .divider {
  height: 1px;
  background: #eee;
  margin: 8px 0;
}
.user-menu .dropdown-menu .dropdown-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  text-decoration: none;
  color: #666;
  font-size: 14px;
  transition: background 0.2s;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  cursor: pointer;
}
.user-menu .dropdown-menu .dropdown-item:hover {
  background: #f5f5f5;
}
.user-menu .dropdown-menu .dropdown-item.logout {
  color: #ef4444;
}
.user-menu .dropdown-menu .dropdown-item.logout:hover {
  background: #fef2f2;
}

.main-sidebar {
  position: fixed;
  top: 64px;
  left: 0;
  bottom: 0;
  width: 260px;
  background: white;
  border-right: 1px solid #eee;
  transition: width 0.3s ease;
  z-index: 99;
  overflow-y: auto;
}
.main-sidebar.collapsed {
  width: 70px;
}
.main-sidebar.collapsed .nav-label {
  display: none;
}
.main-sidebar.collapsed .badge {
  display: none;
}

.sidebar-nav {
  padding: 20px 12px;
}
.sidebar-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.sidebar-nav ul li {
  margin-bottom: 4px;
}
.sidebar-nav ul li a {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 10px;
  text-decoration: none;
  color: #666;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  position: relative;
}
.sidebar-nav ul li a:hover {
  background: #f5f5f5;
  color: #667eea;
}
.sidebar-nav ul li a.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
.sidebar-nav ul li a i {
  font-size: 20px;
}
.sidebar-nav ul li a .badge {
  margin-left: auto;
  background: #ef4444;
  color: white;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 20px;
}

.main-content {
  margin-top: 64px;
  margin-left: 260px;
  transition: margin-left 0.3s ease;
  flex: 1;
}
.main-content.sidebar-collapsed {
  margin-left: 70px;
}

.content-wrapper {
  padding: 24px;
  min-height: calc(100vh - 64px - 60px);
}

.main-footer {
  margin-left: 260px;
  transition: margin-left 0.3s ease;
  background: white;
  border-top: 1px solid #eee;
  padding: 16px 24px;
}
.main-footer.sidebar-collapsed {
  margin-left: 70px;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: #999;
}
.footer-content .footer-links {
  display: flex;
  gap: 20px;
}
.footer-content .footer-links a {
  color: #999;
  text-decoration: none;
}
.footer-content .footer-links a:hover {
  color: #667eea;
}

.icon-menu::before {
  content: "☰";
}

.icon-dashboard::before {
  content: "📊";
}

.icon-device::before {
  content: "📱";
}

.icon-geofence::before {
  content: "📍";
}

.icon-location::before {
  content: "🗺️";
}

.icon-notification::before {
  content: "🔔";
}

.icon-user::before {
  content: "👥";
}

.icon-profile::before {
  content: "👤";
}

.icon-settings::before {
  content: "⚙️";
}

.icon-logout::before {
  content: "🚪";
}

.icon-chevron-down::before {
  content: "▼";
}

@media (max-width: 768px) {
  .main-sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  .main-sidebar.mobile-open {
    transform: translateX(0);
  }
  .main-content, .main-footer {
    margin-left: 0;
  }
  .logo-text {
    display: none;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/layouts/main-layout/main-layout.component.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB;EACE,aAAA;EACA,sBAAA;EACA,iBAAA;AAEF;;AAEA;EACE,eAAA;EACA,MAAA;EACA,OAAA;EACA,QAAA;EACA,YAAA;EACA,iBAAA;EACA,yCAAA;EACA,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,eAAA;EACA,YAAA;AACF;;AAEA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;AACF;;AAEA;EACE,gBAAA;EACA,YAAA;EACA,eAAA;EACA,eAAA;EACA,YAAA;EACA,kBAAA;AACF;AACE;EACE,mBAAA;AACJ;;AAIE;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,qBAAA;AADJ;AAIE;EACE,YAAA;AAFJ;AAKE;EACE,gBAAA;EACA,eAAA;EACA,6DAAA;EACA,qBAAA;EACA,6BAAA;EACA,oCAAA;AAHJ;;AAOA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;AAJF;;AAOA;EACE,kBAAA;AAJF;AAME;EACE,eAAA;EACA,qBAAA;EACA,WAAA;EACA,kBAAA;AAJJ;AAOE;EACE,kBAAA;EACA,SAAA;EACA,YAAA;EACA,mBAAA;EACA,YAAA;EACA,eAAA;EACA,gBAAA;EACA,gBAAA;EACA,mBAAA;EACA,eAAA;EACA,kBAAA;AALJ;;AASA;EACE,kBAAA;AANF;AAQE;EACE,aAAA;EACA,mBAAA;EACA,QAAA;EACA,eAAA;EACA,iBAAA;EACA,mBAAA;EACA,mBAAA;AANJ;AAQI;EACE,WAAA;EACA,YAAA;EACA,6DAAA;EACA,YAAA;EACA,kBAAA;EACA,aAAA;EACA,mBAAA;EACA,uBAAA;EACA,gBAAA;EACA,eAAA;AANN;AASI;EACE,eAAA;AAPN;AAWE;EACE,kBAAA;EACA,SAAA;EACA,QAAA;EACA,eAAA;EACA,iBAAA;EACA,mBAAA;EACA,yCAAA;EACA,gBAAA;EACA,YAAA;AATJ;AAWI;EACE,aAAA;AATN;AAWM;EACE,cAAA;EACA,gBAAA;EACA,WAAA;EACA,kBAAA;AATR;AAYM;EACE,cAAA;EACA,eAAA;EACA,WAAA;AAVR;AAcI;EACE,WAAA;EACA,gBAAA;EACA,aAAA;AAZN;AAeI;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,kBAAA;EACA,qBAAA;EACA,WAAA;EACA,eAAA;EACA,2BAAA;EACA,WAAA;EACA,gBAAA;EACA,gBAAA;EACA,YAAA;EACA,eAAA;AAbN;AAeM;EACE,mBAAA;AAbR;AAgBM;EACE,cAAA;AAdR;AAgBQ;EACE,mBAAA;AAdV;;AAsBA;EACE,eAAA;EACA,SAAA;EACA,OAAA;EACA,SAAA;EACA,YAAA;EACA,iBAAA;EACA,4BAAA;EACA,2BAAA;EACA,WAAA;EACA,gBAAA;AAnBF;AAqBE;EACE,WAAA;AAnBJ;AAqBI;EACE,aAAA;AAnBN;AAsBI;EACE,aAAA;AApBN;;AAyBA;EACE,kBAAA;AAtBF;AAwBE;EACE,gBAAA;EACA,UAAA;EACA,SAAA;AAtBJ;AAwBI;EACE,kBAAA;AAtBN;AAwBM;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,aAAA;EACA,mBAAA;EACA,qBAAA;EACA,WAAA;EACA,eAAA;EACA,gBAAA;EACA,oBAAA;EACA,kBAAA;AAtBR;AAwBQ;EACE,mBAAA;EACA,cAAA;AAtBV;AAyBQ;EACE,6DAAA;EACA,YAAA;AAvBV;AA0BQ;EACE,eAAA;AAxBV;AA2BQ;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,eAAA;EACA,gBAAA;EACA,mBAAA;AAzBV;;AAiCA;EACE,gBAAA;EACA,kBAAA;EACA,iCAAA;EACA,OAAA;AA9BF;AAgCE;EACE,iBAAA;AA9BJ;;AAkCA;EACE,aAAA;EACA,qCAAA;AA/BF;;AAmCA;EACE,kBAAA;EACA,iCAAA;EACA,iBAAA;EACA,0BAAA;EACA,kBAAA;AAhCF;AAkCE;EACE,iBAAA;AAhCJ;;AAoCA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,eAAA;EACA,WAAA;AAjCF;AAmCE;EACE,aAAA;EACA,SAAA;AAjCJ;AAmCI;EACE,WAAA;EACA,qBAAA;AAjCN;AAmCM;EACE,cAAA;AAjCR;;AAwCA;EAAqB,YAAA;AApCrB;;AAqCA;EAA0B,aAAA;AAjC1B;;AAkCA;EAAuB,aAAA;AA9BvB;;AA+BA;EAAyB,aAAA;AA3BzB;;AA4BA;EAAyB,cAAA;AAxBzB;;AAyBA;EAA6B,aAAA;AArB7B;;AAsBA;EAAqB,aAAA;AAlBrB;;AAmBA;EAAwB,aAAA;AAfxB;;AAgBA;EAAyB,aAAA;AAZzB;;AAaA;EAAuB,aAAA;AATvB;;AAUA;EAA6B,YAAA;AAN7B;;AASA;EACE;IACE,4BAAA;IACA,+BAAA;EANF;EAQE;IACE,wBAAA;EANJ;EAUA;IACE,cAAA;EARF;EAWA;IACE,aAAA;EATF;AACF","sourcesContent":[".main-layout {\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-height: 100vh;\r\n}\r\n\r\n// Header\r\n.main-header {\r\n  position: fixed;\r\n  top: 0;\r\n  left: 0;\r\n  right: 0;\r\n  height: 64px;\r\n  background: white;\r\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 0 24px;\r\n  z-index: 100;\r\n}\r\n\r\n.header-left {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 20px;\r\n}\r\n\r\n.toggle-sidebar-btn {\r\n  background: none;\r\n  border: none;\r\n  cursor: pointer;\r\n  font-size: 20px;\r\n  padding: 8px;\r\n  border-radius: 8px;\r\n  \r\n  &:hover {\r\n    background: #f5f5f5;\r\n  }\r\n}\r\n\r\n.logo {\r\n  a {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 10px;\r\n    text-decoration: none;\r\n  }\r\n  \r\n  .logo-img {\r\n    height: 32px;\r\n  }\r\n  \r\n  .logo-text {\r\n    font-weight: 600;\r\n    font-size: 18px;\r\n    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n    background-clip: text;\r\n    -webkit-background-clip: text;\r\n    -webkit-text-fill-color: transparent;\r\n  }\r\n}\r\n\r\n.header-right {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 20px;\r\n}\r\n\r\n.notification-icon {\r\n  position: relative;\r\n  \r\n  .icon-link {\r\n    font-size: 22px;\r\n    text-decoration: none;\r\n    color: #666;\r\n    position: relative;\r\n  }\r\n  \r\n  .badge {\r\n    position: absolute;\r\n    top: -8px;\r\n    right: -12px;\r\n    background: #ef4444;\r\n    color: white;\r\n    font-size: 10px;\r\n    font-weight: 600;\r\n    padding: 2px 6px;\r\n    border-radius: 20px;\r\n    min-width: 18px;\r\n    text-align: center;\r\n  }\r\n}\r\n\r\n.user-menu {\r\n  position: relative;\r\n  \r\n  .user-avatar {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 8px;\r\n    cursor: pointer;\r\n    padding: 6px 12px;\r\n    border-radius: 30px;\r\n    background: #f5f5f5;\r\n    \r\n    .avatar-initials {\r\n      width: 32px;\r\n      height: 32px;\r\n      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n      color: white;\r\n      border-radius: 50%;\r\n      display: flex;\r\n      align-items: center;\r\n      justify-content: center;\r\n      font-weight: 600;\r\n      font-size: 14px;\r\n    }\r\n    \r\n    .icon-chevron-down {\r\n      font-size: 12px;\r\n    }\r\n  }\r\n  \r\n  .dropdown-menu {\r\n    position: absolute;\r\n    top: 100%;\r\n    right: 0;\r\n    margin-top: 8px;\r\n    background: white;\r\n    border-radius: 12px;\r\n    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);\r\n    min-width: 260px;\r\n    z-index: 200;\r\n    \r\n    .user-info {\r\n      padding: 16px;\r\n      \r\n      .user-name {\r\n        display: block;\r\n        font-weight: 600;\r\n        color: #333;\r\n        margin-bottom: 4px;\r\n      }\r\n      \r\n      .user-email, .user-nni {\r\n        display: block;\r\n        font-size: 12px;\r\n        color: #999;\r\n      }\r\n    }\r\n    \r\n    .divider {\r\n      height: 1px;\r\n      background: #eee;\r\n      margin: 8px 0;\r\n    }\r\n    \r\n    .dropdown-item {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 12px;\r\n      padding: 12px 16px;\r\n      text-decoration: none;\r\n      color: #666;\r\n      font-size: 14px;\r\n      transition: background 0.2s;\r\n      width: 100%;\r\n      text-align: left;\r\n      background: none;\r\n      border: none;\r\n      cursor: pointer;\r\n      \r\n      &:hover {\r\n        background: #f5f5f5;\r\n      }\r\n      \r\n      &.logout {\r\n        color: #ef4444;\r\n        \r\n        &:hover {\r\n          background: #fef2f2;\r\n        }\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n// Sidebar\r\n.main-sidebar {\r\n  position: fixed;\r\n  top: 64px;\r\n  left: 0;\r\n  bottom: 0;\r\n  width: 260px;\r\n  background: white;\r\n  border-right: 1px solid #eee;\r\n  transition: width 0.3s ease;\r\n  z-index: 99;\r\n  overflow-y: auto;\r\n  \r\n  &.collapsed {\r\n    width: 70px;\r\n    \r\n    .nav-label {\r\n      display: none;\r\n    }\r\n    \r\n    .badge {\r\n      display: none;\r\n    }\r\n  }\r\n}\r\n\r\n.sidebar-nav {\r\n  padding: 20px 12px;\r\n  \r\n  ul {\r\n    list-style: none;\r\n    padding: 0;\r\n    margin: 0;\r\n    \r\n    li {\r\n      margin-bottom: 4px;\r\n      \r\n      a {\r\n        display: flex;\r\n        align-items: center;\r\n        gap: 12px;\r\n        padding: 12px;\r\n        border-radius: 10px;\r\n        text-decoration: none;\r\n        color: #666;\r\n        font-size: 14px;\r\n        font-weight: 500;\r\n        transition: all 0.2s;\r\n        position: relative;\r\n        \r\n        &:hover {\r\n          background: #f5f5f5;\r\n          color: #667eea;\r\n        }\r\n        \r\n        &.active {\r\n          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n          color: white;\r\n        }\r\n        \r\n        i {\r\n          font-size: 20px;\r\n        }\r\n        \r\n        .badge {\r\n          margin-left: auto;\r\n          background: #ef4444;\r\n          color: white;\r\n          font-size: 10px;\r\n          padding: 2px 6px;\r\n          border-radius: 20px;\r\n        }\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n// Main Content\r\n.main-content {\r\n  margin-top: 64px;\r\n  margin-left: 260px;\r\n  transition: margin-left 0.3s ease;\r\n  flex: 1;\r\n  \r\n  &.sidebar-collapsed {\r\n    margin-left: 70px;\r\n  }\r\n}\r\n\r\n.content-wrapper {\r\n  padding: 24px;\r\n  min-height: calc(100vh - 64px - 60px);\r\n}\r\n\r\n// Footer\r\n.main-footer {\r\n  margin-left: 260px;\r\n  transition: margin-left 0.3s ease;\r\n  background: white;\r\n  border-top: 1px solid #eee;\r\n  padding: 16px 24px;\r\n  \r\n  &.sidebar-collapsed {\r\n    margin-left: 70px;\r\n  }\r\n}\r\n\r\n.footer-content {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  font-size: 13px;\r\n  color: #999;\r\n  \r\n  .footer-links {\r\n    display: flex;\r\n    gap: 20px;\r\n    \r\n    a {\r\n      color: #999;\r\n      text-decoration: none;\r\n      \r\n      &:hover {\r\n        color: #667eea;\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n// Icons\r\n.icon-menu::before { content: '☰'; }\r\n.icon-dashboard::before { content: '📊'; }\r\n.icon-device::before { content: '📱'; }\r\n.icon-geofence::before { content: '📍'; }\r\n.icon-location::before { content: '🗺️'; }\r\n.icon-notification::before { content: '🔔'; }\r\n.icon-user::before { content: '👥'; }\r\n.icon-profile::before { content: '👤'; }\r\n.icon-settings::before { content: '⚙️'; }\r\n.icon-logout::before { content: '🚪'; }\r\n.icon-chevron-down::before { content: '▼'; }\r\n\r\n// Responsive\r\n@media (max-width: 768px) {\r\n  .main-sidebar {\r\n    transform: translateX(-100%);\r\n    transition: transform 0.3s ease;\r\n    \r\n    &.mobile-open {\r\n      transform: translateX(0);\r\n    }\r\n  }\r\n  \r\n  .main-content, .main-footer {\r\n    margin-left: 0;\r\n  }\r\n  \r\n  .logo-text {\r\n    display: none;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 2609:
/*!*****************************************************************************************************!*\
  !*** ./src/app/shared/components/confirmation-dialog/confirmation-dialog.component.scss?ngResource ***!
  \*****************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 10000;
  display: flex;
  justify-content: center;
  align-items: center;
}

.dialog-container {
  background: white;
  border-radius: 12px;
  min-width: 400px;
  max-width: 90%;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}
.dialog-container.warning .btn-confirm {
  background: #f59e0b;
}
.dialog-container.danger .btn-confirm {
  background: #ef4444;
}
.dialog-container.info .btn-confirm {
  background: #3b82f6;
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
}
.dialog-header h2 {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}
.dialog-header .close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #9ca3af;
}
.dialog-header .close-btn:hover {
  color: #6b7280;
}

.dialog-body {
  padding: 20px;
}
.dialog-body p {
  color: #4b5563;
  margin: 0;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 20px;
  border-top: 1px solid #e5e7eb;
}
.dialog-footer button {
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}
.dialog-footer .btn-cancel {
  background: #f3f4f6;
  border: none;
}
.dialog-footer .btn-cancel:hover {
  background: #e5e7eb;
}
.dialog-footer .btn-confirm {
  background: #667eea;
  color: white;
  border: none;
}
.dialog-footer .btn-confirm:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}`, "",{"version":3,"sources":["webpack://./src/app/shared/components/confirmation-dialog/confirmation-dialog.component.scss"],"names":[],"mappings":"AAAA;EACE,eAAA;EACA,MAAA;EACA,OAAA;EACA,QAAA;EACA,SAAA;EACA,8BAAA;EACA,cAAA;EACA,aAAA;EACA,uBAAA;EACA,mBAAA;AACF;;AAEA;EACE,iBAAA;EACA,mBAAA;EACA,gBAAA;EACA,cAAA;EACA,+CAAA;EACA,gBAAA;AACF;AACE;EAAyB,mBAAA;AAE3B;AADE;EAAwB,mBAAA;AAI1B;AAHE;EAAsB,mBAAA;AAMxB;;AAHA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,kBAAA;EACA,gCAAA;AAMF;AAJE;EACE,eAAA;EACA,gBAAA;EACA,cAAA;EACA,SAAA;AAMJ;AAHE;EACE,gBAAA;EACA,YAAA;EACA,eAAA;EACA,eAAA;EACA,cAAA;AAKJ;AAHI;EACE,cAAA;AAKN;;AAAA;EACE,aAAA;AAGF;AADE;EACE,cAAA;EACA,SAAA;AAGJ;;AACA;EACE,aAAA;EACA,yBAAA;EACA,SAAA;EACA,kBAAA;EACA,6BAAA;AAEF;AAAE;EACE,iBAAA;EACA,kBAAA;EACA,eAAA;EACA,eAAA;EACA,oBAAA;AAEJ;AACE;EACE,mBAAA;EACA,YAAA;AACJ;AACI;EACE,mBAAA;AACN;AAGE;EACE,mBAAA;EACA,YAAA;EACA,YAAA;AADJ;AAGI;EACE,YAAA;EACA,2BAAA;AADN","sourcesContent":[".dialog-overlay {\r\n  position: fixed;\r\n  top: 0;\r\n  left: 0;\r\n  right: 0;\r\n  bottom: 0;\r\n  background: rgba(0, 0, 0, 0.5);\r\n  z-index: 10000;\r\n  display: flex;\r\n  justify-content: center;\r\n  align-items: center;\r\n}\r\n\r\n.dialog-container {\r\n  background: white;\r\n  border-radius: 12px;\r\n  min-width: 400px;\r\n  max-width: 90%;\r\n  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);\r\n  overflow: hidden;\r\n  \r\n  &.warning .btn-confirm { background: #f59e0b; }\r\n  &.danger .btn-confirm { background: #ef4444; }\r\n  &.info .btn-confirm { background: #3b82f6; }\r\n}\r\n\r\n.dialog-header {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 16px 20px;\r\n  border-bottom: 1px solid #e5e7eb;\r\n  \r\n  h2 {\r\n    font-size: 18px;\r\n    font-weight: 600;\r\n    color: #1f2937;\r\n    margin: 0;\r\n  }\r\n  \r\n  .close-btn {\r\n    background: none;\r\n    border: none;\r\n    font-size: 24px;\r\n    cursor: pointer;\r\n    color: #9ca3af;\r\n    \r\n    &:hover {\r\n      color: #6b7280;\r\n    }\r\n  }\r\n}\r\n\r\n.dialog-body {\r\n  padding: 20px;\r\n  \r\n  p {\r\n    color: #4b5563;\r\n    margin: 0;\r\n  }\r\n}\r\n\r\n.dialog-footer {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 12px;\r\n  padding: 16px 20px;\r\n  border-top: 1px solid #e5e7eb;\r\n  \r\n  button {\r\n    padding: 8px 16px;\r\n    border-radius: 6px;\r\n    font-size: 14px;\r\n    cursor: pointer;\r\n    transition: all 0.2s;\r\n  }\r\n  \r\n  .btn-cancel {\r\n    background: #f3f4f6;\r\n    border: none;\r\n    \r\n    &:hover {\r\n      background: #e5e7eb;\r\n    }\r\n  }\r\n  \r\n  .btn-confirm {\r\n    background: #667eea;\r\n    color: white;\r\n    border: none;\r\n    \r\n    &:hover {\r\n      opacity: 0.9;\r\n      transform: translateY(-1px);\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 5997:
/*!***************************************************************************!*\
  !*** ./src/app/shared/components/footer/footer.component.scss?ngResource ***!
  \***************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.footer {
  background: white;
  border-top: 1px solid #e5e7eb;
  padding: 20px 0;
  margin-top: auto;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    text-align: center;
  }
}

.copyright {
  color: #6b7280;
  font-size: 13px;
}

.links {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}
.links a {
  color: #6b7280;
  text-decoration: none;
  font-size: 13px;
  transition: color 0.3s;
}
.links a:hover {
  color: #667eea;
}

.version {
  color: #9ca3af;
  font-size: 12px;
}`, "",{"version":3,"sources":["webpack://./src/app/shared/components/footer/footer.component.scss"],"names":[],"mappings":"AAAA;EACE,iBAAA;EACA,6BAAA;EACA,eAAA;EACA,gBAAA;AACF;;AAEA;EACE,iBAAA;EACA,cAAA;EACA,eAAA;AACF;;AAEA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,eAAA;EACA,SAAA;AACF;AACE;EAPF;IAQI,sBAAA;IACA,kBAAA;EAEF;AACF;;AACA;EACE,cAAA;EACA,eAAA;AAEF;;AACA;EACE,aAAA;EACA,SAAA;EACA,eAAA;AAEF;AAAE;EACE,cAAA;EACA,qBAAA;EACA,eAAA;EACA,sBAAA;AAEJ;AAAI;EACE,cAAA;AAEN;;AAGA;EACE,cAAA;EACA,eAAA;AAAF","sourcesContent":[".footer {\r\n  background: white;\r\n  border-top: 1px solid #e5e7eb;\r\n  padding: 20px 0;\r\n  margin-top: auto;\r\n}\r\n\r\n.footer-container {\r\n  max-width: 1400px;\r\n  margin: 0 auto;\r\n  padding: 0 24px;\r\n}\r\n\r\n.footer-content {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 16px;\r\n  \r\n  @media (max-width: 768px) {\r\n    flex-direction: column;\r\n    text-align: center;\r\n  }\r\n}\r\n\r\n.copyright {\r\n  color: #6b7280;\r\n  font-size: 13px;\r\n}\r\n\r\n.links {\r\n  display: flex;\r\n  gap: 24px;\r\n  flex-wrap: wrap;\r\n  \r\n  a {\r\n    color: #6b7280;\r\n    text-decoration: none;\r\n    font-size: 13px;\r\n    transition: color 0.3s;\r\n    \r\n    &:hover {\r\n      color: #667eea;\r\n    }\r\n  }\r\n}\r\n\r\n.version {\r\n  color: #9ca3af;\r\n  font-size: 12px;\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 6661:
/*!*********************************************************************************!*\
  !*** ./src/app/shared/components/forbidden/forbidden.component.scss?ngResource ***!
  \*********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.forbidden-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.forbidden-card {
  background: white;
  border-radius: 24px;
  padding: 48px;
  text-align: center;
  max-width: 450px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
.forbidden-card .icon {
  font-size: 80px;
  margin-bottom: 24px;
}
.forbidden-card h1 {
  color: #1f2937;
  font-size: 28px;
  margin-bottom: 12px;
}
.forbidden-card p {
  color: #6b7280;
  font-size: 16px;
  margin-bottom: 32px;
}
.forbidden-card .btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 28px;
  border-radius: 30px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}
.forbidden-card .btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgba(102, 126, 234, 0.4);
}`, "",{"version":3,"sources":["webpack://./src/app/shared/components/forbidden/forbidden.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,uBAAA;EACA,mBAAA;EACA,iBAAA;EACA,6DAAA;AACF;;AAEA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;EACA,kBAAA;EACA,gBAAA;EACA,+CAAA;AACF;AACE;EACE,eAAA;EACA,mBAAA;AACJ;AAEE;EACE,cAAA;EACA,eAAA;EACA,mBAAA;AAAJ;AAGE;EACE,cAAA;EACA,eAAA;EACA,mBAAA;AADJ;AAIE;EACE,6DAAA;EACA,YAAA;EACA,YAAA;EACA,kBAAA;EACA,mBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AAFJ;AAII;EACE,2BAAA;EACA,qDAAA;AAFN","sourcesContent":[".forbidden-container {\r\n  display: flex;\r\n  justify-content: center;\r\n  align-items: center;\r\n  min-height: 100vh;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n}\r\n\r\n.forbidden-card {\r\n  background: white;\r\n  border-radius: 24px;\r\n  padding: 48px;\r\n  text-align: center;\r\n  max-width: 450px;\r\n  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);\r\n  \r\n  .icon {\r\n    font-size: 80px;\r\n    margin-bottom: 24px;\r\n  }\r\n  \r\n  h1 {\r\n    color: #1f2937;\r\n    font-size: 28px;\r\n    margin-bottom: 12px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n    font-size: 16px;\r\n    margin-bottom: 32px;\r\n  }\r\n  \r\n  .btn-primary {\r\n    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n    color: white;\r\n    border: none;\r\n    padding: 12px 28px;\r\n    border-radius: 30px;\r\n    font-size: 14px;\r\n    font-weight: 600;\r\n    cursor: pointer;\r\n    transition: all 0.3s;\r\n    \r\n    &:hover {\r\n      transform: translateY(-2px);\r\n      box-shadow: 0 10px 15px -3px rgba(102, 126, 234, 0.4);\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 3665:
/*!***************************************************************************!*\
  !*** ./src/app/shared/components/header/header.component.scss?ngResource ***!
  \***************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  z-index: 1000;
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  height: 64px;
  max-width: 1400px;
  margin: 0 auto;
}

.logo a {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}
.logo .logo-img {
  height: 32px;
}
.logo .logo-text {
  font-weight: 600;
  font-size: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

@media (max-width: 768px) {
  .nav-desktop {
    display: none;
  }
}
.nav-desktop ul {
  display: flex;
  gap: 4px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.nav-desktop ul li a {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 8px;
  text-decoration: none;
  color: #666;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s;
  position: relative;
}
.nav-desktop ul li a:hover {
  background: #f5f5f5;
  color: #667eea;
}
.nav-desktop ul li a.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
.nav-desktop ul li .notif-link .badge {
  position: absolute;
  top: -4px;
  right: -8px;
  background: #ef4444;
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 20px;
  min-width: 18px;
  text-align: center;
}

.user-menu {
  position: relative;
}
.user-menu .user-avatar {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 12px;
  border-radius: 30px;
  background: #f5f5f5;
  border: none;
  transition: all 0.3s;
}
.user-menu .user-avatar:hover {
  background: #e8e8e8;
}
.user-menu .user-avatar .avatar-initials {
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
}
.user-menu .user-avatar .icon-chevron-down {
  font-size: 12px;
  transition: transform 0.3s;
}
.user-menu .user-avatar .icon-chevron-down.rotate {
  transform: rotate(180deg);
}
.user-menu .dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  min-width: 280px;
  overflow: hidden;
  z-index: 1001;
}
.user-menu .dropdown-menu .user-info {
  padding: 16px;
  background: #f9fafb;
}
.user-menu .dropdown-menu .user-info .user-name {
  display: block;
  font-weight: 600;
  font-size: 14px;
  color: #333;
  margin-bottom: 4px;
}
.user-menu .dropdown-menu .user-info .user-email {
  display: block;
  font-size: 12px;
  color: #999;
  margin-bottom: 8px;
}
.user-menu .dropdown-menu .user-info .user-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.user-menu .dropdown-menu .user-info .user-roles .role-badge {
  background: #e5e7eb;
  color: #666;
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 12px;
}
.user-menu .dropdown-menu .divider {
  height: 1px;
  background: #eee;
  margin: 8px 0;
}
.user-menu .dropdown-menu .dropdown-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 16px;
  border: none;
  background: none;
  text-align: left;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
}
.user-menu .dropdown-menu .dropdown-item:hover {
  background: #f5f5f5;
  color: #667eea;
}
.user-menu .dropdown-menu .dropdown-item.logout {
  color: #ef4444;
}
.user-menu .dropdown-menu .dropdown-item.logout:hover {
  background: #fef2f2;
}
.user-menu .dropdown-menu .dropdown-item .badge {
  margin-left: auto;
  background: #ef4444;
  color: white;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 20px;
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 24px;
  color: #333;
  padding: 8px;
}
@media (max-width: 768px) {
  .mobile-menu-btn {
    display: block;
  }
}

.nav-mobile {
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  bottom: 0;
  background: white;
  z-index: 999;
  overflow-y: auto;
  padding: 20px;
}
.nav-mobile ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.nav-mobile ul li {
  margin-bottom: 8px;
}
.nav-mobile ul li a, .nav-mobile ul li .logout-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  text-decoration: none;
  color: #666;
  font-size: 16px;
  transition: all 0.3s;
  width: 100%;
  background: none;
  border: none;
  cursor: pointer;
}
.nav-mobile ul li a:hover, .nav-mobile ul li .logout-btn:hover {
  background: #f5f5f5;
  color: #667eea;
}
.nav-mobile ul li a .badge, .nav-mobile ul li .logout-btn .badge {
  margin-left: auto;
  background: #ef4444;
  color: white;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 20px;
}
.nav-mobile ul li .logout-btn {
  color: #ef4444;
}
.nav-mobile ul li .logout-btn:hover {
  background: #fef2f2;
}
.nav-mobile ul li.divider {
  height: 1px;
  background: #eee;
  margin: 16px 0;
}

.icon-dashboard::before {
  content: "📊";
}

.icon-device::before {
  content: "📱";
}

.icon-geofence::before {
  content: "📍";
}

.icon-location::before {
  content: "🗺️";
}

.icon-notification::before {
  content: "🔔";
}

.icon-user::before {
  content: "👤";
}

.icon-profile::before {
  content: "👤";
}

.icon-settings::before {
  content: "⚙️";
}

.icon-logout::before {
  content: "🚪";
}

.icon-chevron-down::before {
  content: "▼";
}

.icon-menu::before {
  content: "☰";
}

@media (max-width: 768px) {
  .header-container {
    padding: 0 16px;
  }
  .logo-text {
    font-size: 18px;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/shared/components/header/header.component.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB;EACE,eAAA;EACA,MAAA;EACA,OAAA;EACA,QAAA;EACA,iBAAA;EACA,yCAAA;EACA,aAAA;AAEF;;AACA;EACE,aAAA;EACA,8BAAA;EACA,mBAAA;EACA,eAAA;EACA,YAAA;EACA,iBAAA;EACA,cAAA;AAEF;;AAGE;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,qBAAA;AAAJ;AAGE;EACE,YAAA;AADJ;AAIE;EACE,gBAAA;EACA,eAAA;EACA,6DAAA;EACA,qBAAA;EACA,6BAAA;EACA,oCAAA;AAFJ;;AAQE;EADF;IAEI,aAAA;EAJF;AACF;AAME;EACE,aAAA;EACA,QAAA;EACA,gBAAA;EACA,SAAA;EACA,UAAA;AAJJ;AAOM;EACE,aAAA;EACA,mBAAA;EACA,QAAA;EACA,iBAAA;EACA,kBAAA;EACA,qBAAA;EACA,WAAA;EACA,eAAA;EACA,gBAAA;EACA,oBAAA;EACA,kBAAA;AALR;AAOQ;EACE,mBAAA;EACA,cAAA;AALV;AAQQ;EACE,6DAAA;EACA,YAAA;AANV;AAUM;EACE,kBAAA;EACA,SAAA;EACA,WAAA;EACA,mBAAA;EACA,YAAA;EACA,eAAA;EACA,gBAAA;EACA,gBAAA;EACA,mBAAA;EACA,eAAA;EACA,kBAAA;AARR;;AAeA;EACE,kBAAA;AAZF;AAcE;EACE,aAAA;EACA,mBAAA;EACA,QAAA;EACA,eAAA;EACA,iBAAA;EACA,mBAAA;EACA,mBAAA;EACA,YAAA;EACA,oBAAA;AAZJ;AAcI;EACE,mBAAA;AAZN;AAeI;EACE,WAAA;EACA,YAAA;EACA,6DAAA;EACA,YAAA;EACA,kBAAA;EACA,aAAA;EACA,mBAAA;EACA,uBAAA;EACA,gBAAA;EACA,eAAA;AAbN;AAgBI;EACE,eAAA;EACA,0BAAA;AAdN;AAgBM;EACE,yBAAA;AAdR;AAmBE;EACE,kBAAA;EACA,SAAA;EACA,QAAA;EACA,eAAA;EACA,iBAAA;EACA,mBAAA;EACA,yCAAA;EACA,gBAAA;EACA,gBAAA;EACA,aAAA;AAjBJ;AAmBI;EACE,aAAA;EACA,mBAAA;AAjBN;AAmBM;EACE,cAAA;EACA,gBAAA;EACA,eAAA;EACA,WAAA;EACA,kBAAA;AAjBR;AAoBM;EACE,cAAA;EACA,eAAA;EACA,WAAA;EACA,kBAAA;AAlBR;AAqBM;EACE,aAAA;EACA,eAAA;EACA,QAAA;AAnBR;AAqBQ;EACE,mBAAA;EACA,WAAA;EACA,eAAA;EACA,gBAAA;EACA,mBAAA;AAnBV;AAwBI;EACE,WAAA;EACA,gBAAA;EACA,aAAA;AAtBN;AAyBI;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,WAAA;EACA,kBAAA;EACA,YAAA;EACA,gBAAA;EACA,gBAAA;EACA,eAAA;EACA,WAAA;EACA,eAAA;EACA,oBAAA;EACA,kBAAA;AAvBN;AAyBM;EACE,mBAAA;EACA,cAAA;AAvBR;AA0BM;EACE,cAAA;AAxBR;AA0BQ;EACE,mBAAA;AAxBV;AA4BM;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,eAAA;EACA,gBAAA;EACA,mBAAA;AA1BR;;AAiCA;EACE,aAAA;EACA,gBAAA;EACA,YAAA;EACA,eAAA;EACA,eAAA;EACA,WAAA;EACA,YAAA;AA9BF;AAgCE;EATF;IAUI,cAAA;EA7BF;AACF;;AAiCA;EACE,eAAA;EACA,SAAA;EACA,OAAA;EACA,QAAA;EACA,SAAA;EACA,iBAAA;EACA,YAAA;EACA,gBAAA;EACA,aAAA;AA9BF;AAgCE;EACE,gBAAA;EACA,UAAA;EACA,SAAA;AA9BJ;AAgCI;EACE,kBAAA;AA9BN;AAgCM;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,kBAAA;EACA,mBAAA;EACA,qBAAA;EACA,WAAA;EACA,eAAA;EACA,oBAAA;EACA,WAAA;EACA,gBAAA;EACA,YAAA;EACA,eAAA;AA9BR;AAgCQ;EACE,mBAAA;EACA,cAAA;AA9BV;AAiCQ;EACE,iBAAA;EACA,mBAAA;EACA,YAAA;EACA,eAAA;EACA,gBAAA;EACA,mBAAA;AA/BV;AAmCM;EACE,cAAA;AAjCR;AAmCQ;EACE,mBAAA;AAjCV;AAqCM;EACE,WAAA;EACA,gBAAA;EACA,cAAA;AAnCR;;AA0CA;EAA0B,aAAA;AAtC1B;;AAuCA;EAAuB,aAAA;AAnCvB;;AAoCA;EAAyB,aAAA;AAhCzB;;AAiCA;EAAyB,cAAA;AA7BzB;;AA8BA;EAA6B,aAAA;AA1B7B;;AA2BA;EAAqB,aAAA;AAvBrB;;AAwBA;EAAwB,aAAA;AApBxB;;AAqBA;EAAyB,aAAA;AAjBzB;;AAkBA;EAAuB,aAAA;AAdvB;;AAeA;EAA6B,YAAA;AAX7B;;AAYA;EAAqB,YAAA;AARrB;;AAWA;EACE;IACE,eAAA;EARF;EAWA;IACE,eAAA;EATF;AACF","sourcesContent":[".header {\r\n  position: fixed;\r\n  top: 0;\r\n  left: 0;\r\n  right: 0;\r\n  background: white;\r\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);\r\n  z-index: 1000;\r\n}\r\n\r\n.header-container {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  padding: 0 24px;\r\n  height: 64px;\r\n  max-width: 1400px;\r\n  margin: 0 auto;\r\n}\r\n\r\n// Logo\r\n.logo {\r\n  a {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 10px;\r\n    text-decoration: none;\r\n  }\r\n  \r\n  .logo-img {\r\n    height: 32px;\r\n  }\r\n  \r\n  .logo-text {\r\n    font-weight: 600;\r\n    font-size: 20px;\r\n    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n    background-clip: text;\r\n    -webkit-background-clip: text;\r\n    -webkit-text-fill-color: transparent;\r\n  }\r\n}\r\n\r\n// Navigation Desktop\r\n.nav-desktop {\r\n  @media (max-width: 768px) {\r\n    display: none;\r\n  }\r\n  \r\n  ul {\r\n    display: flex;\r\n    gap: 4px;\r\n    list-style: none;\r\n    margin: 0;\r\n    padding: 0;\r\n    \r\n    li {\r\n      a {\r\n        display: flex;\r\n        align-items: center;\r\n        gap: 8px;\r\n        padding: 8px 16px;\r\n        border-radius: 8px;\r\n        text-decoration: none;\r\n        color: #666;\r\n        font-size: 14px;\r\n        font-weight: 500;\r\n        transition: all 0.3s;\r\n        position: relative;\r\n        \r\n        &:hover {\r\n          background: #f5f5f5;\r\n          color: #667eea;\r\n        }\r\n        \r\n        &.active {\r\n          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n          color: white;\r\n        }\r\n      }\r\n      \r\n      .notif-link .badge {\r\n        position: absolute;\r\n        top: -4px;\r\n        right: -8px;\r\n        background: #ef4444;\r\n        color: white;\r\n        font-size: 10px;\r\n        font-weight: 600;\r\n        padding: 2px 6px;\r\n        border-radius: 20px;\r\n        min-width: 18px;\r\n        text-align: center;\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n// User Menu\r\n.user-menu {\r\n  position: relative;\r\n  \r\n  .user-avatar {\r\n    display: flex;\r\n    align-items: center;\r\n    gap: 8px;\r\n    cursor: pointer;\r\n    padding: 4px 12px;\r\n    border-radius: 30px;\r\n    background: #f5f5f5;\r\n    border: none;\r\n    transition: all 0.3s;\r\n    \r\n    &:hover {\r\n      background: #e8e8e8;\r\n    }\r\n    \r\n    .avatar-initials {\r\n      width: 32px;\r\n      height: 32px;\r\n      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n      color: white;\r\n      border-radius: 50%;\r\n      display: flex;\r\n      align-items: center;\r\n      justify-content: center;\r\n      font-weight: 600;\r\n      font-size: 14px;\r\n    }\r\n    \r\n    .icon-chevron-down {\r\n      font-size: 12px;\r\n      transition: transform 0.3s;\r\n      \r\n      &.rotate {\r\n        transform: rotate(180deg);\r\n      }\r\n    }\r\n  }\r\n  \r\n  .dropdown-menu {\r\n    position: absolute;\r\n    top: 100%;\r\n    right: 0;\r\n    margin-top: 8px;\r\n    background: white;\r\n    border-radius: 12px;\r\n    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);\r\n    min-width: 280px;\r\n    overflow: hidden;\r\n    z-index: 1001;\r\n    \r\n    .user-info {\r\n      padding: 16px;\r\n      background: #f9fafb;\r\n      \r\n      .user-name {\r\n        display: block;\r\n        font-weight: 600;\r\n        font-size: 14px;\r\n        color: #333;\r\n        margin-bottom: 4px;\r\n      }\r\n      \r\n      .user-email {\r\n        display: block;\r\n        font-size: 12px;\r\n        color: #999;\r\n        margin-bottom: 8px;\r\n      }\r\n      \r\n      .user-roles {\r\n        display: flex;\r\n        flex-wrap: wrap;\r\n        gap: 4px;\r\n        \r\n        .role-badge {\r\n          background: #e5e7eb;\r\n          color: #666;\r\n          font-size: 10px;\r\n          padding: 2px 8px;\r\n          border-radius: 12px;\r\n        }\r\n      }\r\n    }\r\n    \r\n    .divider {\r\n      height: 1px;\r\n      background: #eee;\r\n      margin: 8px 0;\r\n    }\r\n    \r\n    .dropdown-item {\r\n      display: flex;\r\n      align-items: center;\r\n      gap: 12px;\r\n      width: 100%;\r\n      padding: 12px 16px;\r\n      border: none;\r\n      background: none;\r\n      text-align: left;\r\n      font-size: 14px;\r\n      color: #666;\r\n      cursor: pointer;\r\n      transition: all 0.3s;\r\n      position: relative;\r\n      \r\n      &:hover {\r\n        background: #f5f5f5;\r\n        color: #667eea;\r\n      }\r\n      \r\n      &.logout {\r\n        color: #ef4444;\r\n        \r\n        &:hover {\r\n          background: #fef2f2;\r\n        }\r\n      }\r\n      \r\n      .badge {\r\n        margin-left: auto;\r\n        background: #ef4444;\r\n        color: white;\r\n        font-size: 11px;\r\n        padding: 2px 8px;\r\n        border-radius: 20px;\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n// Mobile Menu Button\r\n.mobile-menu-btn {\r\n  display: none;\r\n  background: none;\r\n  border: none;\r\n  cursor: pointer;\r\n  font-size: 24px;\r\n  color: #333;\r\n  padding: 8px;\r\n  \r\n  @media (max-width: 768px) {\r\n    display: block;\r\n  }\r\n}\r\n\r\n// Navigation Mobile\r\n.nav-mobile {\r\n  position: fixed;\r\n  top: 64px;\r\n  left: 0;\r\n  right: 0;\r\n  bottom: 0;\r\n  background: white;\r\n  z-index: 999;\r\n  overflow-y: auto;\r\n  padding: 20px;\r\n  \r\n  ul {\r\n    list-style: none;\r\n    padding: 0;\r\n    margin: 0;\r\n    \r\n    li {\r\n      margin-bottom: 8px;\r\n      \r\n      a, .logout-btn {\r\n        display: flex;\r\n        align-items: center;\r\n        gap: 12px;\r\n        padding: 14px 16px;\r\n        border-radius: 12px;\r\n        text-decoration: none;\r\n        color: #666;\r\n        font-size: 16px;\r\n        transition: all 0.3s;\r\n        width: 100%;\r\n        background: none;\r\n        border: none;\r\n        cursor: pointer;\r\n        \r\n        &:hover {\r\n          background: #f5f5f5;\r\n          color: #667eea;\r\n        }\r\n        \r\n        .badge {\r\n          margin-left: auto;\r\n          background: #ef4444;\r\n          color: white;\r\n          font-size: 12px;\r\n          padding: 2px 8px;\r\n          border-radius: 20px;\r\n        }\r\n      }\r\n      \r\n      .logout-btn {\r\n        color: #ef4444;\r\n        \r\n        &:hover {\r\n          background: #fef2f2;\r\n        }\r\n      }\r\n      \r\n      &.divider {\r\n        height: 1px;\r\n        background: #eee;\r\n        margin: 16px 0;\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n// Icons (Font Awesome ou autre)\r\n.icon-dashboard::before { content: '📊'; }\r\n.icon-device::before { content: '📱'; }\r\n.icon-geofence::before { content: '📍'; }\r\n.icon-location::before { content: '🗺️'; }\r\n.icon-notification::before { content: '🔔'; }\r\n.icon-user::before { content: '👤'; }\r\n.icon-profile::before { content: '👤'; }\r\n.icon-settings::before { content: '⚙️'; }\r\n.icon-logout::before { content: '🚪'; }\r\n.icon-chevron-down::before { content: '▼'; }\r\n.icon-menu::before { content: '☰'; }\r\n\r\n// Responsive\r\n@media (max-width: 768px) {\r\n  .header-container {\r\n    padding: 0 16px;\r\n  }\r\n  \r\n  .logo-text {\r\n    font-size: 18px;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 9373:
/*!*****************************************************************************!*\
  !*** ./src/app/shared/components/loading/loading.component.scss?ngResource ***!
  \*****************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
}

.loading-container {
  background: white;
  border-radius: 16px;
  padding: 32px;
  min-width: 280px;
  text-align: center;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

.loading-spinner {
  margin-bottom: 20px;
}

.spinner-ring {
  width: 48px;
  height: 48px;
  border: 3px solid #e5e7eb;
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.loading-message {
  color: #374151;
  font-size: 14px;
  font-weight: 500;
}

.loading-progress {
  margin-top: 16px;
}
.loading-progress .progress-bar {
  height: 6px;
  background: #e5e7eb;
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 8px;
}
.loading-progress .progress-bar .progress-fill {
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s ease;
  border-radius: 3px;
}
.loading-progress .progress-text {
  font-size: 12px;
  color: #6b7280;
}`, "",{"version":3,"sources":["webpack://./src/app/shared/components/loading/loading.component.scss"],"names":[],"mappings":"AAAA;EACE,eAAA;EACA,MAAA;EACA,OAAA;EACA,QAAA;EACA,SAAA;EACA,8BAAA;EACA,0BAAA;EACA,aAAA;EACA,aAAA;EACA,uBAAA;EACA,mBAAA;AACF;;AAEA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;EACA,gBAAA;EACA,kBAAA;EACA,qFAAA;AACF;;AAEA;EACE,mBAAA;AACF;;AAEA;EACE,WAAA;EACA,YAAA;EACA,yBAAA;EACA,yBAAA;EACA,kBAAA;EACA,oCAAA;EACA,cAAA;AACF;;AAEA;EACE;IAAK,yBAAA;EAEL;AACF;AAAA;EACE,cAAA;EACA,eAAA;EACA,gBAAA;AAEF;;AACA;EACE,gBAAA;AAEF;AAAE;EACE,WAAA;EACA,mBAAA;EACA,kBAAA;EACA,gBAAA;EACA,kBAAA;AAEJ;AAAI;EACE,YAAA;EACA,6DAAA;EACA,2BAAA;EACA,kBAAA;AAEN;AAEE;EACE,eAAA;EACA,cAAA;AAAJ","sourcesContent":[".loading-overlay {\r\n  position: fixed;\r\n  top: 0;\r\n  left: 0;\r\n  right: 0;\r\n  bottom: 0;\r\n  background: rgba(0, 0, 0, 0.6);\r\n  backdrop-filter: blur(4px);\r\n  z-index: 9999;\r\n  display: flex;\r\n  justify-content: center;\r\n  align-items: center;\r\n}\r\n\r\n.loading-container {\r\n  background: white;\r\n  border-radius: 16px;\r\n  padding: 32px;\r\n  min-width: 280px;\r\n  text-align: center;\r\n  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);\r\n}\r\n\r\n.loading-spinner {\r\n  margin-bottom: 20px;\r\n}\r\n\r\n.spinner-ring {\r\n  width: 48px;\r\n  height: 48px;\r\n  border: 3px solid #e5e7eb;\r\n  border-top-color: #667eea;\r\n  border-radius: 50%;\r\n  animation: spin 0.8s linear infinite;\r\n  margin: 0 auto;\r\n}\r\n\r\n@keyframes spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n.loading-message {\r\n  color: #374151;\r\n  font-size: 14px;\r\n  font-weight: 500;\r\n}\r\n\r\n.loading-progress {\r\n  margin-top: 16px;\r\n  \r\n  .progress-bar {\r\n    height: 6px;\r\n    background: #e5e7eb;\r\n    border-radius: 3px;\r\n    overflow: hidden;\r\n    margin-bottom: 8px;\r\n    \r\n    .progress-fill {\r\n      height: 100%;\r\n      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n      transition: width 0.3s ease;\r\n      border-radius: 3px;\r\n    }\r\n  }\r\n  \r\n  .progress-text {\r\n    font-size: 12px;\r\n    color: #6b7280;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 7755:
/*!***********************************************************************************!*\
  !*** ./src/app/shared/components/search-bar/search-bar.component.scss?ngResource ***!
  \***********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.search-bar {
  position: relative;
  display: flex;
  align-items: center;
}
.search-bar .search-icon {
  position: absolute;
  left: 12px;
  color: #9ca3af;
  font-size: 16px;
}
.search-bar .search-input {
  width: 100%;
  padding: 10px 36px 10px 36px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s;
}
.search-bar .search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}
.search-bar .clear-btn {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  cursor: pointer;
  color: #9ca3af;
  font-size: 14px;
  padding: 4px;
}
.search-bar .clear-btn:hover {
  color: #6b7280;
}`, "",{"version":3,"sources":["webpack://./src/app/shared/components/search-bar/search-bar.component.scss"],"names":[],"mappings":"AAAA;EACE,kBAAA;EACA,aAAA;EACA,mBAAA;AACF;AACE;EACE,kBAAA;EACA,UAAA;EACA,cAAA;EACA,eAAA;AACJ;AAEE;EACE,WAAA;EACA,4BAAA;EACA,yBAAA;EACA,kBAAA;EACA,eAAA;EACA,oBAAA;AAAJ;AAEI;EACE,aAAA;EACA,qBAAA;EACA,8CAAA;AAAN;AAIE;EACE,kBAAA;EACA,WAAA;EACA,gBAAA;EACA,YAAA;EACA,eAAA;EACA,cAAA;EACA,eAAA;EACA,YAAA;AAFJ;AAII;EACE,cAAA;AAFN","sourcesContent":[".search-bar {\r\n  position: relative;\r\n  display: flex;\r\n  align-items: center;\r\n  \r\n  .search-icon {\r\n    position: absolute;\r\n    left: 12px;\r\n    color: #9ca3af;\r\n    font-size: 16px;\r\n  }\r\n  \r\n  .search-input {\r\n    width: 100%;\r\n    padding: 10px 36px 10px 36px;\r\n    border: 1px solid #e5e7eb;\r\n    border-radius: 8px;\r\n    font-size: 14px;\r\n    transition: all 0.3s;\r\n    \r\n    &:focus {\r\n      outline: none;\r\n      border-color: #667eea;\r\n      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);\r\n    }\r\n  }\r\n  \r\n  .clear-btn {\r\n    position: absolute;\r\n    right: 12px;\r\n    background: none;\r\n    border: none;\r\n    cursor: pointer;\r\n    color: #9ca3af;\r\n    font-size: 14px;\r\n    padding: 4px;\r\n    \r\n    &:hover {\r\n      color: #6b7280;\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 341:
/*!*****************************************************************************!*\
  !*** ./src/app/shared/components/sidebar/sidebar.component.scss?ngResource ***!
  \*****************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `@charset "UTF-8";
.sidebar {
  position: fixed;
  left: 0;
  top: 64px;
  bottom: 0;
  width: 250px;
  background: white;
  border-right: 1px solid #e5e7eb;
  transition: width 0.3s ease;
  z-index: 900;
  overflow-x: hidden;
}
.sidebar.collapsed {
  width: 70px;
}
.sidebar.collapsed .label {
  display: none;
}

.sidebar-header {
  padding: 16px;
  display: flex;
  justify-content: flex-end;
  border-bottom: 1px solid #e5e7eb;
}

.toggle-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
}
.toggle-btn:hover {
  background: #f5f5f5;
}
.toggle-btn .icon-chevron::before {
  content: "◀";
  font-size: 12px;
  transition: transform 0.3s;
}
.rotated .toggle-btn .icon-chevron::before {
  transform: rotate(180deg);
}

.sidebar-nav {
  padding: 16px 8px;
}
.sidebar-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.sidebar-nav ul li {
  margin-bottom: 4px;
}
.sidebar-nav ul li a {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  text-decoration: none;
  color: #666;
  transition: all 0.3s;
}
.sidebar-nav ul li a:hover {
  background: #f5f5f5;
  color: #667eea;
}
.sidebar-nav ul li a.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
.sidebar-nav ul li a .icon {
  font-size: 20px;
}
.sidebar-nav ul li a .label {
  font-size: 14px;
  font-weight: 500;
}

@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  .sidebar.mobile-open {
    transform: translateX(0);
  }
}`, "",{"version":3,"sources":["webpack://./src/app/shared/components/sidebar/sidebar.component.scss"],"names":[],"mappings":"AAAA,gBAAgB;AAAhB;EACE,eAAA;EACA,OAAA;EACA,SAAA;EACA,SAAA;EACA,YAAA;EACA,iBAAA;EACA,+BAAA;EACA,2BAAA;EACA,YAAA;EACA,kBAAA;AAEF;AAAE;EACE,WAAA;AAEJ;AAAI;EACE,aAAA;AAEN;;AAGA;EACE,aAAA;EACA,aAAA;EACA,yBAAA;EACA,gCAAA;AAAF;;AAGA;EACE,gBAAA;EACA,YAAA;EACA,eAAA;EACA,YAAA;EACA,kBAAA;AAAF;AAEE;EACE,mBAAA;AAAJ;AAGE;EACE,YAAA;EACA,eAAA;EACA,0BAAA;AADJ;AAGI;EACE,yBAAA;AADN;;AAMA;EACE,iBAAA;AAHF;AAKE;EACE,gBAAA;EACA,UAAA;EACA,SAAA;AAHJ;AAKI;EACE,kBAAA;AAHN;AAKM;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,kBAAA;EACA,kBAAA;EACA,qBAAA;EACA,WAAA;EACA,oBAAA;AAHR;AAKQ;EACE,mBAAA;EACA,cAAA;AAHV;AAMQ;EACE,6DAAA;EACA,YAAA;AAJV;AAOQ;EACE,eAAA;AALV;AAQQ;EACE,eAAA;EACA,gBAAA;AANV;;AAaA;EACE;IACE,4BAAA;IACA,+BAAA;EAVF;EAYE;IACE,wBAAA;EAVJ;AACF","sourcesContent":[".sidebar {\r\n  position: fixed;\r\n  left: 0;\r\n  top: 64px;\r\n  bottom: 0;\r\n  width: 250px;\r\n  background: white;\r\n  border-right: 1px solid #e5e7eb;\r\n  transition: width 0.3s ease;\r\n  z-index: 900;\r\n  overflow-x: hidden;\r\n  \r\n  &.collapsed {\r\n    width: 70px;\r\n    \r\n    .label {\r\n      display: none;\r\n    }\r\n  }\r\n}\r\n\r\n.sidebar-header {\r\n  padding: 16px;\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  border-bottom: 1px solid #e5e7eb;\r\n}\r\n\r\n.toggle-btn {\r\n  background: none;\r\n  border: none;\r\n  cursor: pointer;\r\n  padding: 8px;\r\n  border-radius: 8px;\r\n  \r\n  &:hover {\r\n    background: #f5f5f5;\r\n  }\r\n  \r\n  .icon-chevron::before {\r\n    content: '◀';\r\n    font-size: 12px;\r\n    transition: transform 0.3s;\r\n    \r\n    .rotated & {\r\n      transform: rotate(180deg);\r\n    }\r\n  }\r\n}\r\n\r\n.sidebar-nav {\r\n  padding: 16px 8px;\r\n  \r\n  ul {\r\n    list-style: none;\r\n    padding: 0;\r\n    margin: 0;\r\n    \r\n    li {\r\n      margin-bottom: 4px;\r\n      \r\n      a {\r\n        display: flex;\r\n        align-items: center;\r\n        gap: 12px;\r\n        padding: 10px 12px;\r\n        border-radius: 8px;\r\n        text-decoration: none;\r\n        color: #666;\r\n        transition: all 0.3s;\r\n        \r\n        &:hover {\r\n          background: #f5f5f5;\r\n          color: #667eea;\r\n        }\r\n        \r\n        &.active {\r\n          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n          color: white;\r\n        }\r\n        \r\n        .icon {\r\n          font-size: 20px;\r\n        }\r\n        \r\n        .label {\r\n          font-size: 14px;\r\n          font-weight: 500;\r\n        }\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\n@media (max-width: 768px) {\r\n  .sidebar {\r\n    transform: translateX(-100%);\r\n    transition: transform 0.3s ease;\r\n    \r\n    &.mobile-open {\r\n      transform: translateX(0);\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 3593:
/*!*************************************************************************!*\
  !*** ./src/app/shared/components/toast/toast.component.scss?ngResource ***!
  \*************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.toast-container {
  position: fixed;
  top: 80px;
  right: 20px;
  z-index: 10001;
  animation: slideIn 0.3s ease;
}

.toast {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  border-radius: 12px;
  background: white;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  min-width: 300px;
}
.toast.success {
  border-left: 4px solid #10b981;
}
.toast.success .toast-icon {
  color: #10b981;
}
.toast.error {
  border-left: 4px solid #ef4444;
}
.toast.error .toast-icon {
  color: #ef4444;
}
.toast.warning {
  border-left: 4px solid #f59e0b;
}
.toast.warning .toast-icon {
  color: #f59e0b;
}
.toast.info {
  border-left: 4px solid #3b82f6;
}
.toast.info .toast-icon {
  color: #3b82f6;
}

.toast-icon {
  font-size: 18px;
  font-weight: bold;
}

.toast-message {
  flex: 1;
  font-size: 14px;
  color: #374151;
}

.toast-close {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #9ca3af;
  padding: 0 4px;
}
.toast-close:hover {
  color: #6b7280;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}`, "",{"version":3,"sources":["webpack://./src/app/shared/components/toast/toast.component.scss"],"names":[],"mappings":"AAAA;EACE,eAAA;EACA,SAAA;EACA,WAAA;EACA,cAAA;EACA,4BAAA;AACF;;AAEA;EACE,aAAA;EACA,mBAAA;EACA,SAAA;EACA,kBAAA;EACA,mBAAA;EACA,iBAAA;EACA,+CAAA;EACA,gBAAA;AACF;AACE;EAAY,8BAAA;AAEd;AAF8C;EAAc,cAAA;AAK5D;AAJE;EAAU,8BAAA;AAOZ;AAP4C;EAAc,cAAA;AAU1D;AATE;EAAY,8BAAA;AAYd;AAZ8C;EAAc,cAAA;AAe5D;AAdE;EAAS,8BAAA;AAiBX;AAjB2C;EAAc,cAAA;AAoBzD;;AAjBA;EACE,eAAA;EACA,iBAAA;AAoBF;;AAjBA;EACE,OAAA;EACA,eAAA;EACA,cAAA;AAoBF;;AAjBA;EACE,gBAAA;EACA,YAAA;EACA,eAAA;EACA,eAAA;EACA,cAAA;EACA,cAAA;AAoBF;AAlBE;EACE,cAAA;AAoBJ;;AAhBA;EACE;IACE,2BAAA;IACA,UAAA;EAmBF;EAjBA;IACE,wBAAA;IACA,UAAA;EAmBF;AACF","sourcesContent":[".toast-container {\r\n  position: fixed;\r\n  top: 80px;\r\n  right: 20px;\r\n  z-index: 10001;\r\n  animation: slideIn 0.3s ease;\r\n}\r\n\r\n.toast {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  padding: 12px 20px;\r\n  border-radius: 12px;\r\n  background: white;\r\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);\r\n  min-width: 300px;\r\n  \r\n  &.success { border-left: 4px solid #10b981; .toast-icon { color: #10b981; } }\r\n  &.error { border-left: 4px solid #ef4444; .toast-icon { color: #ef4444; } }\r\n  &.warning { border-left: 4px solid #f59e0b; .toast-icon { color: #f59e0b; } }\r\n  &.info { border-left: 4px solid #3b82f6; .toast-icon { color: #3b82f6; } }\r\n}\r\n\r\n.toast-icon {\r\n  font-size: 18px;\r\n  font-weight: bold;\r\n}\r\n\r\n.toast-message {\r\n  flex: 1;\r\n  font-size: 14px;\r\n  color: #374151;\r\n}\r\n\r\n.toast-close {\r\n  background: none;\r\n  border: none;\r\n  font-size: 20px;\r\n  cursor: pointer;\r\n  color: #9ca3af;\r\n  padding: 0 4px;\r\n  \r\n  &:hover {\r\n    color: #6b7280;\r\n  }\r\n}\r\n\r\n@keyframes slideIn {\r\n  from {\r\n    transform: translateX(100%);\r\n    opacity: 0;\r\n  }\r\n  to {\r\n    transform: translateX(0);\r\n    opacity: 1;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 4859:
/*!***************************************************************************************!*\
  !*** ./src/app/shared/components/unauthorized/unauthorized.component.scss?ngResource ***!
  \***************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ 3142);
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ 5950);
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.unauthorized-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.unauthorized-card {
  background: white;
  border-radius: 24px;
  padding: 48px;
  text-align: center;
  max-width: 450px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
.unauthorized-card .icon {
  font-size: 80px;
  margin-bottom: 24px;
}
.unauthorized-card h1 {
  color: #1f2937;
  font-size: 28px;
  margin-bottom: 12px;
}
.unauthorized-card p {
  color: #6b7280;
  font-size: 16px;
  margin-bottom: 32px;
}
.unauthorized-card .btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 28px;
  border-radius: 30px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}
.unauthorized-card .btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgba(102, 126, 234, 0.4);
}`, "",{"version":3,"sources":["webpack://./src/app/shared/components/unauthorized/unauthorized.component.scss"],"names":[],"mappings":"AAAA;EACE,aAAA;EACA,uBAAA;EACA,mBAAA;EACA,iBAAA;EACA,6DAAA;AACF;;AAEA;EACE,iBAAA;EACA,mBAAA;EACA,aAAA;EACA,kBAAA;EACA,gBAAA;EACA,+CAAA;AACF;AACE;EACE,eAAA;EACA,mBAAA;AACJ;AAEE;EACE,cAAA;EACA,eAAA;EACA,mBAAA;AAAJ;AAGE;EACE,cAAA;EACA,eAAA;EACA,mBAAA;AADJ;AAIE;EACE,6DAAA;EACA,YAAA;EACA,YAAA;EACA,kBAAA;EACA,mBAAA;EACA,eAAA;EACA,gBAAA;EACA,eAAA;EACA,oBAAA;AAFJ;AAII;EACE,2BAAA;EACA,qDAAA;AAFN","sourcesContent":[".unauthorized-container {\r\n  display: flex;\r\n  justify-content: center;\r\n  align-items: center;\r\n  min-height: 100vh;\r\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n}\r\n\r\n.unauthorized-card {\r\n  background: white;\r\n  border-radius: 24px;\r\n  padding: 48px;\r\n  text-align: center;\r\n  max-width: 450px;\r\n  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);\r\n  \r\n  .icon {\r\n    font-size: 80px;\r\n    margin-bottom: 24px;\r\n  }\r\n  \r\n  h1 {\r\n    color: #1f2937;\r\n    font-size: 28px;\r\n    margin-bottom: 12px;\r\n  }\r\n  \r\n  p {\r\n    color: #6b7280;\r\n    font-size: 16px;\r\n    margin-bottom: 32px;\r\n  }\r\n  \r\n  .btn-primary {\r\n    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\r\n    color: white;\r\n    border: none;\r\n    padding: 12px 28px;\r\n    border-radius: 30px;\r\n    font-size: 14px;\r\n    font-weight: 600;\r\n    cursor: pointer;\r\n    transition: all 0.3s;\r\n    \r\n    &:hover {\r\n      transform: translateY(-2px);\r\n      box-shadow: 0 10px 15px -3px rgba(102, 126, 234, 0.4);\r\n    }\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___.toString();


/***/ }),

/***/ 1584:
/*!***********************************************!*\
  !*** ./src/app/app.component.html?ngResource ***!
  \***********************************************/
/***/ ((module) => {

"use strict";
module.exports = "<!-- src/app/app.component.html -->\r\n<app-header></app-header>\r\n<div class=\"app-main\">\r\n  <app-sidebar></app-sidebar>\r\n  <div class=\"app-content\">\r\n    <router-outlet></router-outlet>\r\n  </div>\r\n</div>\r\n<app-footer></app-footer>";

/***/ }),

/***/ 4164:
/*!*******************************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/battery-status/battery-status.component.html?ngResource ***!
  \*******************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"battery-status\">\r\n  <div class=\"loading-state\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n\r\n  <div class=\"empty-state\" *ngIf=\"!isLoading && devices.length === 0\">\r\n    <p>Aucun appareil</p>\r\n  </div>\r\n\r\n  <div class=\"battery-content\" *ngIf=\"!isLoading && devices.length > 0\">\r\n    <div class=\"battery-summary\">\r\n      <div class=\"average-battery\">\r\n        <div class=\"average-value\">{{ averageBattery | number:'1.0' }}%</div>\r\n        <div class=\"average-label\">Batterie moyenne</div>\r\n      </div>\r\n      <div class=\"battery-stats\">\r\n        <div class=\"stat good\">\r\n          <span class=\"dot\"></span>\r\n          <span class=\"count\">{{ goodCount }}</span>\r\n          <span class=\"label\">Bon</span>\r\n        </div>\r\n        <div class=\"stat low\">\r\n          <span class=\"dot\"></span>\r\n          <span class=\"count\">{{ lowCount }}</span>\r\n          <span class=\"label\">Faible</span>\r\n        </div>\r\n        <div class=\"stat critical\">\r\n          <span class=\"dot\"></span>\r\n          <span class=\"count\">{{ criticalCount }}</span>\r\n          <span class=\"label\">Critique</span>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"battery-list\">\r\n      <div class=\"battery-item\" *ngFor=\"let device of devices\" [class]=\"getBatteryClass(device.batteryLevel)\">\r\n        <span class=\"device-name\">{{ device.name }}</span>\r\n        <div class=\"battery-bar-container\">\r\n          <div class=\"battery-bar\">\r\n            <div class=\"battery-fill\" [style.width.%]=\"device.batteryLevel\"></div>\r\n          </div>\r\n          <span class=\"battery-value\">{{ device.batteryLevel }}%</span>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 5956:
/*!***************************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/location-map/location-map.component.html?ngResource ***!
  \***************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"location-map-container\">\r\n  <div class=\"map-header\">\r\n    <h3>Carte des localisations</h3>\r\n    <button class=\"refresh-btn\" (click)=\"refreshMap()\" [disabled]=\"isLoading\">\r\n      🔄 Rafraîchir\r\n    </button>\r\n  </div>\r\n  \r\n  <div class=\"loading-overlay\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n  \r\n  <div id=\"location-map\" class=\"map\"></div>\r\n  \r\n  <div class=\"map-legend\">\r\n    <span>🟢 Fort</span>\r\n    <span>🟡 Bon</span>\r\n    <span>🟠 Faible</span>\r\n    <span>🔴 Aucun signal</span>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 8774:
/*!*****************************************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/notifications-panel/notifications-panel.component.html?ngResource ***!
  \*****************************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"notifications-panel\">\r\n  <div class=\"panel-header\">\r\n    <h3>Notifications</h3>\r\n    <button class=\"mark-all-btn\" *ngIf=\"notifications.length > 0\" (click)=\"markAllAsRead()\">\r\n      Tout marquer comme lu\r\n    </button>\r\n  </div>\r\n\r\n  <div class=\"loading-state\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n\r\n  <div class=\"empty-state\" *ngIf=\"!isLoading && notifications.length === 0\">\r\n    <span class=\"empty-icon\">🔔</span>\r\n    <p>Aucune notification non lue</p>\r\n  </div>\r\n\r\n  <div class=\"notifications-list\" *ngIf=\"!isLoading && notifications.length > 0\">\r\n    <div class=\"notification-item\" \r\n         *ngFor=\"let notification of notifications\" \r\n         (click)=\"viewNotification(notification.id)\"\r\n         [class]=\"getTypeClass(notification.type)\">\r\n      <div class=\"notification-icon\">{{ getTypeIcon(notification.type) }}</div>\r\n      <div class=\"notification-content\">\r\n        <div class=\"notification-message\">{{ notification.message }}</div>\r\n        <div class=\"notification-time\">{{ notification.createdAt | date:'dd/MM/yyyy HH:mm' }}</div>\r\n      </div>\r\n      <button class=\"mark-read-btn\" (click)=\"markAsRead(notification.id, $event)\" title=\"Marquer comme lu\">\r\n        ✓\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"view-all\" *ngIf=\"!isLoading && notifications.length > 0\">\r\n    <button class=\"view-all-btn\" (click)=\"viewAll()\">Voir toutes les notifications →</button>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 3614:
/*!*******************************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/recent-devices/recent-devices.component.html?ngResource ***!
  \*******************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"recent-devices\">\r\n  <div class=\"loading-state\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n\r\n  <div class=\"empty-state\" *ngIf=\"!isLoading && devices.length === 0\">\r\n    <p>Aucun appareil trouvé</p>\r\n  </div>\r\n\r\n  <div class=\"devices-list\" *ngIf=\"!isLoading && devices.length > 0\">\r\n    <div class=\"device-item\" *ngFor=\"let device of devices\" (click)=\"viewDevice(device.id)\">\r\n      <div class=\"device-icon\">{{ getStatusIcon(device.online) }}</div>\r\n      <div class=\"device-info\">\r\n        <div class=\"device-name\">{{ device.name }}</div>\r\n        <div class=\"device-phone\">{{ device.phoneReference }}</div>\r\n      </div>\r\n      <div class=\"device-battery\">\r\n        <div class=\"battery-bar\">\r\n          <div class=\"battery-fill\" [style.width.%]=\"device.batteryLevel\" [style.background]=\"getBatteryColor(device.batteryLevel)\"></div>\r\n        </div>\r\n        <span class=\"battery-value\">{{ device.batteryLevel }}%</span>\r\n      </div>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"view-all\" *ngIf=\"!isLoading && devices.length > 0\">\r\n    <a routerLink=\"/devices\">Voir tous les appareils →</a>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 5112:
/*!***********************************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/recent-locations/recent-locations.component.html?ngResource ***!
  \***********************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"recent-locations\">\r\n  <div class=\"loading-state\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n\r\n  <div class=\"empty-state\" *ngIf=\"!isLoading && locations.length === 0\">\r\n    <p>Aucune localisation récente</p>\r\n  </div>\r\n\r\n  <div class=\"locations-list\" *ngIf=\"!isLoading && locations.length > 0\">\r\n    <div class=\"location-item\" *ngFor=\"let location of locations\" (click)=\"viewLocation(location.id)\">\r\n      <div class=\"location-icon\">📍</div>\r\n      <div class=\"location-info\">\r\n        <div class=\"location-device\">{{ location.deviceName }}</div>\r\n        <div class=\"location-coords\">\r\n          {{ location.latitude | number:'1.4' }}, {{ location.longitude | number:'1.4' }}\r\n        </div>\r\n      </div>\r\n      <div class=\"location-time\">\r\n        {{ formatDate(location.timestamp) }}\r\n      </div>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"view-all\" *ngIf=\"!isLoading && locations.length > 0\">\r\n    <a routerLink=\"/locations\">Voir toutes les localisations →</a>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 1316:
/*!***********************************************************************************************!*\
  !*** ./src/app/features/dashboard/components/stats-card/stats-card.component.html?ngResource ***!
  \***********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"stats-card\" [class]=\"color\">\r\n  <div class=\"stats-header\">\r\n    <span class=\"stats-icon\">{{ icon }}</span>\r\n    <span class=\"stats-title\">{{ title }}</span>\r\n  </div>\r\n  <div class=\"stats-value\">{{ value }}</div>\r\n  <div class=\"stats-footer\">\r\n    <span class=\"stats-sub\">{{ subValue }}</span>\r\n    <span class=\"stats-trend\" *ngIf=\"trend !== undefined\" [class.positive]=\"trend > 0\" [class.negative]=\"trend < 0\">\r\n      <i *ngIf=\"trend > 0\">▲</i>\r\n      <i *ngIf=\"trend < 0\">▼</i>\r\n      {{ trend > 0 ? '+' : '' }}{{ trend }}%\r\n    </span>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 9878:
/*!************************************************************************!*\
  !*** ./src/app/features/dashboard/dashboard.component.html?ngResource ***!
  \************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"dashboard-container\">\r\n  <div class=\"dashboard-header\">\r\n    <h1>Tableau de bord</h1>\r\n    <button class=\"refresh-btn\" (click)=\"refresh()\" [disabled]=\"isLoading\">\r\n      🔄 Rafraîchir\r\n    </button>\r\n  </div>\r\n\r\n  <div class=\"loading-overlay\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n\r\n  <div class=\"stats-grid\" *ngIf=\"!isLoading && stats\">\r\n    <app-stats-card\r\n      title=\"Appareils\"\r\n      [value]=\"stats.totalDevices\"\r\n      [subValue]=\"stats.activeDevices + ' actifs'\"\r\n      icon=\"📱\"\r\n      color=\"blue\"\r\n    ></app-stats-card>\r\n\r\n    <app-stats-card\r\n      title=\"Batterie moyenne\"\r\n      [value]=\"stats.averageBattery + '%'\"\r\n      [subValue]=\"stats.lowBatteryDevices + ' batterie faible'\"\r\n      icon=\"🔋\"\r\n      color=\"green\"\r\n    ></app-stats-card>\r\n\r\n    <app-stats-card\r\n      title=\"Utilisateurs\"\r\n      [value]=\"stats.totalUsers\"\r\n      [subValue]=\"stats.usersWithNni + ' avec NNI'\"\r\n      icon=\"👥\"\r\n      color=\"purple\"\r\n    ></app-stats-card>\r\n\r\n    <app-stats-card\r\n      title=\"Notifications\"\r\n      [value]=\"stats.unreadNotifications\"\r\n      [subValue]=\"stats.urgentAlerts + ' urgentes'\"\r\n      icon=\"🔔\"\r\n      color=\"red\"\r\n    ></app-stats-card>\r\n\r\n    <app-stats-card\r\n      title=\"Zones géofence\"\r\n      [value]=\"stats.totalZones\"\r\n      [subValue]=\"stats.activeZones + ' actives'\"\r\n      icon=\"📍\"\r\n      color=\"orange\"\r\n    ></app-stats-card>\r\n\r\n    <app-stats-card\r\n      title=\"Localisations\"\r\n      [value]=\"stats.totalLocations\"\r\n      [subValue]=\"stats.recentLocations + ' récentes'\"\r\n      icon=\"🗺️\"\r\n      color=\"blue\"\r\n    ></app-stats-card>\r\n  </div>\r\n\r\n  <div class=\"charts-row\" *ngIf=\"!isLoading && stats\">\r\n    <div class=\"chart-card\">\r\n      <h3>Appareils récents</h3>\r\n      <app-recent-devices></app-recent-devices>\r\n    </div>\r\n    <div class=\"chart-card\">\r\n      <h3>Localisations récentes</h3>\r\n      <app-recent-locations></app-recent-locations>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"bottom-row\" *ngIf=\"!isLoading && stats\">\r\n    <div class=\"notifications-card\">\r\n      <h3>Notifications</h3>\r\n      <app-notifications-panel></app-notifications-panel>\r\n    </div>\r\n    <div class=\"battery-card\">\r\n      <h3>État des batteries</h3>\r\n      <app-battery-status></app-battery-status>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"map-section\" *ngIf=\"!isLoading && stats\">\r\n    <app-location-map></app-location-map>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 153:
/*!***********************************************************************************************!*\
  !*** ./src/app/features/devices/components/device-card/device-card.component.html?ngResource ***!
  \***********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"device-card\" (click)=\"onView()\">\r\n  <div class=\"card-header\">\r\n    <div class=\"device-icon\">{{ device.online ? '📱' : '📴' }}</div>\r\n    <div class=\"status-badge\" [class.online]=\"device.online\" [class.offline]=\"!device.online\">\r\n      {{ getStatusIcon(device.online) }} {{ getStatusText(device.online) }}\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"card-body\">\r\n    <h3 class=\"device-name\">{{ device.name }}</h3>\r\n    <p class=\"device-phone\">{{ device.phoneReference }}</p>\r\n    \r\n    <div class=\"device-stats\">\r\n      <div class=\"stat\">\r\n        <span class=\"stat-icon\">{{ getBatteryIcon(device.batteryLevel) }}</span>\r\n        <span class=\"stat-value\" [style.color]=\"getBatteryColor(device.batteryLevel)\">{{ device.batteryLevel }}%</span>\r\n      </div>\r\n      <div class=\"stat\">\r\n        <span class=\"stat-icon\">{{ getGpsSignalIcon(device.gpsSignal) }}</span>\r\n        <span class=\"stat-value\">{{ device.gpsSignal }}</span>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"battery-bar\">\r\n      <div class=\"battery-fill\" [style.width.%]=\"device.batteryLevel\" [style.background]=\"getBatteryColor(device.batteryLevel)\"></div>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"card-footer\">\r\n    <span class=\"last-connection\">🕐 {{ device.lastConnection | date:'dd/MM/yyyy HH:mm' }}</span>\r\n    <div class=\"card-actions\">\r\n      <button class=\"action-btn edit\" (click)=\"onEdit($event)\" title=\"Modifier\">✏️</button>\r\n      <button class=\"action-btn delete\" (click)=\"onDelete($event)\" title=\"Supprimer\">🗑️</button>\r\n    </div>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 7851:
/*!*****************************************************************************************************!*\
  !*** ./src/app/features/devices/components/device-filters/device-filters.component.html?ngResource ***!
  \*****************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"device-filters\">\r\n  <div class=\"search-box\">\r\n    <i class=\"search-icon\">🔍</i>\r\n    <input\r\n      type=\"text\"\r\n      [value]=\"searchTerm\"\r\n      (input)=\"onSearch($event)\"\r\n      placeholder=\"Rechercher par nom...\"\r\n      class=\"search-input\"\r\n    >\r\n  </div>\r\n\r\n  <div class=\"filter-group\">\r\n    <div class=\"filter-label\">Status:</div>\r\n    <div class=\"filter-buttons\">\r\n      <button \r\n        class=\"filter-btn\" \r\n        [class.active]=\"filterOnline === null\"\r\n        (click)=\"setOnlineFilter(null)\">\r\n        Tous\r\n      </button>\r\n      <button \r\n        class=\"filter-btn\" \r\n        [class.active]=\"filterOnline === true\"\r\n        (click)=\"setOnlineFilter(true)\">\r\n        🟢 En ligne\r\n      </button>\r\n      <button \r\n        class=\"filter-btn\" \r\n        [class.active]=\"filterOnline === false\"\r\n        (click)=\"setOnlineFilter(false)\">\r\n        🔴 Hors ligne\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"filter-group\">\r\n    <div class=\"filter-label\">Batterie:</div>\r\n    <div class=\"filter-buttons\">\r\n      <button \r\n        class=\"filter-btn\" \r\n        [class.active]=\"filterLowBattery === null\"\r\n        (click)=\"setBatteryFilter(null)\">\r\n        Tous\r\n      </button>\r\n      <button \r\n        class=\"filter-btn\" \r\n        [class.active]=\"filterLowBattery === true\"\r\n        (click)=\"setBatteryFilter(true)\">\r\n        ⚠️ Batterie faible\r\n      </button>\r\n      <button \r\n        class=\"filter-btn\" \r\n        [class.active]=\"filterLowBattery === false\"\r\n        (click)=\"setBatteryFilter(false)\">\r\n        ✅ Batterie OK\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <button class=\"reset-btn\" (click)=\"onReset()\">\r\n    Réinitialiser\r\n  </button>\r\n</div>";

/***/ }),

/***/ 5791:
/*!**********************************************************************************************!*\
  !*** ./src/app/features/devices/pages/device-detail/device-detail.component.html?ngResource ***!
  \**********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"device-detail-container\" *ngIf=\"!isLoading && device\">\r\n  <div class=\"detail-header\">\r\n    <button class=\"back-btn\" (click)=\"goBack()\">\r\n      ← Retour\r\n    </button>\r\n    <div class=\"action-buttons\">\r\n      <button class=\"edit-btn\" (click)=\"edit()\">✏️ Modifier</button>\r\n      <button class=\"delete-btn\" (click)=\"deleteDevice()\">🗑️ Supprimer</button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"detail-card\">\r\n    <div class=\"device-header\">\r\n      <div class=\"device-icon\">{{ device.online ? '📱' : '📴' }}</div>\r\n      <div class=\"device-info\">\r\n        <h1>{{ device.name }}</h1>\r\n        <p class=\"phone-ref\">{{ device.phoneReference }}</p>\r\n      </div>\r\n      <div class=\"status-badge\" [class.online]=\"device.online\" [class.offline]=\"!device.online\">\r\n        {{ getStatusIcon(device.online) }} {{ getStatusText(device.online) }}\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"device-stats\">\r\n      <div class=\"stat-card\">\r\n        <div class=\"stat-icon\">🔋</div>\r\n        <div class=\"stat-info\">\r\n          <div class=\"stat-value\">{{ device.batteryLevel }}%</div>\r\n          <div class=\"stat-label\">Batterie</div>\r\n          <div class=\"battery-bar\">\r\n            <div class=\"battery-fill\" [style.width.%]=\"device.batteryLevel\" [style.background]=\"getBatteryColor(device.batteryLevel)\"></div>\r\n          </div>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"stat-card\">\r\n        <div class=\"stat-icon\">📡</div>\r\n        <div class=\"stat-info\">\r\n          <div class=\"stat-value\">{{ getGpsSignalIcon(device.gpsSignal) }} {{ device.gpsSignal }}</div>\r\n          <div class=\"stat-label\">Signal GPS</div>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"stat-card\">\r\n        <div class=\"stat-icon\">🕐</div>\r\n        <div class=\"stat-info\">\r\n          <div class=\"stat-value\">{{ device.lastConnection | date:'dd/MM/yyyy HH:mm' }}</div>\r\n          <div class=\"stat-label\">Dernière connexion</div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"device-details\">\r\n      <h3>Informations techniques</h3>\r\n      <div class=\"details-grid\">\r\n        <div class=\"detail-item\">\r\n          <span class=\"detail-label\">Modèle:</span>\r\n          <span class=\"detail-value\">{{ device.deviceModel || 'Non spécifié' }}</span>\r\n        </div>\r\n        <div class=\"detail-item\">\r\n          <span class=\"detail-label\">Version OS:</span>\r\n          <span class=\"detail-value\">{{ device.osVersion || 'Non spécifié' }}</span>\r\n        </div>\r\n        <div class=\"detail-item\">\r\n          <span class=\"detail-label\">Version App:</span>\r\n          <span class=\"detail-value\">{{ device.appVersion || 'Non spécifié' }}</span>\r\n        </div>\r\n        <div class=\"detail-item\">\r\n          <span class=\"detail-label\">ID Utilisateur:</span>\r\n          <span class=\"detail-value\">{{ device.userId }}</span>\r\n        </div>\r\n        <div class=\"detail-item\">\r\n          <span class=\"detail-label\">Créé le:</span>\r\n          <span class=\"detail-value\">{{ device.createdAt | date:'dd/MM/yyyy HH:mm' }}</span>\r\n        </div>\r\n        <div class=\"detail-item\">\r\n          <span class=\"detail-label\">Mis à jour le:</span>\r\n          <span class=\"detail-value\">{{ device.updatedAt | date:'dd/MM/yyyy HH:mm' }}</span>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"recent-locations\" *ngIf=\"locations.length > 0\">\r\n      <h3>Dernières localisations</h3>\r\n      <div class=\"locations-list\">\r\n        <div class=\"location-item\" *ngFor=\"let location of locations\">\r\n          <div class=\"location-icon\">📍</div>\r\n          <div class=\"location-info\">\r\n            <div class=\"location-coords\">\r\n              {{ location.latitude | number:'1.6' }}, {{ location.longitude | number:'1.6' }}\r\n            </div>\r\n            <div class=\"location-time\">{{ location.timestamp | date:'dd/MM/yyyy HH:mm:ss' }}</div>\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<div class=\"loading-state\" *ngIf=\"isLoading\">\r\n  <div class=\"spinner\"></div>\r\n  <p>Chargement...</p>\r\n</div>";

/***/ }),

/***/ 3063:
/*!******************************************************************************************!*\
  !*** ./src/app/features/devices/pages/device-form/device-form.component.html?ngResource ***!
  \******************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"device-form-container\">\r\n  <div class=\"form-header\">\r\n    <h1>{{ isEditMode ? 'Modifier l\\'appareil' : 'Nouvel appareil' }}</h1>\r\n  </div>\r\n\r\n  <div class=\"loading-state\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n    <p>Chargement...</p>\r\n  </div>\r\n\r\n  <form [formGroup]=\"deviceForm\" (ngSubmit)=\"onSubmit()\" *ngIf=\"!isLoading\">\r\n    <div class=\"form-card\">\r\n      <div class=\"form-group\">\r\n        <label for=\"name\">Nom de l'appareil *</label>\r\n        <input\r\n          type=\"text\"\r\n          id=\"name\"\r\n          formControlName=\"name\"\r\n          placeholder=\"Ex: iPhone de Jean\"\r\n          [class.is-invalid]=\"deviceForm.get('name')?.touched && deviceForm.get('name')?.invalid\"\r\n        >\r\n        <small class=\"error\" *ngIf=\"getControlError('name')\">{{ getControlError('name') }}</small>\r\n      </div>\r\n\r\n      <div class=\"form-group\">\r\n        <label for=\"phoneReference\">Référence téléphone *</label>\r\n        <input\r\n          type=\"text\"\r\n          id=\"phoneReference\"\r\n          formControlName=\"phoneReference\"\r\n          placeholder=\"Ex: PHONE_001\"\r\n          [class.is-invalid]=\"deviceForm.get('phoneReference')?.touched && deviceForm.get('phoneReference')?.invalid\"\r\n        >\r\n        <small class=\"hint\">Utilisez des lettres majuscules, chiffres, tirets ou underscores</small>\r\n        <small class=\"error\" *ngIf=\"getControlError('phoneReference')\">{{ getControlError('phoneReference') }}</small>\r\n      </div>\r\n\r\n      <div class=\"form-row\">\r\n        <div class=\"form-group\">\r\n          <label for=\"deviceModel\">Modèle</label>\r\n          <input\r\n            type=\"text\"\r\n            id=\"deviceModel\"\r\n            formControlName=\"deviceModel\"\r\n            placeholder=\"Ex: iPhone 14 Pro\"\r\n            [class.is-invalid]=\"deviceForm.get('deviceModel')?.touched && deviceForm.get('deviceModel')?.invalid\"\r\n          >\r\n          <small class=\"error\" *ngIf=\"getControlError('deviceModel')\">{{ getControlError('deviceModel') }}</small>\r\n        </div>\r\n\r\n        <div class=\"form-group\">\r\n          <label for=\"osVersion\">Version OS</label>\r\n          <input\r\n            type=\"text\"\r\n            id=\"osVersion\"\r\n            formControlName=\"osVersion\"\r\n            placeholder=\"Ex: iOS 17.2\"\r\n            [class.is-invalid]=\"deviceForm.get('osVersion')?.touched && deviceForm.get('osVersion')?.invalid\"\r\n          >\r\n          <small class=\"error\" *ngIf=\"getControlError('osVersion')\">{{ getControlError('osVersion') }}</small>\r\n        </div>\r\n\r\n        <div class=\"form-group\">\r\n          <label for=\"appVersion\">Version App</label>\r\n          <input\r\n            type=\"text\"\r\n            id=\"appVersion\"\r\n            formControlName=\"appVersion\"\r\n            placeholder=\"Ex: 1.0.0\"\r\n            [class.is-invalid]=\"deviceForm.get('appVersion')?.touched && deviceForm.get('appVersion')?.invalid\"\r\n          >\r\n          <small class=\"error\" *ngIf=\"getControlError('appVersion')\">{{ getControlError('appVersion') }}</small>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"form-actions\">\r\n        <button type=\"button\" class=\"btn-cancel\" (click)=\"cancel()\">Annuler</button>\r\n        <button type=\"submit\" class=\"btn-submit\" [disabled]=\"deviceForm.invalid\">\r\n          {{ isEditMode ? 'Mettre à jour' : 'Créer' }}\r\n        </button>\r\n      </div>\r\n    </div>\r\n  </form>\r\n</div>";

/***/ }),

/***/ 8531:
/*!******************************************************************************************!*\
  !*** ./src/app/features/devices/pages/device-list/device-list.component.html?ngResource ***!
  \******************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"device-list-container\">\r\n  <div class=\"header\">\r\n    <h1>Appareils</h1>\r\n    <button class=\"btn-primary\" (click)=\"createDevice()\">\r\n      + Nouvel appareil\r\n    </button>\r\n  </div>\r\n\r\n  <app-device-filters\r\n    [searchTerm]=\"searchTerm\"\r\n    [filterOnline]=\"filterOnline\"\r\n    [filterLowBattery]=\"filterLowBattery\"\r\n    (searchChange)=\"onSearch($event)\"\r\n    (filterChange)=\"onFilterChange()\"\r\n    (reset)=\"resetFilters()\"\r\n  ></app-device-filters>\r\n\r\n  <div class=\"loading-spinner\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n\r\n  <div class=\"devices-grid\" *ngIf=\"!isLoading\">\r\n    <app-device-card\r\n      *ngFor=\"let device of filteredDevices | paginate: { itemsPerPage: pageSize, currentPage: currentPage, totalItems: totalItems }\"\r\n      [device]=\"device\"\r\n      (view)=\"viewDevice($event)\"\r\n      (edit)=\"editDevice($event)\"\r\n      (delete)=\"deleteDevice($event)\"\r\n    ></app-device-card>\r\n  </div>\r\n\r\n  <div class=\"empty-state\" *ngIf=\"!isLoading && filteredDevices.length === 0\">\r\n    <div class=\"empty-icon\">📱</div>\r\n    <p>Aucun appareil trouvé</p>\r\n    <button class=\"btn-secondary\" (click)=\"createDevice()\">Créer un appareil</button>\r\n  </div>\r\n\r\n  <div class=\"pagination-container\" *ngIf=\"totalItems > pageSize\">\r\n    <pagination-controls\r\n      (pageChange)=\"onPageChange($event)\"\r\n      previousLabel=\"Précédent\"\r\n      nextLabel=\"Suivant\"\r\n    ></pagination-controls>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 7966:
/*!********************************************************************************************!*\
  !*** ./src/app/features/geofence/components/zone-card/zone-card.component.html?ngResource ***!
  \********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"zone-card\" (click)=\"onView()\">\r\n  <div class=\"card-header\">\r\n    <div class=\"zone-icon\">📍</div>\r\n    <div class=\"zone-name\">{{ zone.name }}</div>\r\n    <div class=\"card-actions\">\r\n      <button class=\"action-btn edit\" (click)=\"onEdit($event)\" title=\"Modifier\">✏️</button>\r\n      <button class=\"action-btn delete\" (click)=\"onDelete($event)\" title=\"Supprimer\">🗑️</button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"card-body\">\r\n    <div class=\"zone-info\">\r\n      <div class=\"info-row\">\r\n        <span class=\"info-label\">📍 Coordonnées:</span>\r\n        <span class=\"info-value\">{{ zone.latitude | number:'1.4' }}, {{ zone.longitude | number:'1.4' }}</span>\r\n      </div>\r\n      <div class=\"info-row\">\r\n        <span class=\"info-label\">📏 Rayon:</span>\r\n        <span class=\"info-value\">{{ formatRadius(zone.radiusMeters) }}</span>\r\n      </div>\r\n      <div class=\"info-row\" *ngIf=\"zone.parentId\">\r\n        <span class=\"info-label\">👪 Zone parente:</span>\r\n        <span class=\"info-value\">{{ zone.parentId | slice:0:8 }}...</span>\r\n      </div>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"card-footer\">\r\n    <span class=\"created-date\">🕐 Créée le {{ zone.createdAt | date:'dd/MM/yyyy' }}</span>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 7570:
/*!*******************************************************************************************!*\
  !*** ./src/app/features/geofence/pages/zone-detail/zone-detail.component.html?ngResource ***!
  \*******************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"zone-detail-container\" *ngIf=\"!isLoading && zone\">\r\n  <div class=\"detail-header\">\r\n    <button class=\"back-btn\" (click)=\"goBack()\">\r\n      ← Retour\r\n    </button>\r\n    <div class=\"action-buttons\">\r\n      <button class=\"edit-btn\" (click)=\"edit()\">✏️ Modifier</button>\r\n      <button class=\"delete-btn\" (click)=\"deleteZone()\">🗑️ Supprimer</button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"detail-card\">\r\n    <div class=\"zone-header\">\r\n      <div class=\"zone-icon\">📍</div>\r\n      <div class=\"zone-info\">\r\n        <h1>{{ zone.name }}</h1>\r\n        <p class=\"zone-id\">ID: {{ zone.id }}</p>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"zone-stats\">\r\n      <div class=\"stat-card\">\r\n        <div class=\"stat-icon\">📍</div>\r\n        <div class=\"stat-info\">\r\n          <div class=\"stat-value\">{{ zone.latitude }}, {{ zone.longitude }}</div>\r\n          <div class=\"stat-label\">Coordonnées</div>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"stat-card\">\r\n        <div class=\"stat-icon\">📏</div>\r\n        <div class=\"stat-info\">\r\n          <div class=\"stat-value\">{{ formatRadius(zone.radiusMeters) }}</div>\r\n          <div class=\"stat-label\">Rayon</div>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"stat-card\">\r\n        <div class=\"stat-icon\">👤</div>\r\n        <div class=\"stat-info\">\r\n          <div class=\"stat-value\">{{ zone.userId | slice:0:8 }}...</div>\r\n          <div class=\"stat-label\">ID Utilisateur</div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"map-section\">\r\n      <h3>Visualisation de la zone</h3>\r\n      <div id=\"zone-map\" class=\"map-container\"></div>\r\n    </div>\r\n\r\n    <div class=\"zone-details\">\r\n      <h3>Informations</h3>\r\n      <div class=\"details-grid\">\r\n        <div class=\"detail-item\">\r\n          <span class=\"detail-label\">Créé le:</span>\r\n          <span class=\"detail-value\">{{ zone.createdAt | date:'dd/MM/yyyy HH:mm' }}</span>\r\n        </div>\r\n        <div class=\"detail-item\">\r\n          <span class=\"detail-label\">Mis à jour le:</span>\r\n          <span class=\"detail-value\">{{ zone.updatedAt | date:'dd/MM/yyyy HH:mm' }}</span>\r\n        </div>\r\n        <div class=\"detail-item\" *ngIf=\"zone.parentId\">\r\n          <span class=\"detail-label\">Zone parente:</span>\r\n          <span class=\"detail-value\">{{ zone.parentId | slice:0:8 }}...</span>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<div class=\"loading-state\" *ngIf=\"isLoading\">\r\n  <div class=\"spinner\"></div>\r\n  <p>Chargement...</p>\r\n</div>";

/***/ }),

/***/ 7066:
/*!***************************************************************************************!*\
  !*** ./src/app/features/geofence/pages/zone-form/zone-form.component.html?ngResource ***!
  \***************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"zone-form-container\">\r\n  <div class=\"form-header\">\r\n    <h1>{{ isEditMode ? 'Modifier la zone' : 'Nouvelle zone géofence' }}</h1>\r\n  </div>\r\n\r\n  <div class=\"loading-state\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n    <p>Chargement...</p>\r\n  </div>\r\n\r\n  <form [formGroup]=\"zoneForm\" (ngSubmit)=\"onSubmit()\" *ngIf=\"!isLoading\">\r\n    <div class=\"form-card\">\r\n      <div class=\"form-group\">\r\n        <label for=\"name\">Nom de la zone *</label>\r\n        <input\r\n          type=\"text\"\r\n          id=\"name\"\r\n          formControlName=\"name\"\r\n          placeholder=\"Ex: Maison, Bureau, École...\"\r\n          [class.is-invalid]=\"zoneForm.get('name')?.touched && zoneForm.get('name')?.invalid\"\r\n        >\r\n        <small class=\"error\" *ngIf=\"getControlError('name')\">{{ getControlError('name') }}</small>\r\n      </div>\r\n\r\n      <div class=\"form-row\">\r\n        <div class=\"form-group\">\r\n          <label for=\"latitude\">Latitude *</label>\r\n          <input\r\n            type=\"number\"\r\n            step=\"any\"\r\n            id=\"latitude\"\r\n            formControlName=\"latitude\"\r\n            placeholder=\"Ex: 33.5731\"\r\n            [class.is-invalid]=\"zoneForm.get('latitude')?.touched && zoneForm.get('latitude')?.invalid\"\r\n          >\r\n          <small class=\"hint\">Valeur entre -90 et 90</small>\r\n          <small class=\"error\" *ngIf=\"getControlError('latitude')\">{{ getControlError('latitude') }}</small>\r\n        </div>\r\n\r\n        <div class=\"form-group\">\r\n          <label for=\"longitude\">Longitude *</label>\r\n          <input\r\n            type=\"number\"\r\n            step=\"any\"\r\n            id=\"longitude\"\r\n            formControlName=\"longitude\"\r\n            placeholder=\"Ex: -7.5898\"\r\n            [class.is-invalid]=\"zoneForm.get('longitude')?.touched && zoneForm.get('longitude')?.invalid\"\r\n          >\r\n          <small class=\"hint\">Valeur entre -180 et 180</small>\r\n          <small class=\"error\" *ngIf=\"getControlError('longitude')\">{{ getControlError('longitude') }}</small>\r\n        </div>\r\n\r\n        <div class=\"form-group\">\r\n          <label for=\"radiusMeters\">Rayon (mètres) *</label>\r\n          <input\r\n            type=\"number\"\r\n            id=\"radiusMeters\"\r\n            formControlName=\"radiusMeters\"\r\n            placeholder=\"Ex: 100\"\r\n            [class.is-invalid]=\"zoneForm.get('radiusMeters')?.touched && zoneForm.get('radiusMeters')?.invalid\"\r\n          >\r\n          <small class=\"hint\">Entre 1 et 50 000 mètres</small>\r\n          <small class=\"error\" *ngIf=\"getControlError('radiusMeters')\">{{ getControlError('radiusMeters') }}</small>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"form-actions\">\r\n        <button type=\"button\" class=\"btn-cancel\" (click)=\"cancel()\">Annuler</button>\r\n        <button type=\"submit\" class=\"btn-submit\" [disabled]=\"zoneForm.invalid\">\r\n          {{ isEditMode ? 'Mettre à jour' : 'Créer' }}\r\n        </button>\r\n      </div>\r\n    </div>\r\n  </form>\r\n</div>";

/***/ }),

/***/ 2074:
/*!***************************************************************************************!*\
  !*** ./src/app/features/geofence/pages/zone-list/zone-list.component.html?ngResource ***!
  \***************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"zone-list-container\">\r\n  <div class=\"header\">\r\n    <h1>Zones géofence</h1>\r\n    <div class=\"header-actions\">\r\n      <button class=\"btn-map\" (click)=\"viewMap()\">\r\n        🗺️ Voir la carte\r\n      </button>\r\n      <button class=\"btn-primary\" (click)=\"createZone()\">\r\n        + Nouvelle zone\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"search-bar\">\r\n    <input\r\n      type=\"text\"\r\n      [(ngModel)]=\"searchTerm\"\r\n      (ngModelChange)=\"onSearch($event)\"\r\n      placeholder=\"Rechercher une zone...\"\r\n      class=\"search-input\"\r\n    >\r\n    <span class=\"search-icon\">🔍</span>\r\n  </div>\r\n\r\n  <div class=\"sort-bar\">\r\n    <span class=\"sort-label\">Trier par :</span>\r\n    <button class=\"sort-btn\" (click)=\"onSort('name')\">\r\n      Nom {{ getSortIcon('name') }}\r\n    </button>\r\n    <button class=\"sort-btn\" (click)=\"onSort('radius')\">\r\n      Rayon {{ getSortIcon('radius') }}\r\n    </button>\r\n    <button class=\"sort-btn\" (click)=\"onSort('createdAt')\">\r\n      Date {{ getSortIcon('createdAt') }}\r\n    </button>\r\n  </div>\r\n\r\n  <div class=\"loading-spinner\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n\r\n  <div class=\"zones-grid\" *ngIf=\"!isLoading\">\r\n    <app-zone-card\r\n      *ngFor=\"let zone of filteredZones | paginate: { itemsPerPage: pageSize, currentPage: currentPage, totalItems: totalItems }\"\r\n      [zone]=\"zone\"\r\n      (view)=\"viewZone($event)\"\r\n      (edit)=\"editZone($event)\"\r\n      (delete)=\"deleteZone($event)\"\r\n    ></app-zone-card>\r\n  </div>\r\n\r\n  <div class=\"empty-state\" *ngIf=\"!isLoading && filteredZones.length === 0\">\r\n    <div class=\"empty-icon\">📍</div>\r\n    <p>Aucune zone géofence trouvée</p>\r\n    <button class=\"btn-secondary\" (click)=\"createZone()\">Créer une zone</button>\r\n  </div>\r\n\r\n  <div class=\"pagination-container\" *ngIf=\"totalItems > pageSize\">\r\n    <pagination-controls\r\n      (pageChange)=\"onPageChange($event)\"\r\n      previousLabel=\"Précédent\"\r\n      nextLabel=\"Suivant\"\r\n    ></pagination-controls>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 2906:
/*!*************************************************************************************!*\
  !*** ./src/app/features/geofence/pages/zone-map/zone-map.component.html?ngResource ***!
  \*************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"zone-map-container\">\r\n  <div class=\"map-header\">\r\n    <button class=\"back-btn\" (click)=\"goBack()\">\r\n      ← Retour\r\n    </button>\r\n    <h1>Carte des zones géofence</h1>\r\n    <button class=\"refresh-btn\" (click)=\"refreshMap()\" [disabled]=\"isLoading\">\r\n      🔄 Rafraîchir\r\n    </button>\r\n  </div>\r\n\r\n  <div class=\"loading-overlay\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n\r\n  <div id=\"zones-map\" class=\"map-container\"></div>\r\n\r\n  <div class=\"map-legend\">\r\n    <div class=\"legend-item\">\r\n      <div class=\"legend-color\" style=\"background: #667eea;\"></div>\r\n      <span>Zone géofence</span>\r\n    </div>\r\n    <div class=\"legend-item\">\r\n      <div class=\"legend-marker\">📍</div>\r\n      <span>Centre de la zone</span>\r\n    </div>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 8106:
/*!***********************************************************************************************************!*\
  !*** ./src/app/features/locations/components/location-filters/location-filters.component.html?ngResource ***!
  \***********************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"location-filters\">\r\n  <div class=\"filter-row\">\r\n    <div class=\"filter-group\">\r\n      <input\r\n        type=\"text\"\r\n        [value]=\"searchTerm\"\r\n        (input)=\"onSearch($event)\"\r\n        placeholder=\"Rechercher...\"\r\n        class=\"filter-input\"\r\n      >\r\n    </div>\r\n    \r\n    <div class=\"filter-group\">\r\n      <select [value]=\"selectedDeviceId || ''\" (change)=\"onDeviceChange($event)\" class=\"filter-select\">\r\n        <option value=\"\">Tous les appareils</option>\r\n        <option *ngFor=\"let device of devices\" [value]=\"device.id\">\r\n          {{ device.name }}\r\n        </option>\r\n      </select>\r\n    </div>\r\n    \r\n    <div class=\"filter-group\">\r\n      <input\r\n        type=\"date\"\r\n        [value]=\"startDate\"\r\n        (input)=\"onStartDateChange($event)\"\r\n        class=\"filter-input\"\r\n        placeholder=\"Date début\"\r\n      >\r\n    </div>\r\n    \r\n    <div class=\"filter-group\">\r\n      <input\r\n        type=\"date\"\r\n        [value]=\"endDate\"\r\n        (input)=\"onEndDateChange($event)\"\r\n        class=\"filter-input\"\r\n        placeholder=\"Date fin\"\r\n      >\r\n    </div>\r\n    \r\n    <button class=\"reset-btn\" (click)=\"onReset()\">Réinitialiser</button>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 1726:
/*!*************************************************************************************************************!*\
  !*** ./src/app/features/locations/components/location-timeline/location-timeline.component.html?ngResource ***!
  \*************************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"location-timeline\">\r\n  <div class=\"timeline-container\" *ngFor=\"let date of dateGroups\">\r\n    <div class=\"timeline-date\">\r\n      <div class=\"date-badge\">{{ date }}</div>\r\n    </div>\r\n    <div class=\"timeline-items\">\r\n      <div class=\"timeline-item\" *ngFor=\"let location of groupedLocations.get(date)\">\r\n        <div class=\"timeline-marker\"></div>\r\n        <div class=\"timeline-content\">\r\n          <div class=\"timeline-time\">{{ formatTime(location.timestamp) }}</div>\r\n          <div class=\"timeline-coords\">{{ formatCoords(location.latitude, location.longitude) }}</div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 286:
/*!****************************************************************************************************!*\
  !*** ./src/app/features/locations/pages/location-detail/location-detail.component.html?ngResource ***!
  \****************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"location-detail-container\" *ngIf=\"!isLoading && location\">\r\n  <div class=\"detail-header\">\r\n    <button class=\"back-btn\" (click)=\"goBack()\">\r\n      ← Retour\r\n    </button>\r\n    <h1>Détail de la localisation</h1>\r\n  </div>\r\n\r\n  <div class=\"detail-card\">\r\n    <div class=\"info-section\">\r\n      <h3>Informations générales</h3>\r\n      <div class=\"info-grid\">\r\n        <div class=\"info-item\">\r\n          <span class=\"info-label\">ID:</span>\r\n          <span class=\"info-value\">{{ location.id }}</span>\r\n        </div>\r\n        <div class=\"info-item\">\r\n          <span class=\"info-label\">Appareil:</span>\r\n          <span class=\"info-value\">{{ device?.name || location.deviceId }}</span>\r\n        </div>\r\n        <div class=\"info-item\">\r\n          <span class=\"info-label\">Date et heure:</span>\r\n          <span class=\"info-value\">{{ formatDate(location.timestamp) }}</span>\r\n        </div>\r\n        <div class=\"info-item\">\r\n          <span class=\"info-label\">Latitude:</span>\r\n          <span class=\"info-value\">{{ location.latitude | number:'1.6' }}</span>\r\n        </div>\r\n        <div class=\"info-item\">\r\n          <span class=\"info-label\">Longitude:</span>\r\n          <span class=\"info-value\">{{ location.longitude | number:'1.6' }}</span>\r\n        </div>\r\n        <div class=\"info-item\">\r\n          <span class=\"info-label\">Zone géofence:</span>\r\n          <span class=\"info-value\" *ngIf=\"location.geofenceZoneId\">ID: {{ location.geofenceZoneId | slice:0:8 }}...</span>\r\n          <span class=\"info-value\" *ngIf=\"!location.geofenceZoneId\">Hors zone</span>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"map-section\">\r\n      <h3>Visualisation sur la carte</h3>\r\n      <div id=\"location-detail-map\" class=\"map-container\"></div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<div class=\"loading-state\" *ngIf=\"isLoading\">\r\n  <div class=\"spinner\"></div>\r\n  <p>Chargement...</p>\r\n</div>";

/***/ }),

/***/ 5854:
/*!************************************************************************************************!*\
  !*** ./src/app/features/locations/pages/location-list/location-list.component.html?ngResource ***!
  \************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"location-list-container\">\r\n  <div class=\"header\">\r\n    <h1>Localisations</h1>\r\n    <button class=\"btn-map\" (click)=\"viewMap()\">\r\n      🗺️ Voir la carte\r\n    </button>\r\n  </div>\r\n\r\n  <div class=\"filters-bar\">\r\n    <div class=\"search-box\">\r\n      <input\r\n        type=\"text\"\r\n        [(ngModel)]=\"searchTerm\"\r\n        (ngModelChange)=\"onSearch($event)\"\r\n        placeholder=\"Rechercher par appareil...\"\r\n        class=\"search-input\"\r\n      >\r\n      <span class=\"search-icon\">🔍</span>\r\n    </div>\r\n\r\n    <div class=\"filter-group\">\r\n      <select [(ngModel)]=\"selectedDeviceId\" (ngModelChange)=\"onDeviceChange($event)\" class=\"filter-select\">\r\n        <option [value]=\"null\">Tous les appareils</option>\r\n        <option *ngFor=\"let device of devices | keyvalue\" [value]=\"device.key\">\r\n          {{ device.value.name }}\r\n        </option>\r\n      </select>\r\n    </div>\r\n\r\n    <div class=\"filter-group\">\r\n      <input\r\n        type=\"date\"\r\n        [(ngModel)]=\"startDate\"\r\n        (ngModelChange)=\"onDateChange()\"\r\n        class=\"date-input\"\r\n        placeholder=\"Date début\"\r\n      >\r\n    </div>\r\n\r\n    <div class=\"filter-group\">\r\n      <input\r\n        type=\"date\"\r\n        [(ngModel)]=\"endDate\"\r\n        (ngModelChange)=\"onDateChange()\"\r\n        class=\"date-input\"\r\n        placeholder=\"Date fin\"\r\n      >\r\n    </div>\r\n\r\n    <button class=\"reset-btn\" (click)=\"resetFilters()\">Réinitialiser</button>\r\n  </div>\r\n\r\n  <div class=\"loading-spinner\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n\r\n  <div class=\"locations-table-container\" *ngIf=\"!isLoading && filteredLocations.length > 0\">\r\n    <table class=\"locations-table\">\r\n      <thead>\r\n        <tr>\r\n          <th>Appareil</th>\r\n          <th>Coordonnées</th>\r\n          <th>Date et heure</th>\r\n          <th>Zone</th>\r\n          <th>Actions</th>\r\n        </tr>\r\n      </thead>\r\n      <tbody>\r\n        <tr *ngFor=\"let location of filteredLocations | paginate: { itemsPerPage: pageSize, currentPage: currentPage, totalItems: totalItems }\">\r\n          <td class=\"device-name\">\r\n            <span class=\"device-icon\">📱</span>\r\n            {{ getDeviceName(location.deviceId) }}\r\n          </td>\r\n          <td class=\"coordinates\">\r\n            {{ location.latitude | number:'1.6' }}, {{ location.longitude | number:'1.6' }}\r\n          </td>\r\n          <td class=\"timestamp\">\r\n            {{ formatDate(location.timestamp) }}\r\n          </td>\r\n          <td class=\"zone\">\r\n            <span *ngIf=\"location.geofenceZoneId\" class=\"zone-badge\">📍 Dans une zone</span>\r\n            <span *ngIf=\"!location.geofenceZoneId\" class=\"no-zone-badge\">🌍 Hors zone</span>\r\n          </td>\r\n          <td class=\"actions\">\r\n            <button class=\"view-btn\" (click)=\"viewLocation(location.id)\" title=\"Voir détails\">👁️</button>\r\n          </td>\r\n        </tr>\r\n      </tbody>\r\n    </table>\r\n  </div>\r\n\r\n  <div class=\"empty-state\" *ngIf=\"!isLoading && filteredLocations.length === 0\">\r\n    <div class=\"empty-icon\">📍</div>\r\n    <p>Aucune localisation trouvée</p>\r\n    <button class=\"btn-secondary\" (click)=\"resetFilters()\">Réinitialiser les filtres</button>\r\n  </div>\r\n\r\n  <div class=\"pagination-container\" *ngIf=\"totalItems > pageSize\">\r\n    <pagination-controls\r\n      (pageChange)=\"onPageChange($event)\"\r\n      previousLabel=\"Précédent\"\r\n      nextLabel=\"Suivant\"\r\n    ></pagination-controls>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 1412:
/*!**********************************************************************************************!*\
  !*** ./src/app/features/locations/pages/location-map/location-map.component.html?ngResource ***!
  \**********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"location-map-container\">\r\n  <div class=\"map-header\">\r\n    <button class=\"back-btn\" (click)=\"goBack()\">\r\n      ← Retour\r\n    </button>\r\n    <h1>Carte des localisations</h1>\r\n    <div class=\"map-controls\">\r\n      <!-- CORRECTION: Utiliser $any pour éviter l'erreur de type ou créer une méthode -->\r\n      <select (change)=\"onDeviceChange($any($event.target).value)\" class=\"device-select\">\r\n        <option [value]=\"null\">Tous les appareils</option>\r\n        <option *ngFor=\"let device of getDevicesList()\" [value]=\"device.id\" [selected]=\"device.id === selectedDeviceId\">\r\n          {{ device.name }}\r\n        </option>\r\n      </select>\r\n      <button class=\"trajectory-btn\" [class.active]=\"showTrajectory\" (click)=\"toggleTrajectory()\">\r\n        🛤️ Trajectoire\r\n      </button>\r\n      <button class=\"refresh-btn\" (click)=\"refreshMap()\" [disabled]=\"isLoading\">\r\n        🔄\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"loading-overlay\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n\r\n  <div id=\"locations-map\" class=\"map-container\"></div>\r\n\r\n  <div class=\"map-info\" *ngIf=\"!isLoading\">\r\n    <div class=\"info-item\">\r\n      <span class=\"info-label\">📍 Points affichés:</span>\r\n      <span class=\"info-value\">{{ locations.length }}</span>\r\n    </div>\r\n    <div class=\"info-item\" *ngIf=\"selectedDeviceId\">\r\n      <span class=\"info-label\">📱 Appareil:</span>\r\n      <span class=\"info-value\">{{ devices.get(selectedDeviceId)?.name }}</span>\r\n    </div>\r\n    <div class=\"info-item\">\r\n      <span class=\"info-label\">🕐 Période:</span>\r\n      <span class=\"info-value\">7 derniers jours</span>\r\n    </div>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 9982:
/*!**************************************************************************************************!*\
  !*** ./src/app/features/locations/pages/location-track/location-track.component.html?ngResource ***!
  \**************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"location-track-container\">\r\n  <div class=\"track-header\">\r\n    <button class=\"back-btn\" (click)=\"goBack()\">\r\n      ← Retour\r\n    </button>\r\n    <h1>Suivi de trajectoire</h1>\r\n    <div class=\"device-info\" *ngIf=\"device\">\r\n      <span class=\"device-icon\">📱</span>\r\n      <span>{{ device.name }}</span>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"loading-state\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n    <p>Chargement des données...</p>\r\n  </div>\r\n\r\n  <div class=\"track-content\" *ngIf=\"!isLoading && locations.length > 0\">\r\n    <div class=\"stats-cards\">\r\n      <div class=\"stat-card\">\r\n        <div class=\"stat-icon\">📍</div>\r\n        <div class=\"stat-info\">\r\n          <div class=\"stat-value\">{{ locations.length }}</div>\r\n          <div class=\"stat-label\">Points</div>\r\n        </div>\r\n      </div>\r\n      <div class=\"stat-card\">\r\n        <div class=\"stat-icon\">📏</div>\r\n        <div class=\"stat-info\">\r\n          <div class=\"stat-value\">{{ formatDistance(totalDistance) }}</div>\r\n          <div class=\"stat-label\">Distance totale</div>\r\n        </div>\r\n      </div>\r\n      <div class=\"stat-card\">\r\n        <div class=\"stat-icon\">🏎️</div>\r\n        <div class=\"stat-info\">\r\n          <div class=\"stat-value\">{{ averageSpeed.toFixed(1) }} km/h</div>\r\n          <div class=\"stat-label\">Vitesse moyenne</div>\r\n        </div>\r\n      </div>\r\n      <div class=\"stat-card\">\r\n        <div class=\"stat-icon\">⏱️</div>\r\n        <div class=\"stat-info\">\r\n          <div class=\"stat-value\">{{ formatDuration(duration) }}</div>\r\n          <div class=\"stat-label\">Durée</div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"map-container\">\r\n      <div id=\"track-map\" class=\"map\"></div>\r\n    </div>\r\n\r\n    <div class=\"chart-container\">\r\n      <canvas id=\"speedChart\"></canvas>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"empty-state\" *ngIf=\"!isLoading && locations.length === 0\">\r\n    <div class=\"empty-icon\">📍</div>\r\n    <p>Aucune localisation trouvée pour cet appareil</p>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 4618:
/*!*****************************************************************************************************************!*\
  !*** ./src/app/features/notifications/components/notification-card/notification-card.component.html?ngResource ***!
  \*****************************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"notification-card\" [class]=\"typeClass\" [class.read]=\"notification.read\" (click)=\"onView()\">\r\n  <div class=\"card-icon\">{{ typeIcon }}</div>\r\n  <div class=\"card-content\">\r\n    <div class=\"card-message\">{{ notification.message }}</div>\r\n    <div class=\"card-details\">\r\n      <span class=\"detail\">{{ deviceNames }}</span>\r\n      <span class=\"detail-time\">{{ formatDate(notification.createdAt) }}</span>\r\n    </div>\r\n  </div>\r\n  <div class=\"card-status\">\r\n    <div class=\"unread-dot\" *ngIf=\"!notification.read\"></div>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 1098:
/*!***********************************************************************************************************************!*\
  !*** ./src/app/features/notifications/components/notification-filters/notification-filters.component.html?ngResource ***!
  \***********************************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"notification-filters\">\r\n  <div class=\"filter-row\">\r\n    <div class=\"filter-group\">\r\n      <input\r\n        type=\"text\"\r\n        [value]=\"searchTerm\"\r\n        (input)=\"onSearch($event)\"\r\n        placeholder=\"Rechercher...\"\r\n        class=\"filter-input\"\r\n      >\r\n    </div>\r\n    \r\n    <div class=\"filter-group\">\r\n      <select [value]=\"selectedType || ''\" (change)=\"onTypeChange($event)\" class=\"filter-select\">\r\n        <option value=\"\">Tous les types</option>\r\n        <option *ngFor=\"let type of notificationTypes\" [value]=\"type.value\">\r\n          {{ type.icon }} {{ type.label }}\r\n        </option>\r\n      </select>\r\n    </div>\r\n    \r\n    <div class=\"filter-group\">\r\n      <select [value]=\"selectedReadStatus\" (change)=\"onReadStatusChange($event)\" class=\"filter-select\">\r\n        <option value=\"all\">Tous</option>\r\n        <option value=\"unread\">Non lus</option>\r\n        <option value=\"read\">Lus</option>\r\n      </select>\r\n    </div>\r\n    \r\n    <button class=\"reset-btn\" (click)=\"onReset()\">Réinitialiser</button>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 9294:
/*!****************************************************************************************************************!*\
  !*** ./src/app/features/notifications/pages/notification-detail/notification-detail.component.html?ngResource ***!
  \****************************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"notification-detail-container\" *ngIf=\"!isLoading && notification\">\r\n  <div class=\"detail-header\">\r\n    <button class=\"back-btn\" (click)=\"goBack()\">\r\n      ← Retour\r\n    </button>\r\n    <div class=\"header-actions\">\r\n      <button class=\"mark-btn\" *ngIf=\"notification.read\" (click)=\"markAsUnread()\">\r\n        📩 Marquer comme non lu\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"detail-card\" [class]=\"getTypeInfo()?.class\">\r\n    <div class=\"notification-header\">\r\n      <div class=\"notification-icon\">{{ getTypeInfo()?.icon }}</div>\r\n      <div class=\"notification-info\">\r\n        <div class=\"notification-type\">{{ getTypeInfo()?.label }}</div>\r\n        <div class=\"notification-status\">\r\n          <span class=\"status-badge\" [class.read]=\"notification.read\" [class.unread]=\"!notification.read\">\r\n            {{ notification.read ? 'Lu' : 'Non lu' }}\r\n          </span>\r\n        </div>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"notification-body\">\r\n      <h2>{{ notification.message }}</h2>\r\n    </div>\r\n\r\n    <div class=\"notification-meta\">\r\n      <div class=\"meta-item\">\r\n        <span class=\"meta-label\">ID:</span>\r\n        <span class=\"meta-value\">{{ notification.id }}</span>\r\n      </div>\r\n      <div class=\"meta-item\">\r\n        <span class=\"meta-label\">Type:</span>\r\n        <span class=\"meta-value\">{{ getTypeInfo()?.label }} ({{ notification.type }})</span>\r\n      </div>\r\n      <div class=\"meta-item\">\r\n        <span class=\"meta-label\">Date de création:</span>\r\n        <span class=\"meta-value\">{{ formatDate(notification.createdAt) }}</span>\r\n      </div>\r\n      <div class=\"meta-item\" *ngIf=\"notification.updatedAt !== notification.createdAt\">\r\n        <span class=\"meta-label\">Dernière modification:</span>\r\n        <span class=\"meta-value\">{{ formatDate(notification.updatedAt) }}</span>\r\n      </div>\r\n      <div class=\"meta-item\">\r\n        <span class=\"meta-label\">Appareils concernés:</span>\r\n        <span class=\"meta-value\">{{ getDeviceNames(notification.deviceIds) }}</span>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<div class=\"loading-state\" *ngIf=\"isLoading\">\r\n  <div class=\"spinner\"></div>\r\n  <p>Chargement...</p>\r\n</div>";

/***/ }),

/***/ 1774:
/*!************************************************************************************************************!*\
  !*** ./src/app/features/notifications/pages/notification-list/notification-list.component.html?ngResource ***!
  \************************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"notification-list-container\">\r\n  <div class=\"header\">\r\n    <h1>Notifications</h1>\r\n    <button class=\"btn-read-all\" (click)=\"markAllAsRead()\">\r\n      ✓ Tout marquer comme lu\r\n    </button>\r\n  </div>\r\n\r\n  <app-notification-filters\r\n    [searchTerm]=\"searchTerm\"\r\n    [selectedType]=\"selectedType\"\r\n    [selectedReadStatus]=\"selectedReadStatus\"\r\n    [notificationTypes]=\"notificationTypes\"\r\n    [devices]=\"devices\"\r\n    (searchChange)=\"onSearch($event)\"\r\n    (typeChange)=\"onTypeChange($event)\"\r\n    (readStatusChange)=\"onReadStatusChange($event)\"\r\n    (reset)=\"resetFilters()\"\r\n  ></app-notification-filters>\r\n\r\n  <div class=\"loading-spinner\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n\r\n  <div class=\"notifications-list\" *ngIf=\"!isLoading && filteredNotifications.length > 0\">\r\n    <app-notification-card\r\n      *ngFor=\"let notification of filteredNotifications | paginate: { itemsPerPage: pageSize, currentPage: currentPage, totalItems: totalItems }\"\r\n      [notification]=\"notification\"\r\n      [deviceNames]=\"getDeviceNames(notification.deviceIds)\"\r\n      [typeIcon]=\"getTypeIcon(notification.type)\"\r\n      [typeClass]=\"getTypeClass(notification.type)\"\r\n      (view)=\"viewNotification($event)\"\r\n    ></app-notification-card>\r\n  </div>\r\n\r\n  <div class=\"empty-state\" *ngIf=\"!isLoading && filteredNotifications.length === 0\">\r\n    <div class=\"empty-icon\">🔔</div>\r\n    <p>Aucune notification trouvée</p>\r\n    <button class=\"btn-secondary\" (click)=\"resetFilters()\">Réinitialiser les filtres</button>\r\n  </div>\r\n\r\n  <div class=\"pagination-container\" *ngIf=\"totalItems > pageSize\">\r\n    <pagination-controls\r\n      (pageChange)=\"onPageChange($event)\"\r\n      previousLabel=\"Précédent\"\r\n      nextLabel=\"Suivant\"\r\n    ></pagination-controls>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 822:
/*!*****************************************************************************************!*\
  !*** ./src/app/features/users/components/user-card/user-card.component.html?ngResource ***!
  \*****************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"user-card\" (click)=\"onView()\">\r\n  <div class=\"card-avatar\">\r\n    <div class=\"avatar-initials\">{{ initials }}</div>\r\n  </div>\r\n  <div class=\"card-info\">\r\n    <h3 class=\"user-name\">{{ user.firstName }} {{ user.lastName }}</h3>\r\n    <p class=\"user-email\">{{ user.email }}</p>\r\n    <!-- CORRECTION: Enlever le @ ou utiliser ngNonBindable -->\r\n    <p class=\"user-username\">&#64;{{ user.username }}</p>\r\n    <div class=\"user-roles\">\r\n      <span *ngFor=\"let role of user.roles\" class=\"role-badge\" [class]=\"getRoleBadgeClass(role)\">\r\n        {{ role }}\r\n      </span>\r\n    </div>\r\n    <div class=\"user-nni\" *ngIf=\"user.nni\">\r\n      <span class=\"nni-label\">NNI:</span>\r\n      <span class=\"nni-value\">{{ user.nni }}</span>\r\n    </div>\r\n  </div>\r\n  <div class=\"card-actions\">\r\n    <button class=\"action-btn edit\" (click)=\"onEdit($event)\" title=\"Modifier\">✏️</button>\r\n    <button class=\"action-btn delete\" (click)=\"onDelete($event)\" title=\"Supprimer\">🗑️</button>\r\n  </div>\r\n  <div class=\"card-status\">\r\n    <div class=\"status-dot\" [class.active]=\"user.enabled\" [class.inactive]=\"!user.enabled\"></div>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 9846:
/*!***********************************************************************************************!*\
  !*** ./src/app/features/users/components/user-filters/user-filters.component.html?ngResource ***!
  \***********************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"user-filters\">\r\n  <div class=\"filter-row\">\r\n    <div class=\"filter-group search-group\">\r\n      <input\r\n        type=\"text\"\r\n        [value]=\"searchTerm\"\r\n        (input)=\"onSearch($event)\"\r\n        placeholder=\"Rechercher par nom, email...\"\r\n        class=\"filter-input\"\r\n      >\r\n    </div>\r\n    \r\n    <div class=\"filter-group\">\r\n      <select [value]=\"selectedRole || ''\" (change)=\"onRoleChange($event)\" class=\"filter-select\">\r\n        <option value=\"\">Tous les rôles</option>\r\n        <option *ngFor=\"let role of availableRoles\" [value]=\"role\">\r\n          {{ role }}\r\n        </option>\r\n      </select>\r\n    </div>\r\n    \r\n    <div class=\"filter-group nni-filters\">\r\n      <button \r\n        class=\"filter-btn\" \r\n        [class.active]=\"filterByNni === null\"\r\n        (click)=\"setNniFilter(null)\">\r\n        Tous\r\n      </button>\r\n      <button \r\n        class=\"filter-btn\" \r\n        [class.active]=\"filterByNni === true\"\r\n        (click)=\"setNniFilter(true)\">\r\n        ✓ Avec NNI\r\n      </button>\r\n      <button \r\n        class=\"filter-btn\" \r\n        [class.active]=\"filterByNni === false\"\r\n        (click)=\"setNniFilter(false)\">\r\n        ✗ Sans NNI\r\n      </button>\r\n    </div>\r\n    \r\n    <button class=\"reset-btn\" (click)=\"onReset()\">Réinitialiser</button>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 1538:
/*!****************************************************************************************!*\
  !*** ./src/app/features/users/pages/user-detail/user-detail.component.html?ngResource ***!
  \****************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"user-detail-container\" *ngIf=\"!isLoading && user\">\r\n  <div class=\"detail-header\">\r\n    <button class=\"back-btn\" (click)=\"goBack()\">\r\n      ← Retour\r\n    </button>\r\n    <div class=\"action-buttons\">\r\n      <button class=\"reset-pwd-btn\" (click)=\"toggleResetPassword()\">\r\n        🔑 Réinitialiser mot de passe\r\n      </button>\r\n      <button class=\"edit-btn\" (click)=\"edit()\">✏️ Modifier</button>\r\n      <button class=\"delete-btn\" (click)=\"deleteUser()\">🗑️ Supprimer</button>\r\n    </div>\r\n  </div>\r\n\r\n  <!-- Reset Password Modal -->\r\n  <div class=\"modal-overlay\" *ngIf=\"showResetPassword\">\r\n    <div class=\"modal-container\">\r\n      <h3>Réinitialisation du mot de passe</h3>\r\n      <div class=\"form-group\">\r\n        <label>Nouveau mot de passe</label>\r\n        <input type=\"password\" [(ngModel)]=\"newPassword\" placeholder=\"Entrez le nouveau mot de passe\" class=\"password-input\">\r\n        <small>Minimum 6 caractères</small>\r\n      </div>\r\n      <div class=\"form-group\">\r\n        <label>\r\n          <input type=\"checkbox\" [(ngModel)]=\"isTemporary\">\r\n          Mot de passe temporaire (l'utilisateur devra le changer à la prochaine connexion)\r\n        </label>\r\n      </div>\r\n      <div class=\"modal-actions\">\r\n        <button class=\"btn-cancel\" (click)=\"toggleResetPassword()\">Annuler</button>\r\n        <button class=\"btn-confirm\" (click)=\"resetPassword()\">Réinitialiser</button>\r\n      </div>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"detail-card\">\r\n    <div class=\"user-header\">\r\n      <div class=\"user-avatar\">\r\n        <!-- CORRECTION: Enlever les ?. inutiles -->\r\n        <div class=\"avatar-initials\">{{ (user.firstName.charAt(0) || '') + (user.lastName.charAt(0) || '') }}</div>\r\n      </div>\r\n      <div class=\"user-info\">\r\n        <h1>{{ user.firstName }} {{ user.lastName }}</h1>\r\n        <p class=\"user-username\">&#64;{{ user.username }}</p>\r\n        <p class=\"user-email\">{{ user.email }}</p>\r\n      </div>\r\n      <div class=\"user-status\">\r\n        <span class=\"status-badge\" [class.enabled]=\"user.enabled\" [class.disabled]=\"!user.enabled\">\r\n          {{ user.enabled ? 'Actif' : 'Inactif' }}\r\n        </span>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"user-details\">\r\n      <div class=\"details-section\">\r\n        <h3>Informations personnelles</h3>\r\n        <div class=\"details-grid\">\r\n          <div class=\"detail-item\">\r\n            <span class=\"detail-label\">ID:</span>\r\n            <span class=\"detail-value\">{{ user.id | slice:0:8 }}...</span>\r\n          </div>\r\n          <div class=\"detail-item\">\r\n            <span class=\"detail-label\">Prénom:</span>\r\n            <span class=\"detail-value\">{{ user.firstName || '-' }}</span>\r\n          </div>\r\n          <div class=\"detail-item\">\r\n            <span class=\"detail-label\">Nom:</span>\r\n            <span class=\"detail-value\">{{ user.lastName || '-' }}</span>\r\n          </div>\r\n          <div class=\"detail-item\">\r\n            <span class=\"detail-label\">Email:</span>\r\n            <span class=\"detail-value\">{{ user.email }}</span>\r\n          </div>\r\n          <div class=\"detail-item\">\r\n            <span class=\"detail-label\">Nom d'utilisateur:</span>\r\n            <span class=\"detail-value\">{{ user.username }}</span>\r\n          </div>\r\n          <div class=\"detail-item\">\r\n            <span class=\"detail-label\">Date de création:</span>\r\n            <span class=\"detail-value\">{{ formatDate(user.createdTimestamp) }}</span>\r\n          </div>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"details-section\">\r\n        <h3>NNI (Numéro National d'Identification)</h3>\r\n        <div class=\"nni-info\">\r\n          <span class=\"nni-value\">{{ user.nni || 'Non renseigné' }}</span>\r\n          <span class=\"nni-status\" [class.has-nni]=\"user.nni\" [class.no-nni]=\"!user.nni\">\r\n            {{ user.nni ? '✓ NNI associé' : '✗ Aucun NNI' }}\r\n          </span>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"details-section\">\r\n        <h3>Rôles</h3>\r\n        <div class=\"roles-list\">\r\n          <span *ngFor=\"let role of user.roles\" class=\"role-badge\" [class]=\"getRoleBadgeClass(role)\">\r\n            {{ role }}\r\n          </span>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<div class=\"loading-state\" *ngIf=\"isLoading\">\r\n  <div class=\"spinner\"></div>\r\n  <p>Chargement...</p>\r\n</div>";

/***/ }),

/***/ 6942:
/*!************************************************************************************!*\
  !*** ./src/app/features/users/pages/user-form/user-form.component.html?ngResource ***!
  \************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"user-form-container\">\r\n  <div class=\"form-header\">\r\n    <h1>{{ isEditMode ? 'Modifier l\\'utilisateur' : 'Nouvel utilisateur' }}</h1>\r\n  </div>\r\n\r\n  <div class=\"loading-state\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n    <p>Chargement...</p>\r\n  </div>\r\n\r\n  <form [formGroup]=\"userForm\" (ngSubmit)=\"onSubmit()\" *ngIf=\"!isLoading\">\r\n    <div class=\"form-card\">\r\n      <div class=\"form-row\">\r\n        <div class=\"form-group\">\r\n          <label for=\"firstName\">Prénom</label>\r\n          <input\r\n            type=\"text\"\r\n            id=\"firstName\"\r\n            formControlName=\"firstName\"\r\n            placeholder=\"Prénom\"\r\n          >\r\n        </div>\r\n\r\n        <div class=\"form-group\">\r\n          <label for=\"lastName\">Nom</label>\r\n          <input\r\n            type=\"text\"\r\n            id=\"lastName\"\r\n            formControlName=\"lastName\"\r\n            placeholder=\"Nom\"\r\n          >\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"form-group\">\r\n        <label for=\"username\">Nom d'utilisateur *</label>\r\n        <input\r\n          type=\"text\"\r\n          id=\"username\"\r\n          formControlName=\"username\"\r\n          placeholder=\"Nom d'utilisateur\"\r\n          [class.is-invalid]=\"userForm.get('username')?.touched && userForm.get('username')?.invalid\"\r\n        >\r\n        <small class=\"error\" *ngIf=\"getControlError('username')\">{{ getControlError('username') }}</small>\r\n      </div>\r\n\r\n      <div class=\"form-group\">\r\n        <label for=\"email\">Email *</label>\r\n        <input\r\n          type=\"email\"\r\n          id=\"email\"\r\n          formControlName=\"email\"\r\n          placeholder=\"email@exemple.com\"\r\n          [class.is-invalid]=\"userForm.get('email')?.touched && userForm.get('email')?.invalid\"\r\n        >\r\n        <small class=\"error\" *ngIf=\"getControlError('email')\">{{ getControlError('email') }}</small>\r\n      </div>\r\n\r\n      <div class=\"form-group\">\r\n        <label for=\"nni\">NNI (Numéro National d'Identification)</label>\r\n        <input\r\n          type=\"text\"\r\n          id=\"nni\"\r\n          formControlName=\"nni\"\r\n          placeholder=\"10 chiffres\"\r\n          [class.is-invalid]=\"userForm.get('nni')?.touched && userForm.get('nni')?.invalid\"\r\n        >\r\n        <small class=\"hint\">Format: 10 chiffres (ex: 0889207343)</small>\r\n        <small class=\"error\" *ngIf=\"getControlError('nni')\">{{ getControlError('nni') }}</small>\r\n      </div>\r\n\r\n      <div class=\"form-group\" *ngIf=\"!isEditMode\">\r\n        <label for=\"password\">Mot de passe *</label>\r\n        <input\r\n          type=\"password\"\r\n          id=\"password\"\r\n          formControlName=\"password\"\r\n          placeholder=\"Mot de passe\"\r\n          [class.is-invalid]=\"userForm.get('password')?.touched && userForm.get('password')?.invalid\"\r\n        >\r\n        <small class=\"hint\">Minimum 6 caractères</small>\r\n        <small class=\"error\" *ngIf=\"getControlError('password')\">{{ getControlError('password') }}</small>\r\n      </div>\r\n\r\n      <div class=\"form-group\">\r\n        <label class=\"checkbox-label\">\r\n          <input type=\"checkbox\" formControlName=\"enabled\">\r\n          <span>Compte actif</span>\r\n        </label>\r\n      </div>\r\n\r\n      <div class=\"form-group\">\r\n        <label>Rôles *</label>\r\n        <div class=\"checkbox-group\">\r\n          <label *ngFor=\"let role of availableRoles\" class=\"checkbox-label\">\r\n            <input \r\n              type=\"checkbox\" \r\n              [checked]=\"isRoleSelected(role)\"\r\n              (change)=\"toggleRole(role, $event)\"\r\n            >\r\n            <span>{{ role }}</span>\r\n          </label>\r\n        </div>\r\n        <small class=\"error\" *ngIf=\"userForm.get('roles')?.touched && !userForm.get('roles')?.value?.length\">\r\n          Au moins un rôle est requis\r\n        </small>\r\n      </div>\r\n\r\n      <div class=\"form-actions\">\r\n        <button type=\"button\" class=\"btn-cancel\" (click)=\"cancel()\">Annuler</button>\r\n        <button type=\"submit\" class=\"btn-submit\" [disabled]=\"userForm.invalid\">\r\n          {{ isEditMode ? 'Mettre à jour' : 'Créer' }}\r\n        </button>\r\n      </div>\r\n    </div>\r\n  </form>\r\n</div>";

/***/ }),

/***/ 6962:
/*!************************************************************************************!*\
  !*** ./src/app/features/users/pages/user-list/user-list.component.html?ngResource ***!
  \************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"user-list-container\">\r\n  <div class=\"header\">\r\n    <h1>Utilisateurs</h1>\r\n    <button class=\"btn-primary\" (click)=\"createUser()\">\r\n      + Nouvel utilisateur\r\n    </button>\r\n  </div>\r\n\r\n  <app-user-filters\r\n    [searchTerm]=\"searchTerm\"\r\n    [selectedRole]=\"selectedRole\"\r\n    [filterByNni]=\"filterByNni\"\r\n    [availableRoles]=\"availableRoles\"\r\n    (searchChange)=\"onSearch($event)\"\r\n    (roleChange)=\"onRoleChange($event)\"\r\n    (nniFilterChange)=\"onNniFilterChange($event)\"\r\n    (reset)=\"resetFilters()\"\r\n  ></app-user-filters>\r\n\r\n  <div class=\"loading-spinner\" *ngIf=\"isLoading\">\r\n    <div class=\"spinner\"></div>\r\n  </div>\r\n\r\n  <div class=\"users-grid\" *ngIf=\"!isLoading && filteredUsers.length > 0\">\r\n    <app-user-card\r\n      *ngFor=\"let user of filteredUsers | paginate: { itemsPerPage: pageSize, currentPage: currentPage, totalItems: totalItems }\"\r\n      [user]=\"user\"\r\n      [initials]=\"getInitials(user)\"\r\n      (view)=\"viewUser($event)\"\r\n      (edit)=\"editUser($event)\"\r\n      (delete)=\"deleteUser($event)\"\r\n    ></app-user-card>\r\n  </div>\r\n\r\n  <div class=\"empty-state\" *ngIf=\"!isLoading && filteredUsers.length === 0\">\r\n    <div class=\"empty-icon\">👥</div>\r\n    <p>Aucun utilisateur trouvé</p>\r\n    <button class=\"btn-secondary\" (click)=\"resetFilters()\">Réinitialiser les filtres</button>\r\n  </div>\r\n\r\n  <div class=\"pagination-container\" *ngIf=\"totalItems > pageSize\">\r\n    <pagination-controls\r\n      (pageChange)=\"onPageChange($event)\"\r\n      previousLabel=\"Précédent\"\r\n      nextLabel=\"Suivant\"\r\n    ></pagination-controls>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 2882:
/*!*****************************************************************************!*\
  !*** ./src/app/layouts/admin-layout/admin-layout.component.html?ngResource ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"admin-layout\">\r\n  <!-- Header -->\r\n  <header class=\"admin-header\">\r\n    <div class=\"header-left\">\r\n      <button class=\"toggle-sidebar-btn\" (click)=\"toggleSidebar()\">\r\n        <i class=\"icon-menu\"></i>\r\n      </button>\r\n      <div class=\"logo\">\r\n        <span class=\"logo-text\">Admin Panel</span>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"header-right\">\r\n      <div class=\"user-info\">\r\n        <span class=\"user-name\">{{ currentUser?.firstName }} {{ currentUser?.lastName }}</span>\r\n        <span class=\"user-role\">Administrateur</span>\r\n      </div>\r\n      <button class=\"logout-btn\" (click)=\"logout()\">\r\n        Déconnexion\r\n      </button>\r\n    </div>\r\n  </header>\r\n\r\n  <!-- Sidebar -->\r\n  <aside class=\"admin-sidebar\" [class.collapsed]=\"isSidebarCollapsed\">\r\n    <nav class=\"sidebar-nav\">\r\n      <ul>\r\n        <li *ngFor=\"let item of adminMenuItems\">\r\n          <a [routerLink]=\"item.path\" routerLinkActive=\"active\">\r\n            <span class=\"menu-icon\">{{ item.icon }}</span>\r\n            <span class=\"menu-label\">{{ item.label }}</span>\r\n          </a>\r\n        </li>\r\n      </ul>\r\n    </nav>\r\n  </aside>\r\n\r\n  <!-- Main Content -->\r\n  <main class=\"admin-content\" [class.sidebar-collapsed]=\"isSidebarCollapsed\">\r\n    <div class=\"content-wrapper\">\r\n      <router-outlet></router-outlet>\r\n    </div>\r\n  </main>\r\n\r\n  <!-- Footer -->\r\n  <footer class=\"admin-footer\" [class.sidebar-collapsed]=\"isSidebarCollapsed\">\r\n    &copy; {{ getCurrentYear() }} Family Tracker - Administration\r\n  </footer>\r\n</div>";

/***/ }),

/***/ 7080:
/*!***************************************************************************!*\
  !*** ./src/app/layouts/auth-layout/auth-layout.component.html?ngResource ***!
  \***************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"auth-layout\">\r\n  <div class=\"auth-container\">\r\n    <div class=\"auth-card\">\r\n      <div class=\"auth-header\">\r\n        <img src=\"assets/images/logo-white.svg\" alt=\"Family Tracker\" class=\"auth-logo\">\r\n        <h1>Family Tracker</h1>\r\n        <p>Application de suivi familial géolocalisé</p>\r\n      </div>\r\n      <div class=\"auth-content\">\r\n        <router-outlet></router-outlet>\r\n      </div>\r\n      <div class=\"auth-footer\">\r\n        &copy; {{ currentYear }} Family Tracker. Tous droits réservés.\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 3096:
/*!***************************************************************************!*\
  !*** ./src/app/layouts/main-layout/main-layout.component.html?ngResource ***!
  \***************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"main-layout\">\r\n  <!-- Header -->\r\n  <header class=\"main-header\">\r\n    <div class=\"header-left\">\r\n      <button class=\"toggle-sidebar-btn\" (click)=\"toggleSidebar()\">\r\n        <i class=\"icon-menu\"></i>\r\n      </button>\r\n      <div class=\"logo\">\r\n        <a routerLink=\"/dashboard\">\r\n          <img src=\"assets/images/logo.svg\" alt=\"Family Tracker\" class=\"logo-img\">\r\n          <span class=\"logo-text\">Family Tracker</span>\r\n        </a>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"header-right\">\r\n      <!-- Notifications -->\r\n      <div class=\"notification-icon\">\r\n        <a routerLink=\"/notifications\" class=\"icon-link\">\r\n          🔔\r\n          <span class=\"badge\" *ngIf=\"unreadCount > 0\">{{ unreadCount > 99 ? '99+' : unreadCount }}</span>\r\n        </a>\r\n      </div>\r\n\r\n      <!-- User Menu -->\r\n      <div class=\"user-menu\">\r\n        <div class=\"user-avatar\" (click)=\"toggleMobileMenu()\">\r\n          <span class=\"avatar-initials\">\r\n            {{ (currentUser?.firstName?.charAt(0) || '') + (currentUser?.lastName?.charAt(0) || '') }}\r\n          </span>\r\n          <i class=\"icon-chevron-down\"></i>\r\n        </div>\r\n        \r\n        <div class=\"dropdown-menu\" *ngIf=\"isMobileMenuOpen\" (clickOutside)=\"toggleMobileMenu()\">\r\n          <div class=\"user-info\">\r\n            <span class=\"user-name\">{{ currentUser?.firstName }} {{ currentUser?.lastName }}</span>\r\n            <span class=\"user-email\">{{ currentUser?.email }}</span>\r\n            <span class=\"user-nni\" *ngIf=\"currentUser?.nni\">NNI: {{ currentUser?.nni }}</span>\r\n          </div>\r\n          <div class=\"divider\"></div>\r\n          <a routerLink=\"/profile\" class=\"dropdown-item\" (click)=\"toggleMobileMenu()\">\r\n            <i class=\"icon-profile\"></i>\r\n            Mon profil\r\n          </a>\r\n          <a routerLink=\"/settings\" class=\"dropdown-item\" (click)=\"toggleMobileMenu()\">\r\n            <i class=\"icon-settings\"></i>\r\n            Paramètres\r\n          </a>\r\n          <div class=\"divider\"></div>\r\n          <button class=\"dropdown-item logout\" (click)=\"logout()\">\r\n            <i class=\"icon-logout\"></i>\r\n            Déconnexion\r\n          </button>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </header>\r\n\r\n  <!-- Sidebar -->\r\n  <aside class=\"main-sidebar\" [class.collapsed]=\"isSidebarCollapsed\">\r\n    <nav class=\"sidebar-nav\">\r\n      <ul>\r\n        <li>\r\n          <a routerLink=\"/dashboard\" routerLinkActive=\"active\" [routerLinkActiveOptions]=\"{exact: true}\">\r\n            <i class=\"icon-dashboard\"></i>\r\n            <span class=\"nav-label\">Tableau de bord</span>\r\n          </a>\r\n        </li>\r\n        <li>\r\n          <a routerLink=\"/devices\" routerLinkActive=\"active\">\r\n            <i class=\"icon-device\"></i>\r\n            <span class=\"nav-label\">Appareils</span>\r\n          </a>\r\n        </li>\r\n        <li>\r\n          <a routerLink=\"/geofence\" routerLinkActive=\"active\">\r\n            <i class=\"icon-geofence\"></i>\r\n            <span class=\"nav-label\">Zones géofence</span>\r\n          </a>\r\n        </li>\r\n        <li>\r\n          <a routerLink=\"/locations\" routerLinkActive=\"active\">\r\n            <i class=\"icon-location\"></i>\r\n            <span class=\"nav-label\">Localisations</span>\r\n          </a>\r\n        </li>\r\n        <li>\r\n          <a routerLink=\"/notifications\" routerLinkActive=\"active\">\r\n            <i class=\"icon-notification\"></i>\r\n            <span class=\"nav-label\">Notifications</span>\r\n            <span class=\"badge\" *ngIf=\"unreadCount > 0\">{{ unreadCount }}</span>\r\n          </a>\r\n        </li>\r\n        <li *ngIf=\"currentUser?.roles?.includes('ADMIN')\">\r\n          <a routerLink=\"/users\" routerLinkActive=\"active\">\r\n            <i class=\"icon-user\"></i>\r\n            <span class=\"nav-label\">Utilisateurs</span>\r\n          </a>\r\n        </li>\r\n      </ul>\r\n    </nav>\r\n  </aside>\r\n\r\n  <!-- Main Content -->\r\n  <main class=\"main-content\" [class.sidebar-collapsed]=\"isSidebarCollapsed\">\r\n    <div class=\"content-wrapper\">\r\n      <router-outlet></router-outlet>\r\n    </div>\r\n  </main>\r\n\r\n  <!-- Footer -->\r\n  <footer class=\"main-footer\" [class.sidebar-collapsed]=\"isSidebarCollapsed\">\r\n    <div class=\"footer-content\">\r\n      <span>&copy; {{ getCurrentYear() }} Family Tracker. Tous droits réservés.</span>\r\n      <span class=\"footer-links\">\r\n        <a href=\"#\">À propos</a>\r\n        <a href=\"#\">Confidentialité</a>\r\n        <a href=\"#\">Contact</a>\r\n      </span>\r\n    </div>\r\n  </footer>\r\n</div>";

/***/ }),

/***/ 8167:
/*!*****************************************************************************************************!*\
  !*** ./src/app/shared/components/confirmation-dialog/confirmation-dialog.component.html?ngResource ***!
  \*****************************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"dialog-overlay\" *ngIf=\"visible\" (click)=\"onCancel()\">\r\n  <div class=\"dialog-container\" [class]=\"data.type\" (click)=\"$event.stopPropagation()\">\r\n    <div class=\"dialog-header\">\r\n      <h2>{{ data.title }}</h2>\r\n      <button class=\"close-btn\" (click)=\"onCancel()\">×</button>\r\n    </div>\r\n    <div class=\"dialog-body\">\r\n      <p>{{ data.message }}</p>\r\n    </div>\r\n    <div class=\"dialog-footer\">\r\n      <button class=\"btn-cancel\" (click)=\"onCancel()\">{{ data.cancelText }}</button>\r\n      <button class=\"btn-confirm\" (click)=\"onConfirm()\">{{ data.confirmText }}</button>\r\n    </div>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 1495:
/*!***************************************************************************!*\
  !*** ./src/app/shared/components/footer/footer.component.html?ngResource ***!
  \***************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<footer class=\"footer\">\r\n  <div class=\"footer-container\">\r\n    <div class=\"footer-content\">\r\n      <div class=\"copyright\">\r\n        &copy; {{ currentYear }} Family Tracker. Tous droits réservés.\r\n      </div>\r\n      <div class=\"links\">\r\n        <a href=\"#\">À propos</a>\r\n        <a href=\"#\">Mentions légales</a>\r\n        <a href=\"#\">Confidentialité</a>\r\n        <a href=\"#\">Contact</a>\r\n        <a href=\"#\">Aide</a>\r\n      </div>\r\n      <div class=\"version\">\r\n        Version {{ version }}\r\n      </div>\r\n    </div>\r\n  </div>\r\n</footer>";

/***/ }),

/***/ 5795:
/*!*********************************************************************************!*\
  !*** ./src/app/shared/components/forbidden/forbidden.component.html?ngResource ***!
  \*********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"forbidden-container\">\r\n  <div class=\"forbidden-card\">\r\n    <div class=\"icon\">🚫</div>\r\n    <h1>Accès interdit</h1>\r\n    <p>Vous n'avez pas les autorisations nécessaires pour accéder à cette page.</p>\r\n    <div class=\"actions\">\r\n      <button class=\"btn-primary\" (click)=\"goBack()\">\r\n        <i class=\"icon-home\"></i>\r\n        Retour à l'accueil\r\n      </button>\r\n    </div>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 519:
/*!***************************************************************************!*\
  !*** ./src/app/shared/components/header/header.component.html?ngResource ***!
  \***************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<header class=\"header\">\r\n  <div class=\"header-container\">\r\n    <!-- Logo -->\r\n    <div class=\"logo\">\r\n      <a routerLink=\"/dashboard\">\r\n        <img src=\"assets/images/logo.svg\" alt=\"Family Tracker\" class=\"logo-img\">\r\n        <span class=\"logo-text\">Family Tracker</span>\r\n      </a>\r\n    </div>\r\n\r\n    <!-- Navigation Desktop -->\r\n    <nav class=\"nav-desktop\">\r\n      <ul>\r\n        <li>\r\n          <a routerLink=\"/dashboard\" routerLinkActive=\"active\" [routerLinkActiveOptions]=\"{exact: true}\">\r\n            <i class=\"icon-dashboard\"></i>\r\n            <span>Tableau de bord</span>\r\n          </a>\r\n        </li>\r\n        <li>\r\n          <a routerLink=\"/devices\" routerLinkActive=\"active\">\r\n            <i class=\"icon-device\"></i>\r\n            <span>Appareils</span>\r\n          </a>\r\n        </li>\r\n        <li>\r\n          <a routerLink=\"/geofence\" routerLinkActive=\"active\">\r\n            <i class=\"icon-geofence\"></i>\r\n            <span>Zones</span>\r\n          </a>\r\n        </li>\r\n        <li>\r\n          <a routerLink=\"/locations\" routerLinkActive=\"active\">\r\n            <i class=\"icon-location\"></i>\r\n            <span>Localisations</span>\r\n          </a>\r\n        </li>\r\n        <li>\r\n          <a routerLink=\"/notifications\" routerLinkActive=\"active\" class=\"notif-link\">\r\n            <i class=\"icon-notification\"></i>\r\n            <span>Notifications</span>\r\n            <span class=\"badge\" *ngIf=\"unreadCount > 0\">{{ unreadCount > 99 ? '99+' : unreadCount }}</span>\r\n          </a>\r\n        </li>\r\n        <li *ngIf=\"user?.roles?.includes('ADMIN')\">\r\n          <a routerLink=\"/users\" routerLinkActive=\"active\">\r\n            <i class=\"icon-user\"></i>\r\n            <span>Utilisateurs</span>\r\n          </a>\r\n        </li>\r\n      </ul>\r\n    </nav>\r\n\r\n    <!-- User Menu Desktop -->\r\n    <div class=\"user-menu\">\r\n      <button class=\"user-avatar\" (click)=\"toggleUserMenu()\">\r\n        <span class=\"avatar-initials\">{{ userInitials }}</span>\r\n        <i class=\"icon-chevron-down\" [class.rotate]=\"isUserMenuOpen\"></i>\r\n      </button>\r\n      \r\n      <div class=\"dropdown-menu\" *ngIf=\"isUserMenuOpen\" appClickOutside (clickOutside)=\"closeMenus()\">\r\n        <div class=\"user-info\">\r\n          <span class=\"user-name\">{{ user?.firstName }} {{ user?.lastName }}</span>\r\n          <span class=\"user-email\">{{ user?.email }}</span>\r\n          <span class=\"user-roles\">\r\n            <span class=\"role-badge\" *ngFor=\"let role of user?.roles\">{{ role }}</span>\r\n          </span>\r\n        </div>\r\n        <div class=\"divider\"></div>\r\n        <button class=\"dropdown-item\" (click)=\"goToProfile()\">\r\n          <i class=\"icon-profile\"></i>\r\n          <span>Mon profil</span>\r\n        </button>\r\n        <button class=\"dropdown-item\" (click)=\"goToSettings()\">\r\n          <i class=\"icon-settings\"></i>\r\n          <span>Paramètres</span>\r\n        </button>\r\n        <button class=\"dropdown-item\" (click)=\"goToNotifications()\">\r\n          <i class=\"icon-notification\"></i>\r\n          <span>Notifications</span>\r\n          <span class=\"badge\" *ngIf=\"unreadCount > 0\">{{ unreadCount }}</span>\r\n        </button>\r\n        <div class=\"divider\"></div>\r\n        <button class=\"dropdown-item logout\" (click)=\"logout()\">\r\n          <i class=\"icon-logout\"></i>\r\n          <span>Déconnexion</span>\r\n        </button>\r\n      </div>\r\n    </div>\r\n\r\n    <!-- Mobile Menu Button -->\r\n    <button class=\"mobile-menu-btn\" (click)=\"toggleMobileMenu()\">\r\n      <i class=\"icon-menu\"></i>\r\n    </button>\r\n  </div>\r\n\r\n  <!-- Navigation Mobile -->\r\n  <div class=\"nav-mobile\" *ngIf=\"isMobileMenuOpen\">\r\n    <ul>\r\n      <li>\r\n        <a routerLink=\"/dashboard\" (click)=\"closeMenus()\">\r\n          <i class=\"icon-dashboard\"></i>\r\n          <span>Tableau de bord</span>\r\n        </a>\r\n      </li>\r\n      <li>\r\n        <a routerLink=\"/devices\" (click)=\"closeMenus()\">\r\n          <i class=\"icon-device\"></i>\r\n          <span>Appareils</span>\r\n        </a>\r\n      </li>\r\n      <li>\r\n        <a routerLink=\"/geofence\" (click)=\"closeMenus()\">\r\n          <i class=\"icon-geofence\"></i>\r\n          <span>Zones</span>\r\n        </a>\r\n      </li>\r\n      <li>\r\n        <a routerLink=\"/locations\" (click)=\"closeMenus()\">\r\n          <i class=\"icon-location\"></i>\r\n          <span>Localisations</span>\r\n        </a>\r\n      </li>\r\n      <li>\r\n        <a routerLink=\"/notifications\" (click)=\"closeMenus()\">\r\n          <i class=\"icon-notification\"></i>\r\n          <span>Notifications</span>\r\n          <span class=\"badge\" *ngIf=\"unreadCount > 0\">{{ unreadCount }}</span>\r\n        </a>\r\n      </li>\r\n      <li *ngIf=\"user?.roles?.includes('ADMIN')\">\r\n        <a routerLink=\"/users\" (click)=\"closeMenus()\">\r\n          <i class=\"icon-user\"></i>\r\n          <span>Utilisateurs</span>\r\n        </a>\r\n      </li>\r\n      <li class=\"divider\"></li>\r\n      <li>\r\n        <a routerLink=\"/profile\" (click)=\"closeMenus()\">\r\n          <i class=\"icon-profile\"></i>\r\n          <span>Mon profil</span>\r\n        </a>\r\n      </li>\r\n      <li>\r\n        <a routerLink=\"/settings\" (click)=\"closeMenus()\">\r\n          <i class=\"icon-settings\"></i>\r\n          <span>Paramètres</span>\r\n        </a>\r\n      </li>\r\n      <li>\r\n        <button class=\"logout-btn\" (click)=\"logout()\">\r\n          <i class=\"icon-logout\"></i>\r\n          <span>Déconnexion</span>\r\n        </button>\r\n      </li>\r\n    </ul>\r\n  </div>\r\n</header>";

/***/ }),

/***/ 3427:
/*!*****************************************************************************!*\
  !*** ./src/app/shared/components/loading/loading.component.html?ngResource ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"loading-overlay\" *ngIf=\"isLoading\">\r\n  <div class=\"loading-container\">\r\n    <div class=\"loading-spinner\">\r\n      <div class=\"spinner-ring\"></div>\r\n    </div>\r\n    \r\n    <div class=\"loading-message\" *ngIf=\"loadingMessage\">\r\n      {{ loadingMessage }}\r\n    </div>\r\n    \r\n    <div class=\"loading-progress\" *ngIf=\"progress !== null && total !== null\">\r\n      <div class=\"progress-bar\">\r\n        <div class=\"progress-fill\" [style.width.%]=\"getProgressPercentage()\"></div>\r\n      </div>\r\n      <div class=\"progress-text\">\r\n        {{ progress }} / {{ total }}\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 9261:
/*!***********************************************************************************!*\
  !*** ./src/app/shared/components/search-bar/search-bar.component.html?ngResource ***!
  \***********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"search-bar\">\r\n  <i class=\"search-icon\">🔍</i>\r\n  <input\r\n    type=\"text\"\r\n    [formControl]=\"searchControl\"\r\n    [placeholder]=\"placeholder\"\r\n    (input)=\"onSearch()\"\r\n    class=\"search-input\"\r\n  />\r\n  <button class=\"clear-btn\" *ngIf=\"searchControl.value\" (click)=\"clear()\">\r\n    ✕\r\n  </button>\r\n</div>";

/***/ }),

/***/ 6371:
/*!*****************************************************************************!*\
  !*** ./src/app/shared/components/sidebar/sidebar.component.html?ngResource ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<aside class=\"sidebar\" [class.collapsed]=\"isCollapsed\">\r\n  <div class=\"sidebar-header\">\r\n    <button class=\"toggle-btn\" (click)=\"toggleSidebar()\">\r\n      <i class=\"icon-chevron\" [class.rotated]=\"isCollapsed\"></i>\r\n    </button>\r\n  </div>\r\n  \r\n  <nav class=\"sidebar-nav\">\r\n    <ul>\r\n      <ng-container *ngFor=\"let item of menuItems\">\r\n        <li *ngIf=\"hasAccess(item)\">\r\n          <a [routerLink]=\"item.path\" routerLinkActive=\"active\">\r\n            <span class=\"icon\">{{ item.icon }}</span>\r\n            <span class=\"label\" *ngIf=\"!isCollapsed\">{{ item.label }}</span>\r\n          </a>\r\n        </li>\r\n      </ng-container>\r\n    </ul>\r\n  </nav>\r\n</aside>";

/***/ }),

/***/ 3495:
/*!*************************************************************************!*\
  !*** ./src/app/shared/components/toast/toast.component.html?ngResource ***!
  \*************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"toast-container\" *ngIf=\"visible\">\r\n  <div class=\"toast\" [class]=\"message?.type\">\r\n    <span class=\"toast-icon\">\r\n      <span *ngIf=\"message?.type === 'success'\">✓</span>\r\n      <span *ngIf=\"message?.type === 'error'\">✗</span>\r\n      <span *ngIf=\"message?.type === 'warning'\">⚠</span>\r\n      <span *ngIf=\"message?.type === 'info'\">ℹ</span>\r\n    </span>\r\n    <span class=\"toast-message\">{{ message?.text }}</span>\r\n    <button class=\"toast-close\" (click)=\"close()\">×</button>\r\n  </div>\r\n</div>";

/***/ }),

/***/ 8457:
/*!***************************************************************************************!*\
  !*** ./src/app/shared/components/unauthorized/unauthorized.component.html?ngResource ***!
  \***************************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = "<div class=\"unauthorized-container\">\r\n  <div class=\"unauthorized-card\">\r\n    <div class=\"icon\">🔐</div>\r\n    <h1>Session expirée</h1>\r\n    <p>Votre session a expiré. Veuillez vous reconnecter pour continuer.</p>\r\n    <div class=\"actions\">\r\n      <button class=\"btn-primary\" (click)=\"goToLogin()\">\r\n        <i class=\"icon-login\"></i>\r\n        Se reconnecter\r\n      </button>\r\n    </div>\r\n  </div>\r\n</div>";

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(4429)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map