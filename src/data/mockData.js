export const salesData = [
  { name: 'Sun', revenue: 45000, profit: 12000 },
  { name: 'Mon', revenue: 32000, profit: 8500 },
  { name: 'Tue', revenue: 58000, profit: 15400 },
  { name: 'Wed', revenue: 41000, profit: 11000 },
  { name: 'Thu', revenue: 39000, profit: 10500 },
  { name: 'Fri', revenue: 75000, profit: 21000 },
  { name: 'Sat', revenue: 89000, profit: 25000 },
];

export const inventoryData = [
  // Grains, Cereals, and Pulses
  { id: 'GRN-001', name: 'Basmati Rice - 1kg', category: 'Grains & Pulses', stock: 50, price: 200, status: 'in-stock' },
  { id: 'GRN-002', name: 'Mansuli/Jeera Masino Rice - 25kg', category: 'Grains & Pulses', stock: 15, price: 2050, status: 'in-stock' },
  { id: 'GRN-003', name: 'White Rice (Atta) - 5kg', category: 'Grains & Pulses', stock: 25, price: 425, status: 'in-stock' },
  { id: 'GRN-004', name: 'Beaten Rice (Chiura) - 1kg', category: 'Grains & Pulses', stock: 40, price: 120, status: 'in-stock' },
  { id: 'GRN-005', name: 'Red Lentil (Musuro Dal) - 1kg', category: 'Grains & Pulses', stock: 30, price: 180, status: 'in-stock' },
  { id: 'GRN-006', name: 'Pigeon Pea (Rahar Dal) - 1kg', category: 'Grains & Pulses', stock: 0, price: 230, status: 'out-stock' },
  { id: 'GRN-007', name: 'Chickpea (Chana) - 1kg', category: 'Grains & Pulses', stock: 35, price: 160, status: 'in-stock' },
  { id: 'GRN-008', name: 'Black Gram (Kalo Dal/Mass) - 1kg', category: 'Grains & Pulses', stock: 20, price: 200, status: 'in-stock' },
  { id: 'GRN-009', name: 'Green Gram (Moong Dal) - 1kg', category: 'Grains & Pulses', stock: 5, price: 240, status: 'low-stock' },
  { id: 'GRN-010', name: 'Kidney Beans (Rajma) - 1kg', category: 'Grains & Pulses', stock: 12, price: 280, status: 'in-stock' },
  { id: 'GRN-011', name: 'White Peas (Matar) - 1kg', category: 'Grains & Pulses', stock: 40, price: 125, status: 'in-stock' },
  { id: 'GRN-012', name: 'Soybean (Bhatmas) - 1kg', category: 'Grains & Pulses', stock: 30, price: 145, status: 'in-stock' },
  { id: 'GRN-013', name: 'Wheat Flour (Meda) - 1kg', category: 'Grains & Pulses', stock: 60, price: 60, status: 'in-stock' },
  { id: 'GRN-014', name: 'Wheat Flour (Atta) - 1kg', category: 'Grains & Pulses', stock: 50, price: 75, status: 'in-stock' },
  { id: 'GRN-015', name: 'Oats (Quaker/D-Lite) - 1.5kg', category: 'Grains & Pulses', stock: 18, price: 550, status: 'in-stock' },
  { id: 'GRN-016', name: 'Semolina (Suji) - 1kg', category: 'Grains & Pulses', stock: 25, price: 90, status: 'in-stock' },
  { id: 'GRN-017', name: 'Corn Flakes (Kellogg\'s) - 500g', category: 'Grains & Pulses', stock: 8, price: 300, status: 'low-stock' },
  { id: 'GRN-018', name: 'White Poha - 500g', category: 'Grains & Pulses', stock: 22, price: 95, status: 'in-stock' },
  { id: 'GRN-019', name: 'Barley Sattu - 1kg', category: 'Grains & Pulses', stock: 10, price: 200, status: 'in-stock' },

  // Spices and Seasonings
  { id: 'SPC-001', name: 'Iodized Salt - 1kg', category: 'Spices & Seasonings', stock: 100, price: 25, status: 'in-stock' },
  { id: 'SPC-002', name: 'Sugar - 1kg', category: 'Spices & Seasonings', stock: 80, price: 100, status: 'in-stock' },
  { id: 'SPC-003', name: 'Cumin Seeds (Jeero) - 500g', category: 'Spices & Seasonings', stock: 15, price: 400, status: 'in-stock' },
  { id: 'SPC-004', name: 'Turmeric Powder (Haldi) - 500g', category: 'Spices & Seasonings', stock: 25, price: 175, status: 'in-stock' },
  { id: 'SPC-005', name: 'Chilli Powder - 500g', category: 'Spices & Seasonings', stock: 20, price: 300, status: 'in-stock' },
  { id: 'SPC-006', name: 'Coriander Powder (Dhaniya) - 200g', category: 'Spices & Seasonings', stock: 0, price: 105, status: 'out-stock' },
  { id: 'SPC-007', name: 'Black Pepper (Golmirch) - 100g', category: 'Spices & Seasonings', stock: 12, price: 135, status: 'in-stock' },
  { id: 'SPC-008', name: 'Cinnamon (Dalchini) - 100g', category: 'Spices & Seasonings', stock: 18, price: 115, status: 'in-stock' },
  { id: 'SPC-009', name: 'Garam Masala - 100g', category: 'Spices & Seasonings', stock: 30, price: 125, status: 'in-stock' },
  { id: 'SPC-010', name: 'Meat/Chicken Masala - 100g', category: 'Spices & Seasonings', stock: 40, price: 100, status: 'in-stock' },
  { id: 'SPC-011', name: 'Cumin Powder - 200g', category: 'Spices & Seasonings', stock: 25, price: 200, status: 'in-stock' },
  { id: 'SPC-012', name: 'Mustard Seeds - 250g', category: 'Spices & Seasonings', stock: 22, price: 80, status: 'in-stock' },
  { id: 'SPC-013', name: 'Fenugreek (Methi) - 250g', category: 'Spices & Seasonings', stock: 16, price: 80, status: 'in-stock' },
  { id: 'SPC-014', name: 'Bay Leaf (Tejpatta) - 100g', category: 'Spices & Seasonings', stock: 28, price: 50, status: 'in-stock' },
  { id: 'SPC-015', name: 'Ginger Powder (Sutho) - 200g', category: 'Spices & Seasonings', stock: 10, price: 165, status: 'in-stock' },
  { id: 'SPC-016', name: 'Garlic Paste - 200g', category: 'Spices & Seasonings', stock: 6, price: 110, status: 'low-stock' },
  { id: 'SPC-017', name: 'Tomato Ketchup - 500g', category: 'Spices & Seasonings', stock: 24, price: 185, status: 'in-stock' },
  { id: 'SPC-018', name: 'Mixed Pickle (Achar) - 500g', category: 'Spices & Seasonings', stock: 14, price: 240, status: 'in-stock' },
  { id: 'SPC-019', name: 'Soy Sauce - 250ml', category: 'Spices & Seasonings', stock: 30, price: 85, status: 'in-stock' },
  { id: 'SPC-020', name: 'Vinegar - 500ml', category: 'Spices & Seasonings', stock: 25, price: 95, status: 'in-stock' },
  { id: 'SPC-021', name: 'Cooking Chocolate - 250g', category: 'Spices & Seasonings', stock: 8, price: 325, status: 'low-stock' },

  // Dairy, Meat, and Frozen
  { id: 'DRY-001', name: 'ND\'s Fresh Regular Milk - 1 Liter', category: 'Dairy, Meat & Frozen', stock: 50, price: 85, status: 'in-stock' },
  { id: 'DRY-002', name: 'Dahi (Curd) - 1kg', category: 'Dairy, Meat & Frozen', stock: 20, price: 175, status: 'in-stock' },
  { id: 'DRY-003', name: 'Paneer - 250g', category: 'Dairy, Meat & Frozen', stock: 15, price: 225, status: 'in-stock' },
  { id: 'DRY-004', name: 'Mozzarella Cheese - 1kg', category: 'Dairy, Meat & Frozen', stock: 5, price: 1025, status: 'low-stock' },
  { id: 'DRY-005', name: 'Processed Cheese Slice - 200g', category: 'Dairy, Meat & Frozen', stock: 12, price: 285, status: 'in-stock' },
  { id: 'DRY-006', name: 'Butter (Local/Imported) - 500g', category: 'Dairy, Meat & Frozen', stock: 18, price: 415, status: 'in-stock' },
  { id: 'DRY-007', name: 'Cow Ghee - 1 Liter', category: 'Dairy, Meat & Frozen', stock: 10, price: 1350, status: 'in-stock' },
  { id: 'DRY-008', name: 'Local Buffalo Ghee - 1 Liter', category: 'Dairy, Meat & Frozen', stock: 8, price: 1500, status: 'low-stock' },
  { id: 'DRY-009', name: 'Chicken Meat (Boneless) - 1kg', category: 'Dairy, Meat & Frozen', stock: 25, price: 500, status: 'in-stock' },
  { id: 'DRY-010', name: 'Chicken Meat (with bone) - 1kg', category: 'Dairy, Meat & Frozen', stock: 30, price: 425, status: 'in-stock' },
  { id: 'DRY-011', name: 'Chicken Sausages - 500g', category: 'Dairy, Meat & Frozen', stock: 22, price: 350, status: 'in-stock' },
  { id: 'DRY-012', name: 'Eggs (Loose) - 1 Crate', category: 'Dairy, Meat & Frozen', stock: 40, price: 475, status: 'in-stock' },
  { id: 'DRY-013', name: 'Frozen Green Peas - 500g', category: 'Dairy, Meat & Frozen', stock: 16, price: 175, status: 'in-stock' },
  { id: 'DRY-014', name: 'Frozen Sweet Corn - 500g', category: 'Dairy, Meat & Frozen', stock: 0, price: 190, status: 'out-stock' },

  // Beverages and Breakfast
  { id: 'BEV-001', name: 'Instant Coffee (Nescafe) - 100g', category: 'Beverages & Breakfast', stock: 20, price: 385, status: 'in-stock' },
  { id: 'BEV-002', name: 'Black Tea - 500g', category: 'Beverages & Breakfast', stock: 35, price: 300, status: 'in-stock' },
  { id: 'BEV-003', name: 'Green Tea - 25 Bags', category: 'Beverages & Breakfast', stock: 28, price: 185, status: 'in-stock' },
  { id: 'BEV-004', name: 'Milk Powder (Dudh) - 1kg', category: 'Beverages & Breakfast', stock: 15, price: 800, status: 'in-stock' },
  { id: 'BEV-005', name: 'Honey - 500g', category: 'Beverages & Breakfast', stock: 22, price: 375, status: 'in-stock' },
  { id: 'BEV-006', name: 'Peanut Butter - 500g', category: 'Beverages & Breakfast', stock: 18, price: 425, status: 'in-stock' },
  { id: 'BEV-007', name: 'Strawberry Jam - 500g', category: 'Beverages & Breakfast', stock: 25, price: 240, status: 'in-stock' },
  { id: 'BEV-008', name: 'Fruit Juice (Real/Tropicana) - 1L', category: 'Beverages & Breakfast', stock: 40, price: 275, status: 'in-stock' },
  { id: 'BEV-009', name: 'Mineral Water - 1 Liter', category: 'Beverages & Breakfast', stock: 120, price: 25, status: 'in-stock' },
  { id: 'BEV-010', name: 'Carbonated Drinks (Coke/Pepsi) - 2.25L', category: 'Beverages & Breakfast', stock: 60, price: 180, status: 'in-stock' },
  { id: 'BEV-011', name: 'Bottled Iced Tea - 500ml', category: 'Beverages & Breakfast', stock: 30, price: 105, status: 'in-stock' },
  { id: 'BEV-012', name: 'Lemon Squash - 700ml', category: 'Beverages & Breakfast', stock: 14, price: 250, status: 'in-stock' },

  // Household and Personal Care
  { id: 'HSE-001', name: 'Dishwash Bar - 250g (3 Pack)', category: 'Household & Personal Care', stock: 45, price: 90, status: 'in-stock' },
  { id: 'HSE-002', name: 'Dishwash Liquid (Vim) - 500ml', category: 'Household & Personal Care', stock: 35, price: 205, status: 'in-stock' },
  { id: 'HSE-003', name: 'Detergent Powder (Ariel/Surf) - 1kg', category: 'Household & Personal Care', stock: 28, price: 300, status: 'in-stock' },
  { id: 'HSE-004', name: 'Detergent Powder (Wheel/Bis) - 1kg', category: 'Household & Personal Care', stock: 50, price: 140, status: 'in-stock' },
  { id: 'HSE-005', name: 'Fabric Conditioner (Comfort) - 800ml', category: 'Household & Personal Care', stock: 20, price: 340, status: 'in-stock' },
  { id: 'HSE-006', name: 'Toilet Cleaner (Harpic) - 1 Liter', category: 'Household & Personal Care', stock: 32, price: 315, status: 'in-stock' },
  { id: 'HSE-007', name: 'Floor Cleaner (Lizol) - 1 Liter', category: 'Household & Personal Care', stock: 25, price: 285, status: 'in-stock' },
  { id: 'HSE-008', name: 'Multi-purpose Cleaner (Colin) - 500ml', category: 'Household & Personal Care', stock: 18, price: 205, status: 'in-stock' },
  { id: 'HSE-009', name: 'Bath Soap (Lux/Lifebuoy) - 100g', category: 'Household & Personal Care', stock: 80, price: 95, status: 'in-stock' },
  { id: 'HSE-010', name: 'Body Wash (Dove/Palmolive) - 500ml', category: 'Household & Personal Care', stock: 15, price: 550, status: 'in-stock' },
  { id: 'HSE-011', name: 'Shampoo (Sunsilk/Pantene) - 650ml', category: 'Household & Personal Care', stock: 22, price: 625, status: 'in-stock' },
  { id: 'HSE-012', name: 'Conditioner - 200ml', category: 'Household & Personal Care', stock: 14, price: 325, status: 'in-stock' },
  { id: 'HSE-013', name: 'Toothpaste (Colgate/Sensodyne) - 150g', category: 'Household & Personal Care', stock: 45, price: 200, status: 'in-stock' },
  { id: 'HSE-014', name: 'Toothbrush (Pepsodent/Oral-B) - 1 pc', category: 'Household & Personal Care', stock: 60, price: 90, status: 'in-stock' },
  { id: 'HSE-015', name: 'Deodorant/Body Spray - 150ml', category: 'Household & Personal Care', stock: 20, price: 400, status: 'in-stock' },
  { id: 'HSE-016', name: 'Hand Wash (Lifebuoy/Dettol) - 250ml', category: 'Household & Personal Care', stock: 30, price: 190, status: 'in-stock' },
  { id: 'HSE-017', name: 'Hand Sanitizer - 500ml', category: 'Household & Personal Care', stock: 15, price: 250, status: 'in-stock' },
  { id: 'HSE-018', name: 'Wet Wipes - 80 pulls', category: 'Household & Personal Care', stock: 25, price: 250, status: 'in-stock' },
  { id: 'HSE-019', name: 'Cotton Buds - Pack of 200', category: 'Household & Personal Care', stock: 35, price: 75, status: 'in-stock' },
  { id: 'HSE-020', name: 'Mosquito Repellent - Refill', category: 'Household & Personal Care', stock: 40, price: 115, status: 'in-stock' },
  { id: 'HSE-021', name: 'Toilet Paper - Roll of 10', category: 'Household & Personal Care', stock: 50, price: 300, status: 'in-stock' },
  { id: 'HSE-022', name: 'Kitchen Tissue - Pack of 2', category: 'Household & Personal Care', stock: 30, price: 150, status: 'in-stock' },
  { id: 'HSE-023', name: 'Aluminum Foil - 10 meters', category: 'Household & Personal Care', stock: 20, price: 150, status: 'in-stock' },
  { id: 'HSE-024', name: 'Cling Wrap - 30 meters', category: 'Household & Personal Care', stock: 18, price: 175, status: 'in-stock' },
  { id: 'HSE-025', name: 'Garbage Bags - 1 Roll (Large)', category: 'Household & Personal Care', stock: 45, price: 125, status: 'in-stock' },
  { id: 'HSE-026', name: 'Matchbox - Pack of 10', category: 'Household & Personal Care', stock: 100, price: 25, status: 'in-stock' },

  // Fresh Produce
  { id: 'FRE-001', name: 'Tomato (Red Big) - 1kg', category: 'Fresh Produce', stock: 45, price: 75, status: 'in-stock' },
  { id: 'FRE-002', name: 'Potato (Red) - 1kg', category: 'Fresh Produce', stock: 150, price: 35, status: 'in-stock' },
  { id: 'FRE-003', name: 'Onion (Dry) - 1kg', category: 'Fresh Produce', stock: 120, price: 45, status: 'in-stock' },
  { id: 'FRE-004', name: 'Cauliflower (Local) - 1kg', category: 'Fresh Produce', stock: 30, price: 55, status: 'in-stock' },
  { id: 'FRE-005', name: 'Cabbage (Local) - 1kg', category: 'Fresh Produce', stock: 25, price: 40, status: 'in-stock' },
  { id: 'FRE-006', name: 'Carrot - 1kg', category: 'Fresh Produce', stock: 35, price: 50, status: 'in-stock' },
  { id: 'FRE-007', name: 'Radish (White) - 1kg', category: 'Fresh Produce', stock: 20, price: 30, status: 'in-stock' },
  { id: 'FRE-008', name: 'Green Chilli - 1kg', category: 'Fresh Produce', stock: 15, price: 120, status: 'in-stock' },
  { id: 'FRE-009', name: 'Ginger (Aduwa) - 1kg', category: 'Fresh Produce', stock: 10, price: 185, status: 'in-stock' },
  { id: 'FRE-010', name: 'Garlic (Local) - 1kg', category: 'Fresh Produce', stock: 18, price: 300, status: 'in-stock' },
  { id: 'FRE-011', name: 'Lemon - 1kg', category: 'Fresh Produce', stock: 12, price: 250, status: 'in-stock' },
  { id: 'FRE-012', name: 'Broccoli - 1kg', category: 'Fresh Produce', stock: 0, price: 75, status: 'out-stock' },
  { id: 'FRE-013', name: 'Lady Finger (Okra) - 1kg', category: 'Fresh Produce', stock: 22, price: 65, status: 'in-stock' },
  { id: 'FRE-014', name: 'Cucumber (Kheera) - 1kg', category: 'Fresh Produce', stock: 40, price: 65, status: 'in-stock' },
  { id: 'FRE-015', name: 'Pumpkin - 1kg', category: 'Fresh Produce', stock: 15, price: 60, status: 'in-stock' },
  { id: 'FRE-016', name: 'Apples (Fuji) - 1kg', category: 'Fresh Produce', stock: 30, price: 240, status: 'in-stock' },
  { id: 'FRE-017', name: 'Bananas - 1 Dozen', category: 'Fresh Produce', stock: 50, price: 150, status: 'in-stock' },
  { id: 'FRE-018', name: 'Watermelon - 1kg', category: 'Fresh Produce', stock: 20, price: 50, status: 'in-stock' },
  { id: 'FRE-019', name: 'Pomegranate - 1kg', category: 'Fresh Produce', stock: 15, price: 350, status: 'in-stock' },
  { id: 'FRE-020', name: 'Grapes (Black/Green) - 1kg', category: 'Fresh Produce', stock: 10, price: 300, status: 'in-stock' },
  { id: 'FRE-021', name: 'Papaya - 1kg', category: 'Fresh Produce', stock: 12, price: 150, status: 'in-stock' },

  // Snacks and Biscuits
  { id: 'SNK-001', name: 'Instant Noodles (Wai Wai) - 1 Packet', category: 'Snacks & Biscuits', stock: 200, price: 22, status: 'in-stock' },
  { id: 'SNK-002', name: 'Instant Noodles (Maggi) - 1 Packet', category: 'Snacks & Biscuits', stock: 150, price: 28, status: 'in-stock' },
  { id: 'SNK-003', name: 'Potato Chips (Lays/Kurkure) - Large', category: 'Snacks & Biscuits', stock: 80, price: 70, status: 'in-stock' },
  { id: 'SNK-004', name: 'Biscuits (Parle-G) - Pack of 5', category: 'Snacks & Biscuits', stock: 60, price: 45, status: 'in-stock' },
  { id: 'SNK-005', name: 'Biscuits (Oreo/Bourbon) - 100g', category: 'Snacks & Biscuits', stock: 45, price: 60, status: 'in-stock' },
  { id: 'SNK-006', name: 'Digestive Biscuits (McVitie\'s) - 250g', category: 'Snacks & Biscuits', stock: 30, price: 175, status: 'in-stock' },
  { id: 'SNK-007', name: 'Salted Crackers (Monaco) - 150g', category: 'Snacks & Biscuits', stock: 40, price: 50, status: 'in-stock' },
  { id: 'SNK-008', name: 'Chocolate Bar (Dairy Milk) - Large', category: 'Snacks & Biscuits', stock: 25, price: 200, status: 'in-stock' },
  { id: 'SNK-009', name: 'Wafers (Bingo/Balaji) - 50g', category: 'Snacks & Biscuits', stock: 50, price: 35, status: 'in-stock' },
  { id: 'SNK-010', name: 'Popcorn (Microwave) - 3 Pouch Pack', category: 'Snacks & Biscuits', stock: 15, price: 175, status: 'in-stock' }
];

