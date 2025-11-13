// Fix: Defining the Client interface.

export enum PaymentStatus {
  Pending = 'Pending',
  Paid = 'Paid',
  PartiallyPaid = 'Partially Paid',
}

export enum BookingStatus {
  Inquiry = 'Inquiry',
  Booked = 'Booked',
  Completed = 'Completed',
  Cancelled = 'Cancelled',
}

export enum DeliveryItemStatus {
  Pending = 'Pending',
  InProgress = 'In Progress',
  Completed = 'Completed',
  Delivered = 'Delivered',
}

export interface DeliveryItem {
  name: string;
  status: DeliveryItemStatus;
}

export interface WeddingShoot {
  date: string;
  deliveryItems: DeliveryItem[];
}


export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  bookingLocation?: string;
  notes?: string;
  weddingDate: string;
  totalAmount: number;
  amountPaid: number;
  paymentStatus: PaymentStatus;
  bookingStatus: BookingStatus;
  bookingDate: string;
  mainWeddingDeliverables: DeliveryItem[];
  preWeddingShoot?: WeddingShoot;
  postWeddingShoot?: WeddingShoot;
}