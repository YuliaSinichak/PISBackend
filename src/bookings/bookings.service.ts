import {
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';

import { SupabaseService } from '../supabase/supabase.service';
import type { BookingRow } from '../types/database';

@Injectable()
export class BookingsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async getByReference(reference: string): Promise<BookingRow> {
    const client = this.supabaseService.getClient();
    if (!client) {
      throw new ServiceUnavailableException(
        'Supabase is not configured on the backend',
      );
    }

    const { data, error } = await client
      .from('bookings')
      .select('*, flight:flights(*), tickets(*), profile:profiles(*)')
      .eq('reference', reference.toUpperCase())
      .maybeSingle<BookingRow>();

    if (error) {
      throw new ServiceUnavailableException(error.message);
    }
    if (!data) {
      throw new NotFoundException(`Booking ${reference} not found`);
    }
    return data;
  }
}
