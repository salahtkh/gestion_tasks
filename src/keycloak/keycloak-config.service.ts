// import { Injectable } from '@nestjs/common';
// import { KeycloakConnectOptions, KeycloakConnectOptionsFactory, PolicyEnforcementMode, TokenValidation } from 'nest-keycloak-connect';

// @Injectable()
// export class KeycloakConfigService implements KeycloakConnectOptionsFactory {
//   createKeycloakConnectOptions(): KeycloakConnectOptions {
//     if (!process.env.KEYCLOAK_REALM) {
//       throw new Error('KEYCLOAK_REALM is not defined in .env');
//     }
//     if (!process.env.KEYCLOAK_URL) {
//       throw new Error('KEYCLOAK_URL is not defined in .env');
//     }
//     if (!process.env.KEYCLOAK_SECRET) {
//       throw new Error('KEYCLOAK_SECRET is not defined in .env');
//     }

//     return {
//       authServerUrl: process.env.KEYCLOAK_URL,
//       realm: process.env.KEYCLOAK_REALM,
//       clientId: process.env.KEYCLOAK_CLIENT || 'my-nestjs-app',
//       secret: process.env.KEYCLOAK_SECRET,
//       policyEnforcement: PolicyEnforcementMode.PERMISSIVE, // استعمل enum
//       tokenValidation: TokenValidation.ONLINE,             // استعمل enum
//     };
//   }
// }
