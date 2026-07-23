import '../models/models.dart';

final List<Product> mockInventory = [
  Product(id: 'P001', name: 'Organic Bananas', category: 'Produce', price: 120, cost: 80, stock: 45, sku: 'PROD-BAN-001', image: ''),
  Product(id: 'P002', name: 'Whole Milk 1L', category: 'Dairy', price: 90, cost: 70, stock: 8, sku: 'DAI-MIL-002', image: ''),
  Product(id: 'P003', name: 'Brown Bread', category: 'Bakery', price: 65, cost: 40, stock: 15, sku: 'BAK-BRE-003', image: ''),
  Product(id: 'P004', name: 'Free Range Eggs (12)', category: 'Dairy', price: 210, cost: 160, stock: 30, sku: 'DAI-EGG-004', image: ''),
  Product(id: 'P005', name: 'Basmati Rice 5kg', category: 'Pantry', price: 850, cost: 650, stock: 2, sku: 'PAN-RIC-005', image: ''),
];

final List<SaleTransaction> mockSales = [
  SaleTransaction(id: 'TXN-001', date: '2026-05-18', time: '10:30 AM', customer: 'Walk-in', revenue: 450, profit: 120, paymentMethod: 'Cash', products: []),
  SaleTransaction(id: 'TXN-002', date: '2026-05-19', time: '14:15 PM', customer: 'John Doe', revenue: 1250, profit: 340, paymentMethod: 'Card', products: []),
];

final List<Offer> mockOffers = [
  Offer(id: '1', title: 'Buy 1 Get 1 Free on all Bakery items after 8 PM'),
  Offer(id: '2', title: '20% off on Organic Produce this weekend'),
  Offer(id: '3', title: 'Free Home Delivery on orders above Rs. 2000'),
];

final List<Staff> mockStaff = [
  Staff(id: 'EMP-001', name: 'Ramesh Maharjan', role: 'Store Manager', email: 'ramesh@easygrocer.com', shift: 'Morning', salary: 45000, cit: 4500, insurance: 1500, phone: '9841000001', address: 'Patan, Lalitpur', holidayLeave: 12),
  Staff(id: 'EMP-002', name: 'Sita Sharma', role: 'Cashier', email: 'sita@easygrocer.com', shift: 'Evening', salary: 25000, cit: 2500, insurance: 1000, phone: '9841000002', address: 'Baneshwor, Ktm', holidayLeave: 15),
];

final List<Delivery> mockDeliveries = [
  Delivery(id: 'DEL-001', orderId: 'TXN-999', customer: 'Alice Smith', address: '123 Main St, Ktm', distance: 3.5, fee: 120, status: 'Pending'),
];
