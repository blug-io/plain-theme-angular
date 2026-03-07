import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { BlugApiService } from './blug-api.service';

describe('BlugApiService', () => {
  let service: BlugApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [BlugApiService, provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(BlugApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('requests the article list endpoint', () => {
    service.listArticles(2).subscribe();

    const req = httpMock.expectOne('/api/articles?page=2');
    expect(req.request.method).toBe('GET');
    req.flush({ count: 0, next: null, previous: null, results: [] });
  });

  it('requests article detail by id', () => {
    service.getArticle('abc-123').subscribe();

    const req = httpMock.expectOne('/api/articles/abc-123');
    expect(req.request.method).toBe('GET');
    req.flush({
      uuid: 'abc-123',
      title: 'Test',
      subtitle: 'Subtitle',
      slug: 'test',
      status: 'published',
      visibility: 'public',
      published_date: '2026-03-07T00:00:00Z',
      view_count: 0,
    });
  });
});
