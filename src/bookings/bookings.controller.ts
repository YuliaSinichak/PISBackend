import { Controller, Get, Param } from '@nestjs/common';

import type { BookingRow } from '../types/database';
import { BookingsService } from './bookings.service';

@Controller('api/bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get(':reference')
  async byReference(
    @Param('reference') reference: string,
  ): Promise<{ booking: BookingRow }> {
    const booking = await this.bookingsService.getByReference(reference);
    return { booking };
  }
}
