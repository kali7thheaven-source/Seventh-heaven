import { Client, PaymentStatus, BookingStatus, DeliveryItemStatus } from './types';

export const initialClients: Client[] = [
  {
    id: '1',
    name: 'Aarav & Priya Sharma',
    email: 'aarav.priya@example.com',
    phone: '9876543210',
    address: '123, Rose Villa, Mumbai',
    bookingLocation: 'Taj Lands End, Mumbai',
    weddingDate: '2024-12-15T00:00:00.000Z',
    totalAmount: 250000,
    amountPaid: 100000,
    paymentStatus: PaymentStatus.PartiallyPaid,
    notes: 'Wants a cinematic highlight reel. Prefers candid shots.',
    bookingStatus: BookingStatus.Booked,
    bookingDate: '2024-01-20T00:00:00.000Z',
    mainWeddingDeliverables: [
      { name: 'Wedding Album', status: DeliveryItemStatus.Pending },
      { name: 'Traditional Video', status: DeliveryItemStatus.Pending },
      { name: 'Candid Video', status: DeliveryItemStatus.InProgress },
      { name: 'Frames', status: DeliveryItemStatus.Pending },
    ],
    preWeddingShoot: {
      date: '2024-11-01T00:00:00.000Z',
      deliveryItems: [
        { name: 'Pre-Wedding Album', status: DeliveryItemStatus.Completed },
        { name: 'Candid Video', status: DeliveryItemStatus.Delivered },
      ],
    },
  },
  {
    id: '2',
    name: 'Vikram & Ananya Singh',
    email: 'vikram.ananya@example.com',
    phone: '8765432109',
    address: '456, Lakeview Apartments, Bangalore',
    bookingLocation: 'The Leela Palace, Bangalore',
    weddingDate: '2025-02-10T00:00:00.000Z',
    totalAmount: 350000,
    amountPaid: 350000,
    paymentStatus: PaymentStatus.Paid,
    bookingStatus: BookingStatus.Completed,
    bookingDate: '2024-03-10T00:00:00.000Z',
    mainWeddingDeliverables: [
      { name: 'Wedding Album', status: DeliveryItemStatus.Delivered },
      { name: 'Traditional Video', status: DeliveryItemStatus.Delivered },
      { name: 'Candid Video', status: DeliveryItemStatus.Delivered },
      { name: 'Frames', status: DeliveryItemStatus.Delivered },
    ],
    postWeddingShoot: {
        date: '2025-03-15T00:00:00.000Z',
        deliveryItems: [
          { name: 'Post-Wedding Album', status: DeliveryItemStatus.Delivered },
          { name: 'Candid Video', status: DeliveryItemStatus.Delivered },
        ],
    }
  },
  {
    id: '3',
    name: 'Rohan & Meera Reddy',
    email: 'rohan.meera@example.com',
    phone: '7654321098',
    address: '789, Green Meadows, Hyderabad',
    bookingLocation: 'Falaknuma Palace, Hyderabad',
    weddingDate: '2024-09-22T00:00:00.000Z',
    totalAmount: 180000,
    amountPaid: 0,
    paymentStatus: PaymentStatus.Pending,
    bookingStatus: BookingStatus.Inquiry,
    bookingDate: '2024-05-01T00:00:00.000Z',
    mainWeddingDeliverables: [
      { name: 'Wedding Album', status: DeliveryItemStatus.Pending },
      { name: 'Traditional Video', status: DeliveryItemStatus.Pending },
      { name: 'Candid Video', status: DeliveryItemStatus.Pending },
      { name: 'Frames', status: DeliveryItemStatus.Pending },
    ],
  },
];