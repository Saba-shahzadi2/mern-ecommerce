import Address from "../Models/Address.js";

// Save Address API
export const saveAddress = async (req, res) => {
  try {
    const address = await Address.create(req.body);
    res.json({ message: "Address saved successfully", address });
  } catch (error) {
    res.status(500).json({ message: "Error saving address" });
  }
};

// Get Address API
export const getAddress = async (req, res) => {
  try {
    const addresses = await Address.find({ userId: req.params.userId });
    res.json(addresses); // ✅ frontend کو data send کریں
  } catch (error) {
    res.status(500).json({ message: "Error fetching addresses" });
  }
};
