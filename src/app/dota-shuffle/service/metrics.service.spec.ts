import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';

import { MetricsService } from './metrics.service';

describe('MetricsService', () => {
  let service: MetricsService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(MetricsService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should PATCH the metric value', () => {
    service.patchMetrics(2, 5).subscribe();
    const req = http.expectOne(`${service.API_URL}/metrics`);
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual({ id: 2, project_id: 1, value_integer: 5 });
    req.flush({});
  });
});