export const staffData = [
  { id: 'EMP-001', name: 'Ramesh Maharjan', role: 'Store Manager', email: 'ramesh.m@easygrocer.com', shift: 'Morning', salary: 45000, cit: 2000, insurance: 500, phone: '9841234560', address: 'Baneshwor, Kathmandu', holidayLeave: 12 },
  { id: 'EMP-002', name: 'Sunita Thapa', role: 'Cashier', email: 'sunita.t@easygrocer.com', shift: 'Evening', salary: 25000, cit: 1000, insurance: 300, phone: '9801234561', address: 'Patan Dhoka, Lalitpur', holidayLeave: 8 },
  { id: 'EMP-003', name: 'Bikash Tamang', role: 'Inventory Specialist', email: 'bikash.t@easygrocer.com', shift: 'Morning', salary: 30000, cit: 1500, insurance: 400, phone: '9861234562', address: 'Boudha, Kathmandu', holidayLeave: 10 },
  { id: 'EMP-004', name: 'Anjali Sharma', role: 'Customer Service', email: 'anjali.s@easygrocer.com', shift: 'Evening', salary: 28000, cit: 1200, insurance: 350, phone: '9841234563', address: 'Koteshwor, Kathmandu', holidayLeave: 15 },
  { id: 'EMP-005', name: 'Hari Shrestha', role: 'Delivery Driver', email: 'hari.s@easygrocer.com', shift: 'Morning', salary: 22000, cit: 800, insurance: 300, phone: '9801234564', address: 'Balkhu, Kathmandu', holidayLeave: 5 },
];

