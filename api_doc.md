เอกสาร api

ตัวอย่าง ข้อมูล
{
    "restaurant_info": {
        "name": "ครัวไทยโฮมเมด",
        "name_en": "Thai Homemade Kitchen",
        "description": "ร้านอาหารไทยต้นตำรับ รสชาติเข้มข้น เหมือนทำเองที่บ้าน",
        "address": "123/45 ถนนรัชดาภิเษก แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400",
        "phone": "02-123-4567",
        "opening_hours": {
            "monday": "08:00-22:00",
            "tuesday": "08:00-22:00",
            "wednesday": "08:00-22:00",
            "thursday": "08:00-22:00",
            "friday": "08:00-23:00",
            "saturday": "08:00-23:00",
            "sunday": "08:00-22:00"
        }
    },
    "categories": [
        {
            "id": "cat_001",
            "name": "อาหารจานเดียว",
            "name_en": "One Dish Meals"
        },
        {
            "id": "cat_002",
            "name": "แกง",
            "name_en": "Curry"
        },
        {
            "id": "cat_003",
            "name": "ยำ/สลัด",
            "name_en": "Salad"
        },
        {
            "id": "cat_004",
            "name": "ผัด",
            "name_en": "Stir-fried"
        },
        {
            "id": "cat_005",
            "name": "ทอด",
            "name_en": "Fried"
        },
        {
            "id": "cat_006",
            "name": "ต้ม/แกง",
            "name_en": "Soup"
        },
        {
            "id": "cat_007",
            "name": "ข้าว",
            "name_en": "Rice"
        },
        {
            "id": "cat_008",
            "name": "ของหวาน",
            "name_en": "Dessert"
        },
        {
            "id": "cat_009",
            "name": "เครื่องดื่ม",
            "name_en": "Beverages"
        }
    ],
    "menu_items": [
        {
            "id": "menu_001",
            "name": "ผัดไทยกุ้งสด",
            "name_en": "Pad Thai with Fresh Shrimp",
            "category_id": "cat_001",
            "price": 120,
            "description": "ผัดไทยกุ้งสดใหญ่ หวานมัน เปรื้อย รสชาติต้นตำรับ",
            "image": "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400",
            "spice_level": 2,
            "is_popular": true,
            "ingredients": [
                "เส้นจันทน์",
                "กุ้งสด",
                "ไข่ไก่",
                "ถั่วงอก",
                "หัวไชโป๊"
            ],
            "allergens": [
                "กุ้ง",
                "ไข่"
            ]
        },
        {
            "id": "menu_002",
            "name": "ข้าวผัดกุ้ง",
            "name_en": "Shrimp Fried Rice",
            "category_id": "cat_007",
            "price": 100,
            "description": "ข้าวผัดกุ้งสด เข้มข้น หอมกะทิ",
            "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
            "spice_level": 1,
            "is_popular": true,
            "ingredients": [
                "ข้าวสวย",
                "กุ้งสด",
                "ไข่ไก่",
                "หอมใหญ่"
            ],
            "allergens": [
                "กุ้ง",
                "ไข่"
            ]
        },
        {
            "id": "menu_003",
            "name": "แกงเขียวหวานไก่",
            "name_en": "Green Curry with Chicken",
            "category_id": "cat_002",
            "price": 140,
            "description": "แกงเขียวหวานไก่ เข้มข้น หอมใบโหระพา",
            "image": "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400",
            "spice_level": 3,
            "is_popular": true,
            "ingredients": [
                "ไก่",
                "พริกแกงเขียวหวาน",
                "กะทิ",
                "มะเขือพวง",
                "ใบโหระพา"
            ],
            "allergens": []
        },
        {
            "id": "menu_004",
            "name": "ต้มยำกุ้งน้ำข้น",
            "name_en": "Tom Yum Goong Creamy",
            "category_id": "cat_006",
            "price": 160,
            "description": "ต้มยำกุ้งน้ำข้น รสเข้มข้น เปรี้ยวหวาน เผ็ดจัดจ้าน",
            "image": "https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?w=400",
            "spice_level": 4,
            "is_popular": true,
            "ingredients": [
                "กุ้งสด",
                "เห็ดนางฟ้า",
                "มะเขือเทศ",
                "ข่า",
                "ตะไคร้"
            ],
            "allergens": [
                "กุ้ง"
            ]
        },
        {
            "id": "menu_005",
            "name": "ส้มตำไทย",
            "name_en": "Thai Papaya Salad",
            "category_id": "cat_003",
            "price": 80,
            "description": "ส้มตำไทยใส่ปู ปลาร้า เปรื้อย เผ็ดร้อน",
            "image": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400",
            "spice_level": 4,
            "is_popular": true,
            "ingredients": [
                "มะละกอดิบ",
                "มะเขือเทศ",
                "ถั่วฝักยาว",
                "ปูปลาร้า"
            ],
            "allergens": [
                "ปู"
            ]
        },
        {
            "id": "menu_006",
            "name": "ผัดกะเพราหมูสับ",
            "name_en": "Stir-fried Basil with Minced Pork",
            "category_id": "cat_004",
            "price": 90,
            "description": "ผัดกะเพราหมูสับ เผ็ดร้อน หอมกะเพรา",
            "image": "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400",
            "spice_level": 3,
            "is_popular": true,
            "ingredients": [
                "หมูสับ",
                "ใบกะเพรา",
                "พริกขี้หนู",
                "กระเทียม"
            ],
            "allergens": []
        },
        {
            "id": "menu_007",
            "name": "ไก่ทอดกรอบ",
            "name_en": "Crispy Fried Chicken",
            "category_id": "cat_005",
            "price": 150,
            "description": "ไก่ทอดกรอบนอกนุ่มใน เสิร์ฟพร้อมน้ำจิ้มแจ่ว",
            "image": "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400",
            "spice_level": 1,
            "is_popular": false,
            "ingredients": [
                "ไก่",
                "แป้งทอดกรอบ",
                "เครื่องเทศ"
            ],
            "allergens": [
                "แป้งสาลี"
            ]
        },
        {
            "id": "menu_008",
            "name": "แกงส่มปลาแซลมอน",
            "name_en": "Sour Curry with Salmon",
            "category_id": "cat_002",
            "price": 180,
            "description": "แกงส่มปลาแซลมอน เปรื้อย ผักสด",
            "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400",
            "spice_level": 2,
            "is_popular": false,
            "ingredients": [
                "ปลาแซลมอน",
                "มะขามเปียก",
                "หัวหอม",
                "ผักกาด"
            ],
            "allergens": [
                "ปลา"
            ]
        },
        {
            "id": "menu_009",
            "name": "ลาบหมู",
            "name_en": "Spicy Pork Salad",
            "category_id": "cat_003",
            "price": 110,
            "description": "ลาบหมูอีสาน เผ็ดร้อน หอมสมุนไพร",
            "image": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400",
            "spice_level": 4,
            "is_popular": true,
            "ingredients": [
                "หมูสับ",
                "ข้าวคั่ว",
                "พริกป่น",
                "มะนาว",
                "สะระแหน่"
            ],
            "allergens": []
        },
        {
            "id": "menu_010",
            "name": "ผัดซีอิ๊วเส้นใหญ่หมู",
            "name_en": "Stir-fried Wide Noodles with Pork",
            "category_id": "cat_004",
            "price": 95,
            "description": "ผัดซีอิ๊วเส้นใหญ่หมู หวานมัน",
            "image": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
            "spice_level": 1,
            "is_popular": false,
            "ingredients": [
                "เส้นใหญ่",
                "หมูหั่นชิ้น",
                "คะน้า",
                "ไข่ไก่"
            ],
            "allergens": [
                "ไข่",
                "แป้งสาลี"
            ]
        },
        {
            "id": "menu_011",
            "name": "กุ้งเทมปุระ",
            "name_en": "Tempura Shrimp",
            "category_id": "cat_005",
            "price": 200,
            "description": "กุ้งเทมปุระกรอบ เสิร์ฟพร้อมน้ำจิ้ม",
            "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
            "spice_level": 0,
            "is_popular": false,
            "ingredients": [
                "กุ้งใหญ่",
                "แป้งเทมปุระ",
                "น้ำแข็ง"
            ],
            "allergens": [
                "กุ้ง",
                "แป้งสาลี"
            ]
        },
        {
            "id": "menu_012",
            "name": "ต้มข่าไก่",
            "name_en": "Tom Kha Gai",
            "category_id": "cat_006",
            "price": 130,
            "description": "ต้มข่าไก่ รสหวานมัน หอมกะทิ",
            "image": "https://images.unsplash.com/photo-1604329760661-e71dc83f8385?w=400",
            "spice_level": 1,
            "is_popular": true,
            "ingredients": [
                "ไก่",
                "ข่า",
                "กะทิ",
                "เห็ดฟาง",
                "ใบมะกรูด"
            ],
            "allergens": []
        },
        {
            "id": "menu_013",
            "name": "ข้าวซอยไก่",
            "name_en": "Khao Soi Gai",
            "category_id": "cat_001",
            "price": 130,
            "description": "ข้าวซอยไก่เหนือ แกงกะทิเข้มข้น",
            "image": "https://images.unsplash.com/photo-1607330289024-2d9c8b7e2b14?w=400",
            "spice_level": 2,
            "is_popular": true,
            "ingredients": [
                "เส้นข้าวซอย",
                "ไก่",
                "กะทิ",
                "แกงข้าวซอย"
            ],
            "allergens": [
                "แป้งสาลี"
            ]
        },
        {
            "id": "menu_014",
            "name": "ยำวุ้นเส้น",
            "name_en": "Glass Noodle Salad",
            "category_id": "cat_003",
            "price": 120,
            "description": "ยำวุ้นเส้นกุ้งสด เปรื้อย เผ็ดร้อน",
            "image": "https://images.unsplash.com/photo-1604662325420-9b0a9bb5ef29?w=400",
            "spice_level": 3,
            "is_popular": false,
            "ingredients": [
                "วุ้นเส้น",
                "กุ้งสด",
                "หมูสับ",
                "เซลเลอรี่"
            ],
            "allergens": [
                "กุ้ง"
            ]
        },
        {
            "id": "menu_015",
            "name": "ผัดผักบุ้งไฟแดง",
            "name_en": "Stir-fried Morning Glory",
            "category_id": "cat_004",
            "price": 70,
            "description": "ผัดผักบุ้งไฟแดง เผ็ดร้อน กรอบนุ่ม",
            "image": "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400",
            "spice_level": 3,
            "is_popular": true,
            "ingredients": [
                "ผักบุ้ง",
                "พริกขี้หนู",
                "กระเทียม",
                "เต้าเจี้อ"
            ],
            "allergens": [
                "ถั่วเหลือง"
            ]
        },
        {
            "id": "menu_016",
            "name": "ปลาทับทิมทอดน้ำปลา",
            "name_en": "Fried Red Tilapia with Fish Sauce",
            "category_id": "cat_005",
            "price": 250,
            "description": "ปลาทับทิมทอดกรอบ ราดน้ำปลาหวาน",
            "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
            "spice_level": 1,
            "is_popular": false,
            "ingredients": [
                "ปลาทับทิม",
                "น้ำปลา",
                "น้ำตาลปี๊บ",
                "กระเทียม"
            ],
            "allergens": [
                "ปลา"
            ]
        },
        {
            "id": "menu_017",
            "name": "แกงเผ็ดหมู",
            "name_en": "Red Curry with Pork",
            "category_id": "cat_002",
            "price": 120,
            "description": "แกงเผ็ดหมู เผ็ดร้อน หอมพริกแกง",
            "image": "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400",
            "spice_level": 4,
            "is_popular": false,
            "ingredients": [
                "หมู",
                "พริกแกงเผ็ด",
                "กะทิ",
                "มะเขือพวง"
            ],
            "allergens": []
        },
        {
            "id": "menu_018",
            "name": "ข้าวผัดปู",
            "name_en": "Crab Fried Rice",
            "category_id": "cat_007",
            "price": 180,
            "description": "ข้าวผัดปูสด หอมเนย เข้มข้น",
            "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
            "spice_level": 1,
            "is_popular": true,
            "ingredients": [
                "ข้าวสวย",
                "เนื้อปู",
                "ไข่ไก่",
                "เนย"
            ],
            "allergens": [
                "ปู",
                "ไข่",
                "นม"
            ]
        },
        {
            "id": "menu_019",
            "name": "ยำมะม่วง",
            "name_en": "Green Mango Salad",
            "category_id": "cat_003",
            "price": 90,
            "description": "ยำมะม่วงดิบ เปรื้อย หวาน เผ็ด",
            "image": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400",
            "spice_level": 3,
            "is_popular": false,
            "ingredients": [
                "มะม่วงดิบ",
                "ถั่วลิสง",
                "กุ้งแห้ง",
                "มะเขือเทศ"
            ],
            "allergens": [
                "ถั่ว",
                "กุ้ง"
            ]
        },
        {
            "id": "menu_020",
            "name": "ผัดไทยหอยแครง",
            "name_en": "Pad Thai with Cockles",
            "category_id": "cat_001",
            "price": 110,
            "description": "ผัดไทยหอยแครงสด หวานมัน เปรื้อย",
            "image": "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400",
            "spice_level": 2,
            "is_popular": false,
            "ingredients": [
                "เส้นจันทน์",
                "หอยแครง",
                "ไข่ไก่",
                "ถั่วงอก"
            ],
            "allergens": [
                "หอย",
                "ไข่"
            ]
        },
        {
            "id": "menu_021",
            "name": "แกงจืดฟัก",
            "name_en": "Clear Soup with Winter Melon",
            "category_id": "cat_006",
            "price": 80,
            "description": "แกงจืดฟักหมูสับ รสชาติอ่อนหวาน",
            "image": "https://images.unsplash.com/photo-1604329760661-e71dc83f8385?w=400",
            "spice_level": 0,
            "is_popular": false,
            "ingredients": [
                "ฟักทอง",
                "หมูสับ",
                "ผักชี",
                "พริกไทย"
            ],
            "allergens": []
        },
        {
            "id": "menu_022",
            "name": "หมูทอดกรอบ",
            "name_en": "Crispy Fried Pork",
            "category_id": "cat_005",
            "price": 140,
            "description": "หมูทอดกรอบ เสิร์ฟพร้อมน้ำจิ้มแจ่ว",
            "image": "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400",
            "spice_level": 1,
            "is_popular": false,
            "ingredients": [
                "หมูสามชั้น",
                "แป้งทอดกรอบ"
            ],
            "allergens": [
                "แป้งสาลี"
            ]
        },
        {
            "id": "menu_023",
            "name": "ผัดซีอิ๊วหมี",
            "name_en": "Stir-fried Noodles with Dark Soy Sauce",
            "category_id": "cat_004",
            "price": 85,
            "description": "ผัดซีอิ๊วหมี หวานมัน เส้นนุ่ม",
            "image": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
            "spice_level": 0,
            "is_popular": false,
            "ingredients": [
                "เส้นหมี่",
                "หมูหั่นชิ้น",
                "คะน้า",
                "ซีอิ๊วดำ"
            ],
            "allergens": [
                "แป้งสาลี"
            ]
        },
        {
            "id": "menu_024",
            "name": "ข้าวคลุกกะปิ",
            "name_en": "Rice with Shrimp Paste",
            "category_id": "cat_007",
            "price": 120,
            "description": "ข้าวคลุกกะปิ เสิร์ฟพร้อมเครื่องเคียง",
            "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
            "spice_level": 2,
            "is_popular": true,
            "ingredients": [
                "ข้าวสวย",
                "กะปิ",
                "หมูหยอง",
                "ไข่เจียว",
                "แตงกวา"
            ],
            "allergens": [
                "กุ้ง",
                "ไข่"
            ]
        },
        {
            "id": "menu_025",
            "name": "ยำทะเล",
            "name_en": "Seafood Salad",
            "category_id": "cat_003",
            "price": 200,
            "description": "ยำทะเลรวม สดใหม่ เปรื้อยเผ็ด",
            "image": "https://images.unsplash.com/photo-1604662325420-9b0a9bb5ef29?w=400",
            "spice_level": 4,
            "is_popular": true,
            "ingredients": [
                "กุ้ง",
                "ปลาหมึก",
                "หอยแมลงภู่",
                "เซลเลอรี่"
            ],
            "allergens": [
                "กุ้ง",
                "หอย"
            ]
        },
        {
            "id": "menu_026",
            "name": "แกงเลียงใต้",
            "name_en": "Southern Style Curry",
            "category_id": "cat_002",
            "price": 110,
            "description": "แกงเลียงใต้ ผักสด เปรื้อยเผ็ด",
            "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400",
            "spice_level": 3,
            "is_popular": false,
            "ingredients": [
                "กุ้งแห้ง",
                "บวบ",
                "ถั่วฝักยาว",
                "ใบโหระพา"
            ],
            "allergens": [
                "กุ้ง"
            ]
        },
        {
            "id": "menu_027",
            "name": "ไข่เจียวปู",
            "name_en": "Crab Omelet",
            "category_id": "cat_005",
            "price": 160,
            "description": "ไข่เจียวปู ฟูฟ่อง หอมเนย",
            "image": "https://images.unsplash.com/photo-1551218372-a8789b81b253?w=400",
            "spice_level": 0,
            "is_popular": true,
            "ingredients": [
                "ไข่ไก่",
                "เนื้อปู",
                "เนย"
            ],
            "allergens": [
                "ไข่",
                "ปู",
                "นม"
            ]
        },
        {
            "id": "menu_028",
            "name": "ผัดเผ็ดหอยแครง",
            "name_en": "Spicy Stir-fried Cockles",
            "category_id": "cat_004",
            "price": 130,
            "description": "ผัดเผ็ดหอยแครง เผ็ดร้อน หอมใบกะเพรา",
            "image": "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400",
            "spice_level": 4,
            "is_popular": false,
            "ingredients": [
                "หอยแครง",
                "พริกแกงเผ็ด",
                "ใบกะเพรา"
            ],
            "allergens": [
                "หอย"
            ]
        },
        {
            "id": "menu_029",
            "name": "ข้าวผัดสับปะรด",
            "name_en": "Pineapple Fried Rice",
            "category_id": "cat_007",
            "price": 150,
            "description": "ข้าวผัดสับปะรด หวานมัน เสิร์ฟในผลสับปะรด",
            "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
            "spice_level": 1,
            "is_popular": true,
            "ingredients": [
                "ข้าวสวย",
                "สับปะรด",
                "กุ้งสด",
                "ไข่ไก่",
                "เกล็ดหมู"
            ],
            "allergens": [
                "กุ้ง",
                "ไข่"
            ]
        },
        {
            "id": "menu_030",
            "name": "แกงมัสมั่นเนื้อ",
            "name_en": "Massaman Beef Curry",
            "category_id": "cat_002",
            "price": 180,
            "description": "แกงมัสมั่นเนื้อ เข้มข้น หวานมัน",
            "image": "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400",
            "spice_level": 2,
            "is_popular": true,
            "ingredients": [
                "เนื้อไทย",
                "พริกแกงมัสมั่น",
                "กะทิ",
                "มันฝรั่ง"
            ],
            "allergens": []
        },
        {
            "id": "menu_031",
            "name": "ปลาเผาเกลือ",
            "name_en": "Grilled Fish with Salt",
            "category_id": "cat_005",
            "price": 200,
            "description": "ปลาเผาเกลือ เสิร์ฟพร้อมน้ำจิ้มแจ่ว",
            "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
            "spice_level": 1,
            "is_popular": false,
            "ingredients": [
                "ปลากะพง",
                "เกลือป่น",
                "ตะไคร้",
                "ใบมะกรูด"
            ],
            "allergens": [
                "ปลา"
            ]
        },
        {
            "id": "menu_032",
            "name": "ต้มจืดเต้าหู้หมูสับ",
            "name_en": "Clear Soup with Tofu and Minced Pork",
            "category_id": "cat_006",
            "price": 70,
            "description": "ต้มจืดเต้าหู้หมูสับ รสชาติอ่อนหวาน",
            "image": "https://images.unsplash.com/photo-1604329760661-e71dc83f8385?w=400",
            "spice_level": 0,
            "is_popular": false,
            "ingredients": [
                "เต้าหู้",
                "หมูสับ",
                "ต้นหอม",
                "ผักชี"
            ],
            "allergens": [
                "ถั่วเหลือง"
            ]
        },
        {
            "id": "menu_033",
            "name": "ยำไข่ดาว",
            "name_en": "Fried Egg Salad",
            "category_id": "cat_003",
            "price": 80,
            "description": "ยำไข่ดาว เปรื้อยเผ็ด แปลกใหม่",
            "image": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400",
            "spice_level": 3,
            "is_popular": false,
            "ingredients": [
                "ไข่ดาว",
                "หอมแดง",
                "พริกขี้หนู",
                "มะนาว"
            ],
            "allergens": [
                "ไข่"
            ]
        },
        {
            "id": "menu_034",
            "name": "ผัดฟักทองใส่ไข่",
            "name_en": "Stir-fried Pumpkin with Egg",
            "category_id": "cat_004",
            "price": 75,
            "description": "ผัดฟักทองใส่ไข่ หวานนุ่ม",
            "image": "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400",
            "spice_level": 0,
            "is_popular": false,
            "ingredients": [
                "ฟักทอง",
                "ไข่ไก่",
                "หอมใหญ่"
            ],
            "allergens": [
                "ไข่"
            ]
        },
        {
            "id": "menu_035",
            "name": "หมูปิ้งเกาหลี",
            "name_en": "Korean Style Grilled Pork",
            "category_id": "cat_005",
            "price": 160,
            "description": "หมูปิ้งเกาหลี หวานมัน เสิร์ฟร้อน",
            "image": "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400",
            "spice_level": 1,
            "is_popular": true,
            "ingredients": [
                "หมูสามชั้น",
                "ซอสเกาหลี",
                "กิมจิ"
            ],
            "allergens": []
        },
        {
            "id": "menu_036",
            "name": "ข้าวต้มปลา",
            "name_en": "Rice Porridge with Fish",
            "category_id": "cat_007",
            "price": 90,
            "description": "ข้าวต้มปลา อ่อนนุ่ม หอมขิง",
            "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
            "spice_level": 0,
            "is_popular": false,
            "ingredients": [
                "ข้าวต้ม",
                "ปลากะพง",
                "ขิง",
                "ผักชี"
            ],
            "allergens": [
                "ปลา"
            ]
        },
        {
            "id": "menu_037",
            "name": "แกงจืดมะระยัดไส้",
            "name_en": "Clear Soup with Stuffed Bitter Gourd",
            "category_id": "cat_006",
            "price": 100,
            "description": "แกงจืดมะระยัดไส้ รสชาติอ่อนหวาน",
            "image": "https://images.unsplash.com/photo-1604329760661-e71dc83f8385?w=400",
            "spice_level": 0,
            "is_popular": false,
            "ingredients": [
                "มะระ",
                "หมูสับ",
                "เต้าหู้"
            ],
            "allergens": [
                "ถั่วเหลือง"
            ]
        },
        {
            "id": "menu_038",
            "name": "ปอเปี๊ยะทอด",
            "name_en": "Fried Spring Rolls",
            "category_id": "cat_005",
            "price": 80,
            "description": "ปอเปี๊ยะทอดกรอบ เสิร์ฟพร้อมน้ำจิ้ม",
            "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
            "spice_level": 0,
            "is_popular": true,
            "ingredients": [
                "แป้งปอเปี๊ยะ",
                "หมูสับ",
                "แครอท",
                "กะหล่ำปลี"
            ],
            "allergens": [
                "แป้งสาลี"
            ]
        },
        {
            "id": "menu_039",
            "name": "ยำกุนเชียง",
            "name_en": "Chinese Sausage Salad",
            "category_id": "cat_003",
            "price": 110,
            "description": "ยำกุนเชียง เปรื้อยเผ็ด หอมหวาน",
            "image": "https://images.unsplash.com/photo-1604662325420-9b0a9bb5ef29?w=400",
            "spice_level": 3,
            "is_popular": false,
            "ingredients": [
                "กุนเชียง",
                "หอมแดง",
                "พริกขี้หนู",
                "สะระแหน่"
            ],
            "allergens": []
        },
        {
            "id": "menu_040",
            "name": "ผัดขี้เมาทะเล",
            "name_en": "Spicy Seafood Stir-fry",
            "category_id": "cat_004",
            "price": 180,
            "description": "ผัดขี้เมาทะเล เผ็ดร้อน หอมพริกแกง",
            "image": "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400",
            "spice_level": 4,
            "is_popular": true,
            "ingredients": [
                "กุ้ง",
                "ปลาหมึก",
                "หอยแครง",
                "พริกแกงขี้เมา"
            ],
            "allergens": [
                "กุ้ง",
                "หอย"
            ]
        },
        {
            "id": "menu_041",
            "name": "มะม่วงข้าวเหนียว",
            "name_en": "Mango Sticky Rice",
            "category_id": "cat_008",
            "price": 90,
            "description": "มะม่วงข้าวเหนียว หวานหอม ข้าวเหนียวนุ่ม",
            "image": "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400",
            "spice_level": 0,
            "is_popular": true,
            "ingredients": [
                "มะม่วงสุก",
                "ข้าวเหนียว",
                "กะทิ",
                "น้ำตาล"
            ],
            "allergens": []
        },
        {
            "id": "menu_042",
            "name": "ทับทิมกรอบ",
            "name_en": "Red Rubies Dessert",
            "category_id": "cat_008",
            "price": 60,
            "description": "ทับทิมกรอบ เย็นสดชื่น หวานมัน",
            "image": "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400",
            "spice_level": 0,
            "is_popular": true,
            "ingredients": [
                "แป้งมันสำปะหลัง",
                "ทับทิม",
                "กะทิ",
                "น้ำแข็ง"
            ],
            "allergens": []
        },
        {
            "id": "menu_043",
            "name": "ข้าวเหนียวหน้าสังขยา",
            "name_en": "Sticky Rice with Custard",
            "category_id": "cat_008",
            "price": 70,
            "description": "ข้าวเหนียวหน้าสังขยา หวานหอม นุ่มละมุน",
            "image": "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400",
            "spice_level": 0,
            "is_popular": false,
            "ingredients": [
                "ข้าวเหนียว",
                "สังขยา",
                "กะทิ"
            ],
            "allergens": [
                "ไข่"
            ]
        },
        {
            "id": "menu_044",
            "name": "บัวลอย",
            "name_en": "Rice Balls in Coconut Milk",
            "category_id": "cat_008",
            "price": 50,
            "description": "บัวลอยน้ำกะทิ หวานมัน อุ่นใจ",
            "image": "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400",
            "spice_level": 0,
            "is_popular": false,
            "ingredients": [
                "แป้งข้าวเจ้า",
                "กะทิ",
                "น้ำตาลปี๊บ"
            ],
            "allergens": []
        },
        {
            "id": "menu_045",
            "name": "ชาไทย",
            "name_en": "Thai Tea",
            "category_id": "cat_009",
            "price": 40,
            "description": "ชาไทยเข้มข้น หวานมัน เย็นสดชื่น",
            "image": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400",
            "spice_level": 0,
            "is_popular": true,
            "ingredients": [
                "ชาไทย",
                "นมข้นหวาน",
                "น้ำแข็ง"
            ],
            "allergens": [
                "นม"
            ]
        },
        {
            "id": "menu_046",
            "name": "กาแฟไทย",
            "name_en": "Thai Coffee",
            "category_id": "cat_009",
            "price": 45,
            "description": "กาแฟไทยเข้มข้น หอมกรุ่น หวานมัน",
            "image": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400",
            "spice_level": 0,
            "is_popular": true,
            "ingredients": [
                "เมล็ดกาแฟไทย",
                "นมข้นหวาน",
                "น้ำแข็ง"
            ],
            "allergens": [
                "นม"
            ]
        },
        {
            "id": "menu_047",
            "name": "น้ำมะนาว",
            "name_en": "Lime Juice",
            "category_id": "cat_009",
            "price": 35,
            "description": "น้ำมะนาวสด เปรื้อย สดชื่น",
            "image": "https://images.unsplash.com/photo-1523371054106-bbf80586c38c?w=400",
            "spice_level": 0,
            "is_popular": true,
            "ingredients": [
                "มะนาวสด",
                "น้ำเปล่า",
                "น้ำตาล",
                "น้ำแข็ง"
            ],
            "allergens": []
        },
        {
            "id": "menu_048",
            "name": "น้ำส้มคั้นสด",
            "name_en": "Fresh Orange Juice",
            "category_id": "cat_009",
            "price": 50,
            "description": "น้ำส้มคั้นสด วิตามินซี สดชื่น",
            "image": "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400",
            "spice_level": 0,
            "is_popular": false,
            "ingredients": [
                "ส้มสด",
                "น้ำแข็ง"
            ],
            "allergens": []
        },
        {
            "id": "menu_049",
            "name": "น้ำแตงโม",
            "name_en": "Watermelon Juice",
            "category_id": "cat_009",
            "price": 45,
            "description": "น้ำแตงโมปั่น สดชื่น หวานเย็น",
            "image": "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400",
            "spice_level": 0,
            "is_popular": true,
            "ingredients": [
                "แตงโมสด",
                "น้ำแข็ง",
                "น้ำตาลเล็กน้อย"
            ],
            "allergens": []
        },
        {
            "id": "menu_050",
            "name": "น้ำมะพร้าวสด",
            "name_en": "Fresh Coconut Water",
            "category_id": "cat_009",
            "price": 60,
            "description": "น้ำมะพร้าวสด หวานธรรมชาติ เย็นชื่น",
            "image": "https://images.unsplash.com/photo-1481671703460-040cb8a2d909?w=400",
            "spice_level": 0,
            "is_popular": true,
            "ingredients": [
                "น้ำมะพร้าวสด"
            ],
            "allergens": []
        }
    ],
    "spice_levels": {
        "0": "ไม่เผ็ด",
        "1": "เผ็ดน้อย",
        "2": "เผ็ดกลาง",
        "3": "เผ็ดมาก",
        "4": "เผ็ดมากพิเศษ"
    },
    "allergen_info": {
        "กุ้ง": "Shrimp",
        "ปลา": "Fish",
        "ปู": "Crab",
        "หอย": "Shellfish",
        "ไข่": "Egg",
        "นม": "Milk",
        "ถั่วเหลือง": "Soy",
        "ถั่ว": "Nuts",
        "แป้งสาลี": "Wheat"
    }
}



ip endpoint
54.169.154.143:3497

-อีเว้นท์ (Event)
GET
/events
GET
/events/{id}
POST
/events
PUT
/events/{id}
DELETE
/events/{id}

-ตั๋ว (Ticket)
GET
/event-tickets
GET
/event-tickets/{id}
POST
/event-tickets
PUT
/event-tickets/{id}
DELETE
/event-tickets/{id}


