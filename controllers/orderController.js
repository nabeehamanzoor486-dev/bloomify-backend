const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Place an order
// @route   POST /api/orders
// @access  Private
exports.placeOrder = async (req, res) => {
  try {
    const { products } = req.body;

    // Validate input
    if (!products || products.length === 0) {
      return res.status(400).json({ message: 'Please provide products for the order' });
    }

    let totalPrice = 0;
    const orderProducts = [];

    // Validate and calculate total price
    for (const item of products) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(404).json({ message: `Product with id ${item.product} not found` });
      }

      if (!item.quantity || item.quantity <= 0) {
        return res.status(400).json({ message: 'Please provide valid quantity' });
      }

      totalPrice += product.price * item.quantity;
      orderProducts.push({
        product: product._id,
        quantity: item.quantity,
      });
    }

    // Create order
    const order = new Order({
      user: req.user._id,
      products: orderProducts,
      totalPrice,
    });

    await order.save();
    await order.populate('user products.product');

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all orders (Admin) or user's orders (User)
// @route   GET /api/orders
// @access  Private
exports.getOrders = async (req, res) => {
  try {
    let orders;

    if (req.user.isAdmin) {
      // Admin can see all orders
      orders = await Order.find().populate('user products.product');
    } else {
      // Users can only see their own orders
      orders = await Order.find({ user: req.user._id }).populate('products.product');
    }

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user products.product');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if user is owner of order or admin
    if (order.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Not authorized to view this order' });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status (Admin only)
// @route   PUT /api/orders/:id
// @access  Private/Admin
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: 'Please provide order status' });
    }

    let order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.status = status;
    order.updatedAt = Date.now();
    await order.save();
    await order.populate('user products.product');

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      data: order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
