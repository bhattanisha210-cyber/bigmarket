import 'package:flutter/material.dart';
import '../models/models.dart';
import '../utils/mock_data.dart';
import 'package:intl/intl.dart';

class GlobalProvider with ChangeNotifier {
  List<Product> inventory = List.from(mockInventory);
  List<SaleTransaction> salesHistory = List.from(mockSales);
  List<Offer> activeOffers = List.from(mockOffers);
  List<Staff> staffList = List.from(mockStaff);
  List<Delivery> deliveries = List.from(mockDeliveries);

  // Cart
  List<CartItem> cart = [];
  double discount = 0;
  bool isHomeDelivery = false;
  double deliveryDistance = 0;
  String deliveryAddress = '';
  String deliveryCustomer = '';
  String deliveryPhone = '';
  
  double get cartTotal => cart.fold(0, (sum, item) => sum + (item.product.price * item.qty));
  double get cartCost => cart.fold(0, (sum, item) => sum + (item.product.cost * item.qty));
  double get deliveryFee => isHomeDelivery ? 50 + (20 * deliveryDistance) : 0;
  double get grandTotal => cartTotal - discount + deliveryFee;
  double get currentProfit => grandTotal - cartCost - deliveryFee;

  void addToCart(Product product) {
    var existing = cart.where((item) => item.product.id == product.id).toList();
    if (existing.isNotEmpty) {
      if (product.stock > existing[0].qty) {
        existing[0].qty++;
      }
    } else {
      if (product.stock > 0) {
        cart.add(CartItem(product: product, qty: 1));
      }
    }
    notifyListeners();
  }

  void processCheckout(String paymentMethod) {
    if (cart.isEmpty) return;
    
    String txnId = 'TXN-${DateTime.now().millisecondsSinceEpoch.toString().substring(5)}';
    String date = DateFormat('yyyy-MM-dd').format(DateTime.now());
    String time = DateFormat('hh:mm a').format(DateTime.now());

    salesHistory.insert(0, SaleTransaction(
      id: txnId,
      date: date,
      time: time,
      customer: isHomeDelivery ? deliveryCustomer : 'Walk-in',
      revenue: grandTotal,
      profit: currentProfit,
      paymentMethod: paymentMethod,
      products: List.from(cart),
    ));

    // Reduce stock
    for (var item in cart) {
      var prod = inventory.firstWhere((p) => p.id == item.product.id);
      prod.stock -= item.qty;
    }

    if (isHomeDelivery) {
      deliveries.insert(0, Delivery(
        id: 'DEL-${DateTime.now().millisecondsSinceEpoch.toString().substring(5)}',
        orderId: txnId,
        customer: deliveryCustomer,
        address: deliveryAddress,
        distance: deliveryDistance,
        fee: deliveryFee,
        status: 'Pending'
      ));
    }

    // Reset Cart
    cart.clear();
    discount = 0;
    isHomeDelivery = false;
    notifyListeners();
  }
}
