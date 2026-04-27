export const environment = {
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