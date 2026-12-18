import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Bookings (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('POST /bookings creates a booking', async () => {
    const res = await request(app.getHttpServer())
      .post('/bookings')
      .send({ customerName: 'Nimal', startsAt: '2027-01-10T09:00:00Z' })
      .expect(201);
    expect(res.body.status).toBe('confirmed');
  });

  it('POST /bookings rejects an invalid date', async () => {
    await request(app.getHttpServer())
      .post('/bookings')
      .send({ customerName: 'Nimal', startsAt: 'tomorrow' })
      .expect(400);
  });

  it('PATCH /bookings/:id changes the start time', async () => {
    const created = await request(app.getHttpServer())
      .post('/bookings')
      .send({ customerName: 'Nimal', startsAt: '2027-01-10T09:00:00Z' });
    const res = await request(app.getHttpServer())
      .patch(`/bookings/${created.body.id}`)
      .send({ startsAt: '2027-01-11T10:00:00Z' })
      .expect(200);
    expect(res.body.startsAt).toBe('2027-01-11T10:00:00Z');
  });

  it('GET /bookings/:id returns 404 for an unknown booking', async () => {
    await request(app.getHttpServer()).get('/bookings/missing').expect(404);
  });

  it('DELETE /bookings/:id cancels a booking and keeps its history', async () => {
    const created = await request(app.getHttpServer())
      .post('/bookings')
      .send({ customerName: 'Nimal', startsAt: '2027-01-10T09:00:00Z' });
    const res = await request(app.getHttpServer()).delete(`/bookings/${created.body.id}`).expect(200);
    expect(res.body.status).toBe('cancelled');
    const after = await request(app.getHttpServer()).get(`/bookings/${created.body.id}`).expect(200);
    expect(after.body.status).toBe('cancelled');
  });

  it('DELETE /bookings/:id returns 404 for an unknown booking', async () => {
    await request(app.getHttpServer())
      .delete('/bookings/3f2b8c1e-9a4d-4c7e-8b1a-2d5e6f7a8b9c')
      .expect(404);
  });

  it('DELETE /bookings/:id returns 400 for a malformed id', async () => {
    await request(app.getHttpServer()).delete('/bookings/not-a-uuid').expect(400);
  });
});
