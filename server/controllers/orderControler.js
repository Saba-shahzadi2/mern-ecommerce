import Order from "../Models/Order.js";
import Cart from "../Models/cart.js";
import Product from "../Models/product.js";

export const placeOrder = async (req, res) => {
  try {
    const { userId, address } = req.body;

    // Get user cart
    const cartData = await Cart.findOne({ userId }).populate("items.productId");

    if (!cartData || cartData.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Create order items
    const orderItems = cartData.items.map((item) => ({
      productId: item.productId._id,
      quantity: item.quantity,
      price: item.productId.price,
    }));

    // Calculate total
    const totalAmount = orderItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    // Deduct stock
    for (let item of cartData.items) {
      await Product.findByIdAndUpdate(item.productId._id, {
        $inc: { stock: -item.quantity },
      });
    }

    // Create order
    const newOrder = await Order.create({
      userId,
      items: orderItems,
      totalAmount,
      address,
      paymentMethod: "COD",
    });

    // Clear cart
    await Cart.findOneAndUpdate({ userId }, { items: [] });

    res.status(201).json({
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
