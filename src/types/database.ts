export type FlightStatus =
  | 'scheduled'
  | 'boarding'
  | 'departed'
  | 'arrived'
  | 'cancelled';

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'cancelled'
  | 'refunded'
  | 'refund_pending'
  | 'flight_cancelled'
  | 'completed';

export type CabinClass = 'economy' | 'business';

export type FlightRow = {
  id: string;
  flight_number: string;
  aircraft_id: string | null;
  origin_code: string;
  destination_code: string;
  departure_at: string;
  arrival_at: string;
  base_price: number;
  business_price: number;
  economy_capacity: number;
  business_capacity: number;
  status: FlightStatus;
  created_at: string;
  updated_at: string;
};

export type BookingRow = {
  id: string;
  reference: string;
  user_id: string;
  flight_id: string;
  status: BookingStatus;
  cabin: CabinClass;
  passenger_count: number;
  total_price: number;
  contact_email: string;
  contact_phone: string | null;
  created_at: string;
  updated_at: string;
  flight?: FlightRow | null;
  tickets?: TicketRow[];
  profile?: ProfileRow | null;
};

export type TicketRow = {
  id: string;
  booking_id: string;
  passenger_name: string;
  passport: string;
  seat_number: string | null;
  created_at: string;
};

export type ProfileRow = {
  id: string;
  full_name: string;
  role: 'passenger' | 'staff' | 'admin';
  phone: string | null;
  passport: string | null;
  created_at: string;
};

export type DailySalesRow = {
  day: string;
  bookings: number;
  revenue: number;
};

export type FlightLoadRow = {
  flight_id: string;
  flight_number: string;
  origin_code: string;
  destination_code: string;
  departure_at: string;
  economy_capacity: number;
  business_capacity: number;
  economy_taken: number;
  business_taken: number;
  revenue: number;
};
