const Bill = require('../models/Bill');
const Product = require('../models/Product');

exports.getBills = async (req, res) => {
    try {
        const bills = await Bill.find({}).populate('customer').populate('items.product');
        res.json(bills);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createBill = async (req, res) => {
    const { customer, items, subTotal, gst, total } = req.body;

    try {
        // Auto deduct stock logic
        for (const item of items) {
            const product = await Product.findById(item.product);
            if (!product) return res.status(404).json({ message: `Product ${item.product} not found` });
            
            if (product.stock < item.quantity) {
                return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
            }

            product.stock -= item.quantity;
            await product.save();
        }

        const bill = await Bill.create({ customer, items, subTotal, gst, total });
        res.status(201).json(bill);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.getBillById = async (req, res) => {
    try {
        const bill = await Bill.findById(req.params.id).populate('customer').populate('items.product');
        if (!bill) return res.status(404).json({ message: 'Bill not found' });
        res.json(bill);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
