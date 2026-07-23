class Product {
  final String id;
  final String name;
  final String category;
  final double price;
  final double cost;
  int stock;
  final String sku;
  final String image;

  Product({
    required this.id,
    required this.name,
    required this.category,
    required this.price,
    required this.cost,
    required this.stock,
    required this.sku,
    required this.image,
  });
}

class SaleTransaction {
  final String id;
  final String date;
  final String time;
  final String customer;
  final double revenue;
  final double profit;
  final String paymentMethod;
  final List<CartItem> products;

  SaleTransaction({
    required this.id,
    required this.date,
    required this.time,
    required this.customer,
    required this.revenue,
    required this.profit,
    required this.paymentMethod,
    required this.products,
  });
}

class CartItem {
  final Product product;
  int qty;

  CartItem({required this.product, required this.qty});
}

class Staff {
  final String id;
  final String name;
  final String role;
  final String email;
  final String shift;
  final double salary;
  final double cit;
  final double insurance;
  final String phone;
  final String address;
  final int holidayLeave;

  Staff({
    required this.id,
    required this.name,
    required this.role,
    required this.email,
    required this.shift,
    required this.salary,
    required this.cit,
    required this.insurance,
    required this.phone,
    required this.address,
    required this.holidayLeave,
  });
}

class Delivery {
  final String id;
  final String orderId;
  final String customer;
  final String address;
  final double distance;
  final double fee;
  String status;

  Delivery({
    required this.id,
    required this.orderId,
    required this.customer,
    required this.address,
    required this.distance,
    required this.fee,
    required this.status,
  });
}

class Offer {
  final String id;
  final String title;

  Offer({required this.id, required this.title});
}
