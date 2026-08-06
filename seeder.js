const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// 🎯 FIX: Models ke paths exact file names se match kar diye hain ('./models/product' aur './models/users')
const Product = require('./models/product'); 
const User = require('./models/users'); 

const products = require('./data/products');
const connectDB = require('./config/db');

dotenv.config({ path: path.join(__dirname, '.env') });
connectDB();

const importData = async () => {
  try {
    await Product.deleteMany();

    const adminUser = await User.findOne({ isAdmin: true });

    const sampleProducts = products.map((product) => {
      return { 
        ...product, 
        user: adminUser ? adminUser._id : null 
      };
    });

    await Product.insertMany(sampleProducts);

    console.log('✅ Products Imported Successfully into MongoDB!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error with import: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  // Option to delete data
} else {
  importData();
}