
import { User, Draw, Coupon, GoldenWarranty, GroupRaffle, StarPackage, MerchantOffer, PointRecord } from './types';

const INITIAL_USERS: User[] = [
  { id: 'admin_1', name: 'Alaa Admin', email: 'ala@gmail.com', password: '@@@123@@@', role: 'ADMIN', created_at: new Date().toISOString() },
  { 
    id: 'merchant_1', 
    name: 'Mega Store', 
    email: 'ala1@gmail.com', 
    password: '@@@123@@@', 
    role: 'MERCHANT', 
    merchant_type: 'SUBSCRIBER', 
    package_id: 'p2', 
    company_activity: 'Electronics', 
    stars_balance: 5000,
    merchant_logo: 'https://ui-avatars.com/api/?name=Mega+Store&background=f97316&color=fff', 
    created_at: new Date().toISOString(),
    location: { lat: 25.2048, lng: 55.2708 } // Dubai
  },
  { 
    id: 'merchant_2', 
    name: 'Fashion Hub', 
    email: 'fashion@wiiiin.com', 
    role: 'MERCHANT', 
    merchant_type: 'PARTNER', 
    company_activity: 'Clothing', 
    merchant_logo: 'https://ui-avatars.com/api/?name=Fashion+Hub&background=ec4899&color=fff',
    created_at: new Date().toISOString(),
    location: { lat: 25.1972, lng: 55.2744 }
  },
  { 
    id: 'customer_1', 
    name: 'Alaa Customer', 
    email: 'ala2@gmail.com', 
    password: '@@@123@@@', 
    role: 'CUSTOMER', 
    qr_code: 'CUST-1-WIN', 
    stars_balance: 1540,
    nationality: 'Emirati',
    birthday: '1995-05-20',
    address: 'Dubai, Business Bay',
    preferred_currency: 'AED', 
    created_at: new Date().toISOString() 
  }
];

const INITIAL_COUPONS: Coupon[] = [
  { id: 'c1', merchant_id: 'merchant_1', merchant_name: 'Mega Store', customer_id: 'customer_1', customer_name: 'Alaa', customer_qr: 'CUST-1-WIN', value: 500, currency: 'AED', exchange_rate: 1, created_at: new Date().toISOString(), ticket_no: '884210', status: 'ACTIVE' },
  { id: 'c2', merchant_id: 'merchant_2', merchant_name: 'Fashion Hub', customer_id: 'customer_1', customer_name: 'Alaa', customer_qr: 'CUST-1-WIN', value: 120, currency: 'AED', exchange_rate: 1, created_at: new Date(Date.now() - 86400000).toISOString(), ticket_no: '112045', status: 'EXPIRED' }
];

class MockDB {
  private getStorage<T>(key: string, initial: T[]): T[] {
    const data = localStorage.getItem(`wiiiin_${key}`);
    return data ? JSON.parse(data) : initial;
  }

  private setStorage<T>(key: string, data: T[]): void {
    localStorage.setItem(`wiiiin_${key}`, JSON.stringify(data));
  }

  // User methods
  getUsers = () => this.getStorage<User>('users', INITIAL_USERS);
  getUserByEmail = (email: string) => this.getUsers().find(u => u.email === email);
  updateUser = (u: User) => this.setStorage('users', this.getUsers().map(user => user.id === u.id ? u : user));

  // Coupon methods
  getCoupons = () => this.getStorage<Coupon>('coupons', INITIAL_COUPONS);
  addCoupon = (c: Coupon) => this.setStorage('coupons', [...this.getCoupons(), c]);
  getCouponsForCustomer = (cid: string) => this.getCoupons().filter(c => c.customer_id === cid);
  getCouponsForMerchant = (mid: string) => this.getCoupons().filter(c => c.merchant_id === mid);
  
  // Point Record methods
  getPointRecords = () => this.getStorage<PointRecord>('points', []);
  addPointRecord = (p: PointRecord) => this.setStorage('points', [...this.getPointRecords(), p]);
  getPointsByCustomer = (id: string) => this.getPointRecords().filter(p => p.customer_id === id);
  getPointsByMerchant = (mid: string) => this.getPointRecords().filter(p => p.merchant_id === mid);

  // Warranty methods
  getWarranties = () => this.getStorage<GoldenWarranty>('warranties', []);
  addWarranty = (w: GoldenWarranty) => this.setStorage('warranties', [...this.getWarranties(), w]);
  getWarrantiesByCustomer = (cid: string) => this.getWarranties().filter(w => w.customer_id === cid);
  getWarrantiesByMerchant = (mid: string) => this.getWarranties().filter(w => w.merchant_id === mid);

  // Group Raffle methods
  getGroupRaffles = () => this.getStorage<GroupRaffle>('group_raffles', []);
  addGroupRaffle = (r: GroupRaffle) => this.setStorage('group_raffles', [...this.getGroupRaffles(), r]);

  // Offer methods
  getMerchantOffers = (mid?: string) => {
    const all = this.getStorage<MerchantOffer>('offers', []);
    return mid ? all.filter(o => o.merchant_id === mid) : all;
  };
  addOffer = (o: MerchantOffer) => this.setStorage('offers', [...this.getMerchantOffers(), o]);
  toggleOffer = (oid: string) => {
    const all = this.getMerchantOffers();
    this.setStorage('offers', all.map(o => o.id === oid ? { ...o, is_active: !o.is_active } : o));
  };

  // Other methods
  getStarPackages = (): StarPackage[] => [
    { id: 'p1', name: 'Starter Star Pack', stars_count: 500, price: 25 },
    { id: 'p2', name: 'Business Star Pack', stars_count: 2500, price: 100 },
    { id: 'p3', name: 'Enterprise Star Pack', stars_count: 10000, price: 350 }
  ];
  getPackages = () => [];
  syncPendingActions = async () => true;
}

export const db = new MockDB();
