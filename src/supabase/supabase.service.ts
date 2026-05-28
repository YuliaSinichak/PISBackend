import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SupabaseClient, createClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
  private client: SupabaseClient | null = null;

  constructor(private readonly configService: ConfigService) {}

  isConfigured() {
    const url = this.configService.get<string>('SUPABASE_URL');
    const key =
      this.configService.get<string>('SUPABASE_SERVICE_ROLE_KEY') ??
      this.configService.get<string>('SUPABASE_ANON_KEY');

    return Boolean(url && key);
  }

  getProjectUrl() {
    return this.configService.get<string>('SUPABASE_URL') ?? null;
  }

  getClient() {
    if (!this.isConfigured()) {
      return null;
    }

    if (!this.client) {
      const url = this.configService.get<string>('SUPABASE_URL');
      const key =
        this.configService.get<string>('SUPABASE_SERVICE_ROLE_KEY') ??
        this.configService.get<string>('SUPABASE_ANON_KEY');

      if (!url || !key) {
        return null;
      }

      this.client = createClient(url, key, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      });
    }

    return this.client;
  }
}
