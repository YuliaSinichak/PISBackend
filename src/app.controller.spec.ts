import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;
  const appServiceMock = {
    getOverview: jest.fn(() => ({
      name: 'Cloudline API',
      version: '0.1.0',
    })),
    getHealth: jest.fn(() => ({
      status: 'ok',
    })),
  };

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: AppService,
          useValue: appServiceMock,
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('api', () => {
    it('should return the project overview', () => {
      expect(appController.getOverview()).toEqual({
        name: 'Cloudline API',
        version: '0.1.0',
      });
    });

    it('should return the health payload', () => {
      expect(appController.getHealth()).toEqual({
        status: 'ok',
      });
    });
  });
});
