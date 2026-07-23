import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'providers/global_provider.dart';
import 'screens/main_layout.dart';

void main() {
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => GlobalProvider()),
      ],
      child: const EasygrocerApp(),
    ),
  );
}

class EasygrocerApp extends StatelessWidget {
  const EasygrocerApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Easygrocer',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF0F172A),
        primaryColor: const Color(0xFF8B5CF6),
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFF8B5CF6),
          secondary: Color(0xFF3B82F6),
        ),
        useMaterial3: true,
      ),
      home: const MainLayout(),
    );
  }
}
