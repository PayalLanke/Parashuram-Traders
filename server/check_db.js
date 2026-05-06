const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Customer = require('./models/Customer');
const Bill = require('./models/Bill');
const Inquiry = require('./models/Inquiry');
require('dotenv').config();

async function checkDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/parashuram_traders');
    console.log('✅ Connected to MongoDB Database: parashuram_traders\n');

    const userCount = await User.countDocuments();
    const productCount = await Product.countDocuments();
    const customerCount = await Customer.countDocuments();
    const billCount = await Bill.countDocuments();
    const inquiryCount = await Inquiry.countDocuments();

    console.log(`📊 Current Database Stats:`);
    console.log(`--------------------------`);
    console.log(`Users:      ${userCount}`);
    console.log(`Products:   ${productCount}`);
    console.log(`Customers:  ${customerCount}`);
    console.log(`Bills:      ${billCount}`);
    console.log(`Inquiries:  ${inquiryCount}`);
    console.log(`--------------------------`);

    if (userCount > 0) {
        const users = await User.find({}).select('name email role -_id');
        console.log('\n👤 Recent Users:', users);
    }

    process.exit(0);
  } catch (err) {
    console.error('❌ Error connecting to database:', err.message);
    process.exit(1);
  }
}

checkDB();
