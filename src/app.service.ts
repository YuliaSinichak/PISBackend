import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { SupabaseService } from './supabase/supabase.service';

@Injectable()
export class AppService {
  constructor(
    private readonly configService: ConfigService,
    private readonly supabaseService: SupabaseService,
  ) {}

  getOverview() {
    return {
      name: 'Cloudline API',
      version: '0.2.0',
      message: 'NestJS API for the airline ticket reservation system.',
      frontendUrl:
        this.configService.get<string>('FRONTEND_URL') ??
        'http://localhost:3001',
      routes: [
        'GET /api',
        'GET /api/health',
        'GET /api/flights',
        'GET /api/flights/:id',
        'GET /api/bookings/:reference',
        'GET /api/analytics/overview',
        'GET /api/analytics/load',
        'GET /api/reports/sales',
      ],
      supabase: {
        configured: this.supabaseService.isConfigured(),
        projectUrl: this.supabaseService.getProjectUrl(),
      },
    };
  }

  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      services: {
        api: 'running',
        supabase: this.supabaseService.isConfigured()
          ? 'configured'
          : 'missing_env',
      },
    };
  }
}
