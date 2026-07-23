import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'dashboard_screen.dart';
import 'billing_screen.dart';
import 'inventory_screen.dart';
import 'delivery_screen.dart';
import 'admin_screen.dart';

class MainLayout extends StatefulWidget {
  const MainLayout({Key? key}) : super(key: key);

  @override
  State<MainLayout> createState() => _MainLayoutState();
}

class _MainLayoutState extends State<MainLayout> {
  int _currentIndex = 0;

  final List<Widget> _screens = [
    const DashboardScreen(),
    const BillingScreen(),
    const InventoryScreen(),
    const DeliveryScreen(),
    const AdminScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _screens[_currentIndex],
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _currentIndex,
        onTap: (index) => setState(() => _currentIndex = index),
        type: BottomNavigationBarType.fixed,
        backgroundColor: const Color(0xFF1E293B),
        selectedItemColor: const Color(0xFF8B5CF6),
        unselectedItemColor: Colors.white54,
        items: const [
          BottomNavigationBarItem(icon: Icon(LucideIcons.layoutDashboard), label: 'Dashboard'),
          BottomNavigationBarItem(icon: Icon(LucideIcons.shoppingCart), label: 'POS'),
          BottomNavigationBarItem(icon: Icon(LucideIcons.package), label: 'Inventory'),
          BottomNavigationBarItem(icon: Icon(LucideIcons.truck), label: 'Delivery'),
          BottomNavigationBarItem(icon: Icon(LucideIcons.users), label: 'Admin'),
        ],
      ),
    );
  }
}
