import { Injectable, ServiceUnavailableException } from '@nestjs/common';

import { SupabaseService } from '../supabase/supabase.service';
import type { DailySalesRow, FlightLoadRow } from '../types/database';

@Injectable()
export class ReportsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async salesReport(from: string, to: string) {
    const client = this.supabaseService.getClient();
    if (!client) {
      throw new ServiceUnavailableException(
        'Supabase is not configured on the backend',
      );
    }

    const [salesResponse, loadResponse] = await Promise.all([
      client
        .from('daily_sales')
        .select('*')
        .gte('day', from)
        .lte('day', to)
        .order('day')
        .returns<DailySalesRow[]>(),
      client
        .from('flight_load_summary')
        .select('*')
        .gte('departure_at', `${from}T00:00:00.000Z`)
        .lte('departure_at', `${to}T23:59:59.999Z`)
        .order('departure_at')
        .returns<FlightLoadRow[]>(),
    ]);

    if (salesResponse.error) {
      throw new ServiceUnavailableException(salesResponse.error.message);
    }
    if (loadResponse.error) {
      throw new ServiceUnavailableException(loadResponse.error.message);
    }

    const sales: DailySalesRow[] = salesResponse.data ?? [];
    const load: FlightLoadRow[] = loadResponse.data ?? [];
    const totalRevenue = sales.reduce(
      (acc, row) => acc + Number(row.revenue),
      0,
    );
    const totalBookings = sales.reduce(
      (acc, row) => acc + Number(row.bookings),
      0,
    );

    return {
      from,
      to,
      totals: {
        revenue: totalRevenue,
        bookings: totalBookings,
        flights: load.length,
      },
      dailySales: sales,
      flightLoad: load,
      generatedAt: new Date().toISOString(),
    };
  }
}
