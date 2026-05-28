import { BadRequestException, Controller, Get, Query } from '@nestjs/common';

import { ReportsService } from './reports.service';

function isValidDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

@Controller('api/reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('sales')
  async sales(@Query('from') from?: string, @Query('to') to?: string) {
    const today = new Date().toISOString().slice(0, 10);
    const fromDate =
      from && isValidDate(from)
        ? from
        : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
            .toISOString()
            .slice(0, 10);
    const toDate = to && isValidDate(to) ? to : today;

    if (fromDate > toDate) {
      throw new BadRequestException('"from" must be earlier than "to"');
    }

    return this.reportsService.salesReport(fromDate, toDate);
  }
}
