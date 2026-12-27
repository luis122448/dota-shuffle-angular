import { Provider, signal } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { SharedModule } from '@shared/shared.module';
import { DotaShuffleModule } from '@dota-shuffle/dota-shuffle.module';
import { WebSocketService } from '@dota-shuffle/service/web-socket.service';

/** Modules that declare every component, plus test doubles for HTTP and routing. */
export const TEST_IMPORTS = [
  SharedModule,
  DotaShuffleModule,
  RouterTestingModule,
  HttpClientTestingModule,
];

/** Stubs for dialogs and the metrics WebSocket, so specs never open real connections. */
export const TEST_PROVIDERS: Provider[] = [
  { provide: DialogRef, useValue: { close: () => {} } },
  {
    provide: DIALOG_DATA,
    useValue: { id: 1, name: 'Player', mmr: 1000, status: 1, message: '' },
  },
  {
    provide: WebSocketService,
    useValue: {
      connect: () => {},
      disconnect: () => {},
      metrics: signal({ status: 0, message: '', list: [] }),
    },
  },
];
