// src/environments/environment.docker.ts
export const environment = {
  production: true,
  
  apiUrl: '/api',
  keycloakUrl: 'http://keycloak:8080',
  
  keycloakRealm: 'master',
  keycloakClientId: 'family-tracker-app',
  keycloak: {
    url: 'http://localhost:8081',
    realm: 'master',
    clientId: 'family-tracker-app',
    redirectUri: 'http://localhost:4200/auth/callback'
  },
  
  wsUrl: 'ws://localhost/ws'
};