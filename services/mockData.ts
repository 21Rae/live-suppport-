import { Order, Appointment } from '../types';

export const PRODUCTS = [
  { 
    id: 1, 
    name: 'Aura Wireless Pro', 
    price: 299, 
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' 
  },
  { 
    id: 2, 
    name: 'Horizon Smart Watch', 
    price: 199, 
    category: 'Wearables',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80' 
  },
  { 
    id: 3, 
    name: 'ErgoMaster Chair', 
    price: 499, 
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500&q=80' 
  },
  { 
    id: 4, 
    name: 'Tactile Mech Key', 
    price: 159, 
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b91a45e?w=500&q=80' 
  },
  { 
    id: 5, 
    name: 'Sonic Noise-Cancel Buds', 
    price: 129, 
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80' 
  },
  { 
    id: 6, 
    name: 'UltraView Monitor', 
    price: 349, 
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80' 
  },
  { 
    id: 7, 
    name: 'Lumina Desk Lamp', 
    price: 89, 
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1534073828943-f801091a7d58?w=500&q=80' 
  },
  { 
    id: 8, 
    name: 'Alloy Laptop Stand', 
    price: 49, 
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&q=80' 
  },
  {
    id: 9,
    name: 'Stream Deck Mini',
    price: 149,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&q=80'
  },
  {
    id: 10,
    name: 'Pro Webcam 4K',
    price: 199,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1596742578443-7682af525120?w=500&q=80'
  },
  {
    id: 11,
    name: 'Smart Light Strip',
    price: 59,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500&q=80'
  },
  {
    id: 12,
    name: 'Travel Tech Pouch',
    price: 35,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80'
  }
];

export const ORDERS: Order[] = [
  {
    id: 'ORD-12345',
    status: 'shipped',
    items: ['Wireless Headphones', 'USB-C Cable'],
    estimatedDelivery: '2023-10-25',
  },
  {
    id: 'ORD-67890',
    status: 'processing',
    items: ['Ergonomic Chair'],
    estimatedDelivery: '2023-11-01',
  },
  {
    id: 'ORD-11223',
    status: 'delivered',
    items: ['Mechanical Keyboard'],
    estimatedDelivery: '2023-10-15',
  },
  {
    id: 'ORD-99887',
    status: 'delivered',
    items: ['Smart Watch', 'Screen Protector'],
    estimatedDelivery: '2023-09-20',
  },
  {
    id: 'ORD-55443',
    status: 'cancelled',
    items: ['Gaming Mouse'],
    estimatedDelivery: 'N/A',
  },
  {
    id: 'ORD-77665',
    status: 'processing',
    items: ['Monitor Stand', 'HDMI Cable'],
    estimatedDelivery: '2023-11-03',
  },
  {
    id: 'ORD-33221',
    status: 'shipped',
    items: ['Webcam 4K'],
    estimatedDelivery: '2023-10-28',
  }
];

export const APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-100',
    type: 'Dental Checkup',
    date: '2023-10-27T14:00:00',
    doctor: 'Dr. Smith',
    location: 'Downtown Clinic',
  },
  {
    id: 'APT-200',
    type: 'Physical Therapy',
    date: '2023-11-05T09:30:00',
    doctor: 'Dr. Jones',
    location: 'Westside Medical Center',
  }
];

export const getOrderStatus = (orderId: string): Order | undefined => {
  // Normalize input for easier matching in demo
  const normalizedId = orderId.toUpperCase().replace(/\s/g, '');
  return ORDERS.find(o => o.id === normalizedId || normalizedId.includes(o.id));
};

export const getAppointment = (dateOrId: string): Appointment | undefined => {
  return APPOINTMENTS.find(a => 
    a.id.includes(dateOrId) || a.date.includes(dateOrId)
  );
};

export const getAllOrders = () => ORDERS;
export const getAllAppointments = () => APPOINTMENTS;