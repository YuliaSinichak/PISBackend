import { Injectable, ServiceUnavailableException } from '@nestjs/common';

import { SupabaseService } from '../supabase/supabase.service';
import type { DailySalesRow, FlightLoadRow } from '../types/database';

@Injectable()
export class AnalyticsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  private getClientOrFail() {
    const client = this.supabaseService.getClient();
    if (!client) {
      throw new ServiceUnavailableException(
        'Supabase is not configured on the backend',
      );
    }
    return client;
  }

  async getOverview() {
    const client = this.getClientOrFail();
    const sinceDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);

    const { data, error } = await client
      .from('daily_sales')
      .select('*')
      .gte('day', sinceDate)
      .order('day')
      .returns<DailySalesRow[]>();

    if (error) {
      throw new ServiceUnavailableException(error.message);
    }

    const rows: DailySalesRow[] = data ?? [];
    const totalRevenue = rows.reduce(
      (acc, item) => acc + Number(item.revenue),
      0,
    );
    const totalBookings = rows.reduce(
      (acc, item) => acc + Number(item.bookings),
      0,
    );
    return {
      sinceDate,
      totalRevenue,
      totalBookings,
      series: rows,
    };
  }

  async getLoad(): Promise<{ flights: FlightLoadRow[] }> {
    const client = this.getClientOrFail();
    const { data, error } = await client
      .from('flight_load_summary')
      .select('*')
      .order('departure_at')
      .limit(20)
      .returns<FlightLoadRow[]>();

    if (error) {
      throw new ServiceUnavailableException(error.message);
    }

    return { flights: data ?? [] };
  }
}
