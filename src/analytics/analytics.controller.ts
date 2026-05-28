import { Controller, Get } from '@nestjs/common';

import { AnalyticsService } from './analytics.service';

@Controller('api/analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('overview')
  overview() {
    return this.analyticsService.getOverview();
  }

  @Get('load')
  load() {
    return this.analyticsService.getLoad();
  }
}
