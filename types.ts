
export type UserRole = 'CUSTOMER' | 'MERCHANT' | 'ADMIN';
export type MerchantType = 'SUBSCRIBER' | 'PARTNER';

export interface MerchantOffer {
  id: string;
  merchant_id: string;
  category: string;
  discount_percentage: number;
  description: string;
  is_active: boolean;
  created_at: string;
}

export interface StarPackage {
  id: string;
  name: string;
  price: number;
  stars_count: number;
  bonus_desc?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  phone?: string;
  qr_code?: string;
  is_blocked?: boolean;
  avatar?: string;
  birthday?: string;
  nationality?: string;
  address?: string;
  preferred_currency?: string;
  merchant_logo?: string;
  merchant_type?: MerchantType;
  package_id?: string;
  points_balance?: number;
  stars_balance?: number;
  created_at?: string;
  company_activity?: string;
  agent_code?: string;
  commission_rate?: number;
  location?: { lat: number; lng: number };
}

export interface GroupRaffle {
  id: string;
  title: string;
  prize_name: string;
  image_url: string;
  target_merchants: number;
  joined_merchants: string[];
  status: 'PENDING' | 'LIVE' | 'ENDED';
  description: string;
  created_at: string;
}

export interface GoldenWarranty {
  id: string;
  merchant_id: string;
  merchant_name: string;
  customer_id: string;
  product_name: string;
  serial_number: string;
  invoice_image?: string;
  expiry_date: string;
  status: 'ACTIVE' | 'EXPIRED' | 'CLAIMED';
  created_at: string;
}

export interface PointRecord {
  id: string;
  merchant_id: string;
  merchant_name: string;
  customer_id: string;
  points: number;
  value_spent: number;
  created_at: string;
}

export interface Coupon {
  id: string;
  merchant_id: string;
  merchant_name: string;
  merchant_logo?: string;
  customer_id: string;
  customer_name: string;
  customer_qr: string;
  value: number;
  currency: string;
  exchange_rate: number;
  created_at: string;
  ticket_no: string;
  status: 'ACTIVE' | 'EXPIRED' | 'WINNER';
}

export interface Draw {
  id: string;
  merchant_id: string;
  merchant_name: string;
  title: string;
  start_at: string;
  end_at: string;
  prize_type: string;
  prize_count: number;
  is_active: boolean;
  is_premium?: boolean;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  is_active: boolean;
  created_at: string;
}

export interface SalesRecord {
  id: string;
  agent_id: string;
  merchant_id: string;
  amount: number;
  commission: number;
  created_at: string;
}

export interface MerchantPackage {
  id: string;
  name: string;
  price: number;
  benefits: string[];
}
