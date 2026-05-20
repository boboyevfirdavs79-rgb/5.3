// //
// use WorldBookstore

// db.createCollection("books")
// db.createCollection("authors")
// db.createCollection("members")
// db.createCollection("orders")

// // 2
// db.books.insertMany([
//   { title: "Sherlok Xolms sarguzashtlari", author: "Arthur Conan Doyle", genre: "Detektiv", year: 1892, available_copies: 6 },
//   { title: "Yo'qolgan dunyo", author: "Arthur Conan Doyle", genre: "Sarguzasht", year: 1912, available_copies: 3 },
//   { title: "Graf Monte-Kristo", author: "Alexandre Dumas", genre: "Sarguzasht", year: 1844, available_copies: 8 },
//   { title: "Uch mushketyor", author: "Alexandre Dumas", genre: "Sarguzasht", year: 1844, available_copies: 4 },
//   { title: "Jinoyat va jazo", author: "Fyodor Dostoevskiy", genre: "Psixologik", year: 1866, available_copies: 5 }
// ]);

// db.authors.insertMany([
//   { name: "Arthur Conan Doyle", birth_year: 1859, main_genre: "Detektiv" },
//   { name: "Alexandre Dumas", birth_year: 1802, main_genre: "Sarguzasht" },
//   { name: "Fyodor Dostoevskiy", birth_year: 1821, main_genre: "Psixologik" }
// ]);

// db.members.insertMany([
//   { name: "Javohir Ergashev", age: 22, membership_date: ISODate("2025-01-15") },
//   { name: "Madina Axmedova", age: 19, membership_date: ISODate("2025-03-10") },
//   { name: "Sardor Umurov", age: 25, membership_date: ISODate("2024-11-05") },
//   { name: "Asilbek Mansurov", age: 22, membership_date: ISODate("2026-02-20") } // Buyurtma bera olishi uchun ro'yxatga kiritildi
// ]);

// db.orders.insertMany([
//   { member_name: "Javohir Ergashev", book_title: "Sherlok Xolms sarguzashtlari", order_date: ISODate("2026-05-10"), quantity: 1 },
//   { member_name: "Madina Axmedova", book_title: "Graf Monte-Kristo", order_date: ISODate("2026-05-12"), quantity: 2 },
//   { member_name: "Sardor Umurov", book_title: "Jinoyat va jazo", order_date: ISODate("2026-05-14"), quantity: 1 }
// ]);

// // 3
// print("--- Arthur Conan Doyle kitoblari ---");
// db.books.find({ author: "Arthur Conan Doyle" });

// print("--- Sarguzasht janridagi kitoblar ---");
// db.books.find({ genre: "Sarguzasht" });

// // 4
// db.members.insertOne({
//   name: "Laylo Karimova",
//   age: 30,
//   membership_date: new Date()
// });

// var mName = "Asilbek Mansurov";
// var bTitle = "Sherlok Xolms sarguzashtlari";

// var memberExists = db.members.findOne({ name: mName });
// var bookExists = db.books.findOne({ title: bTitle, available_copies: { $gt: 0 } });

// if (memberExists && bookExists) {
//   db.orders.insertOne({
//     member_name: mName,
//     book_title: bTitle,
//     order_date: new Date(),
//     quantity: 1
//   });
//   db.books.updateOne({ title: bTitle }, { $inc: { available_copies: -1 } });
//   print("Muvaffaqiyatli: Buyurtma qo'shildi va kitob soni kamaytirildi!");
// } else {
//   print("Xatolik: A'zo topilmadi yoki kitob omborda qolmagan!");
// }

// // 5
// print("--- Eng ko'p sotilgan kitoblar ---");
// db.orders.aggregate([
//   { $group: { _id: "$book_title", total_ordered: { $sum: "$quantity" } } },
//   { $sort: { total_ordered: -1 } }
// ]);

// print("--- A'zolarni yoshi bo'yicha guruhlash ---");
// db.members.aggregate([
//   { $group: { _id: "$age", count: { $sum: 1 }, members: { $push: "$name" } } },
//   { $sort: { _id: 1 } }
// ]);

// print("--- Kitoblarni janri bo'yicha guruhlash ---");
// db.books.aggregate([
//   { $group: { _id: "$genre", total_books: { $sum: 1 }, book_list: { $push: "$title" } } }
// ]);

// print("--- Jami a'zolar soni ---");
// var totalMembers = db.members.countDocuments({});
// print("Jami a'zolar: " + totalMembers);

// print("--- Eng faol xaridor (Eng ko'p kitob olgan) ---");
// db.orders.aggregate([
//   { $group: { _id: "$member_name", total_orders: { $sum: "$quantity" } } },
//   { $sort: { total_orders: -1 } },
//   { $limit: 1 }
// ]);