export const deliveryOrders = [
  { id: 'DEL-101', customerName: 'Suman Shrestha', address: 'Baneshwor, Kathmandu', phone: '9841234567', total: 1450, status: 'Pending', deliveryTime: 'Today, 4:00 PM', deliveryFee: 100, tip: 50 },
  { id: 'DEL-102', customerName: 'Priya Karki', address: 'Patan Dhoka, Lalitpur', phone: '9801234567', total: 3200, status: 'On the Way', deliveryTime: 'Today, 2:30 PM', deliveryFee: 150, tip: 0 },
  { id: 'DEL-103', customerName: 'Nabin Gurung', address: 'Boudha, Kathmandu', phone: '9861234567', total: 850, status: 'Delivered', deliveryTime: 'Yesterday, 5:00 PM', deliveryFee: 50, tip: 20 },
];

export const customerFeedback = [
  { id: 'FB-001', customerName: 'Anil Pandey', rating: 5, comment: 'Great service! The vegetables were very fresh.', date: '2026-05-18' },
  { id: 'FB-002', customerName: 'Sita Rai', rating: 4, comment: 'Home delivery was a bit late, but overall good.', date: '2026-05-17' },
  { id: 'FB-003', customerName: 'Raju Lama', rating: 5, comment: 'Found all the alcohol items for the party. Nice collection.', date: '2026-05-16' },
  { id: 'FB-004', customerName: 'Gita Thapa', rating: 3, comment: 'Please restock Cauliflower, it was out of stock today.', date: '2026-05-15' },
];

