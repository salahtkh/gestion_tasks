// import { Module } from '@nestjs/common';
// import { KeycloakConnectModule, AuthGuard, ResourceGuard, RoleGuard } from 'nest-keycloak-connect';
// import { APP_GUARD } from '@nestjs/core';
// import { KeycloakConfigService } from './keycloak-config.service';
// import { ConfigModule } from '@nestjs/config';

// @Module({
//   imports: [
//     ConfigModule,
//     KeycloakConnectModule.registerAsync({
//       useClass: KeycloakConfigService,
//       imports: [ConfigModule],
//     }),
//   ],
//   providers: [
//     KeycloakConfigService,
//     { provide: APP_GUARD, useClass: AuthGuard },
//     { provide: APP_GUARD, useClass: ResourceGuard },
//     { provide: APP_GUARD, useClass: RoleGuard },
//   ],
//   exports: [KeycloakConnectModule],
// })
// export class KeycloakModule {}
