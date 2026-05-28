import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

type OverviewResponse = {
  name: string;
  routes: string[];
};

type HealthResponse = {
  status: string;
  services: {
    api: string;
  };
};

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/api (GET)', () => {
    return request(app.getHttpServer())
      .get('/api')
      .expect(200)
      .expect(({ body }: { body: OverviewResponse }) => {
        expect(body.name).toBe('Cloudline API');
        expect(body.routes).toContain('GET /api/health');
      });
  });

  it('/api/health (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/health')
      .expect(200)
      .expect(({ body }: { body: HealthResponse }) => {
        expect(body.status).toBe('ok');
        expect(body.services.api).toBe('running');
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