export const activeOffers = [
  { id: 'OFF-001', title: 'Weekend Special: 10% Off on Fresh Vegetables', type: 'category_discount', target: 'Fresh Produce', value: 0.1 },
  { id: 'OFF-002', title: 'Buy 1 Get 1 Free on Wai Wai Noodles', type: 'bogo', target: 'SNK-001' },
  { id: 'OFF-003', title: 'Flat Rs. 100 off on Basmati Rice (5kg)', type: 'flat_discount', target: 'GRN-001', value: 100 },
];

// Helper to get dates relative to today for realistic mock data
const today = new Date();
const getPastDate = (daysAgo) => {
  const date = new Date(today);
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0]; // YYYY-MM-DD
};

export const salesHistory = [
  // Today's Sales
  { id: 'TRX-1001', date: getPastDate(0), time: '09:15 AM', revenue: 1450, profit: 320, paymentMethod: 'Cash', customer: 'Walk-in' },
  { id: 'TRX-1002', date: getPastDate(0), time: '11:30 AM', revenue: 4200, profit: 840, paymentMethod: 'Credit Card', customer: 'Anil Pandey' },
  { id: 'TRX-1003', date: getPastDate(0), time: '02:45 PM', revenue: 850, profit: 150, paymentMethod: 'eSewa', customer: 'Walk-in' },
  { id: 'TRX-1004', date: getPastDate(0), time: '05:20 PM', revenue: 5600, profit: 1120, paymentMethod: 'Credit Card', customer: 'Sita Rai' },
  // Yesterday's Sales
  { id: 'TRX-0998', date: getPastDate(1), time: '10:00 AM', revenue: 2100, profit: 400, paymentMethod: 'Khalti', customer: 'Walk-in' },
  { id: 'TRX-0999', date: getPastDate(1), time: '01:15 PM', revenue: 7800, profit: 1600, paymentMethod: 'Credit Card', customer: 'Bikash Tamang' },
  { id: 'TRX-1000', date: getPastDate(1), time: '06:30 PM', revenue: 1250, profit: 250, paymentMethod: 'Cash', customer: 'Walk-in' },
  // This Week (Older)
  { id: 'TRX-0950', date: getPastDate(3), time: '11:00 AM', revenue: 12400, profit: 2800, paymentMethod: 'Credit Card', customer: 'Corporate Event' },
  { id: 'TRX-0951', date: getPastDate(4), time: '04:15 PM', revenue: 3200, profit: 640, paymentMethod: 'Fonepay', customer: 'Walk-in' },
  { id: 'TRX-0952', date: getPastDate(5), time: '09:45 AM', revenue: 8900, profit: 1780, paymentMethod: 'Credit Card', customer: 'Raju Lama' },
  // This Month (Older)
  { id: 'TRX-0801', date: getPastDate(10), time: '12:30 PM', revenue: 15600, profit: 3200, paymentMethod: 'Bank Transfer', customer: 'Local Restaurant' },
  { id: 'TRX-0802', date: getPastDate(15), time: '02:00 PM', revenue: 4500, profit: 900, paymentMethod: 'Credit Card', customer: 'Walk-in' },
  { id: 'TRX-0803', date: getPastDate(20), time: '05:45 PM', revenue: 9200, profit: 1850, paymentMethod: 'Cash', customer: 'Gita Thapa' },
  { id: 'TRX-0804', date: getPastDate(25), time: '10:15 AM', revenue: 21000, profit: 4200, paymentMethod: 'Credit Card', customer: 'Party Order' },
];

