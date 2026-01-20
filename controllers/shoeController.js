const shoeService = require('../services/shoeService');

const getShoes = async (req, res) => {
  try {
    const shoes = await shoeService.getAllShoes();
    res.json(shoes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createShoe = async (req, res) => {
  try {
    const { name, brand } = req.body;

    if (!name || !brand) {
      return res.status(400).json({ error: 'Name and brand are required' });
    }

    const shoe = await shoeService.createShoe(name, brand);
    res.status(201).json(shoe);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteShoe = async (req, res) => {
  try {
    const { id } = req.params;

    const shoe = await shoeService.getShoeById(id);
    if (!shoe) {
      return res.status(404).json({ error: 'Shoe not found' });
    }

    await shoeService.deleteShoe(id);
    res.status(200).json({ message: 'Shoe deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getShoes,
  createShoe,
  deleteShoe,
};
