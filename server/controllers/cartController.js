import Cart from "../Models/cart.js";

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      // If cart doesn't exist, create new cart with one item
      cart = new Cart({ userId, items: [{ productId, quantity: 1 }] });
    } else {
      // Find if item already exists in cart
      const item = cart.items.find((i) => i.productId.toString() === productId);

      if (item) {
        item.quantity += 1; // Increment quantity if exists
      } else {
        cart.items.push({ productId, quantity: 1 }); // Add new item
      }
    }

    await cart.save();
    res.json({ message: "Item added to cart", cart });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((i) => i.productId.toString() !== productId);
    await cart.save();

    res.json({ message: "Item removed from cart", cart });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Update item quantity in cart
export const updateQuantity = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find((i) => i.productId.toString() === productId);
    if (!item)
      return res.status(404).json({ message: "Item not found in cart" });

    item.quantity = quantity; // Update the quantity
    await cart.save();

    res.json({ message: "Quantity updated", cart });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// Get cart by user ID
export const getCartByUser = async (req, res) => {
  try {
    const { userId } = req.params; // Usually passed in URL: /api/cart/:userId

    const cart = await Cart.findOne({ userId }).populate("items.productId");
    // populate if you want full product details instead of just ID

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    res.json({ cart });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error", error });
  }
};
