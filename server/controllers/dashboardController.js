const Bill = require('../models/Bill');
const Product = require('../models/Product');
const Customer = require('../models/Customer');
const Inquiry = require('../models/Inquiry');

exports.getDashboardStats = async (req, res) => {
    try {
        const user = req.user;
        
        // --- CUSTOMER LOGIC ---
        if (user.role === 'customer') {
            const customerRecord = await Customer.findOne({ name: user.name });
            let customerBills = [];
            
            if (customerRecord) {
                customerBills = await Bill.find({ customer: customerRecord._id }).populate('items.product');
            }

            const myInquiries = await Inquiry.countDocuments({ email: user.email });
            
            const totalPurchases = customerBills.length;
            const totalSpent = customerBills.reduce((acc, bill) => acc + bill.total, 0);

            return res.json({
                customerStats: {
                    totalPurchases,
                    activeInquiries: myInquiries,
                    totalSpent
                },
                customerHistory: customerBills.map(b => ({
                    id: b._id.toString().substring(0, 8).toUpperCase(),
                    date: new Date(b.date).toLocaleDateString(),
                    total: `₹${b.total.toFixed(2)}`,
                    itemsCount: b.items.length
                }))
            });
        }
        
        // --- ADMIN LOGIC ---
        // Total Sales & Revenue
        const bills = await Bill.find({});
        const totalRevenue = bills.reduce((acc, bill) => acc + bill.total, 0);
        const totalOrders = bills.length;

        // Total Products & Low Stock
        const products = await Product.find({});
        const totalProducts = products.length;
        const lowStockCount = products.filter(p => p.stock < 10).length;

        // Monthly Sales for Chart (Group by month)
        const monthlySales = Array(6).fill(0);
        const monthNames = [];
        
        for (let i = 5; i >= 0; i--) {
            const d = new Date();
            d.setMonth(d.getMonth() - i);
            monthNames.push(d.toLocaleString('default', { month: 'short' }));
        }

        bills.forEach(bill => {
            const billDate = new Date(bill.date);
            const now = new Date();
            const diffMonths = (now.getFullYear() - billDate.getFullYear()) * 12 + now.getMonth() - billDate.getMonth();
            
            if (diffMonths >= 0 && diffMonths < 6) {
                monthlySales[5 - diffMonths] += bill.total;
            }
        });

        const salesChartData = monthNames.map((name, index) => ({
            name,
            total: monthlySales[index]
        }));

        // Top selling products logic
        const productSales = {};
        bills.forEach(bill => {
            bill.items.forEach(item => {
                if (!productSales[item.product]) {
                    productSales[item.product] = 0;
                }
                productSales[item.product] += item.quantity;
            });
        });

        // Map product names
        const topProductsData = [];
        for (const [id, qty] of Object.entries(productSales)) {
            const prod = products.find(p => p._id.toString() === id.toString());
            if (prod) {
                topProductsData.push({ name: prod.name, sales: qty });
            }
        }
        
        topProductsData.sort((a, b) => b.sales - a.sales);
        const topProducts = topProductsData.slice(0, 5); // top 5

        // Recent Activity
        const recentBills = await Bill.find({}).sort({ date: -1 }).limit(5).populate('customer');
        const recentActivity = recentBills.map(bill => ({
            id: bill._id.toString().substring(0, 8).toUpperCase(),
            customer: bill.customer ? bill.customer.name : 'Unknown',
            amount: `₹${bill.total.toFixed(2)}`,
            status: 'Completed',
            date: new Date(bill.date).toLocaleString()
        }));

        res.json({
            stats: { totalRevenue, totalOrders, totalProducts, lowStockCount },
            salesData: salesChartData,
            topProducts,
            recentActivity
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
