import { Controller, Get, Param, Query } from '@nestjs/common';

import type { FlightRow } from '../types/database';
import { FlightsService } from './flights.service';

@Controller('api/flights')
export class FlightsController {
  constructor(private readonly flightsService: FlightsService) {}

  @Get()
  async list(
    @Query('origin') origin?: string,
    @Query('destination') destination?: string,
    @Query('date') date?: string,
    @Query('limit') limit?: string,
  ): Promise<{ flights: FlightRow[]; total: number }> {
    const flights = await this.flightsService.listFlights({
      origin,
      destination,
      date,
      limit: limit ? Number(limit) : undefined,
    });
    return { flights, total: flights.length };
  }

  @Get(':id')
  async details(@Param('id') id: string): Promise<{ flight: FlightRow }> {
    const flight = await this.flightsService.getFlight(id);
    return { flight };
  }
}
