import {
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';

import { SupabaseService } from '../supabase/supabase.service';
import type { FlightRow } from '../types/database';

export type FlightsQuery = {
  origin?: string;
  destination?: string;
  date?: string;
  limit?: number;
};

@Injectable()
export class FlightsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async listFlights(filter: FlightsQuery): Promise<FlightRow[]> {
    const client = this.supabaseService.getClient();
    if (!client) {
      throw new ServiceUnavailableException(
        'Supabase is not configured on the backend',
      );
    }

    const limit = Math.min(Math.max(Number(filter.limit ?? 50), 1), 100);

    let query = client
      .from('flights')
      .select('*')
      .eq('status', 'scheduled')
      .order('departure_at', { ascending: true })
      .limit(limit);

    if (filter.origin) {
      query = query.eq('origin_code', filter.origin.toUpperCase());
    }
    if (filter.destination) {
      query = query.eq('destination_code', filter.destination.toUpperCase());
    }
    if (filter.date) {
      query = query
        .gte('departure_at', `${filter.date}T00:00:00.000Z`)
        .lte('departure_at', `${filter.date}T23:59:59.999Z`);
    } else {
      query = query.gte('departure_at', new Date().toISOString());
    }

    const { data, error } = await query.returns<FlightRow[]>();
    if (error) {
      throw new ServiceUnavailableException(error.message);
    }
    return data ?? [];
  }

  async getFlight(id: string): Promise<FlightRow> {
    const client = this.supabaseService.getClient();
    if (!client) {
      throw new ServiceUnavailableException(
        'Supabase is not configured on the backend',
      );
    }

    const { data, error } = await client
      .from('flights')
      .select('*')
      .eq('id', id)
      .maybeSingle<FlightRow>();

    if (error) {
      throw new ServiceUnavailableException(error.message);
    }
    if (!data) {
      throw new NotFoundException(`Flight ${id} not found`);
    }

    return data;
  }
}
