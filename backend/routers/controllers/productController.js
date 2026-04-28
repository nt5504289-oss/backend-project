const products = [];

const getProducts = (req, res) => {
    return res.status(200).json(products);
};

const getProductById = (req, res) => {
    const id = Number(req.params.id);
    const product = products.find((p) => p.id === id);

    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json(product);
};

const createProduct = (req, res) => {
    const { name, price } = req.body;

    if (!name || price === undefined) {
        return res.status(400).json({ message: 'name and price are required' });
    }

    const newProduct = {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        name,
        price: Number(price)
    };

    products.push(newProduct);
    return res.status(201).json(newProduct);
};

const updateProduct = (req, res) => {
    const id = Number(req.params.id);
    const product = products.find((p) => p.id === id);

    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    const { name, price } = req.body;

    if (name !== undefined) {
        product.name = name;
    }
    if (price !== undefined) {
        product.price = Number(price);
    }

    return res.status(200).json(product);
};

const deleteProduct = (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex((p) => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Product not found' });
    }

    products.splice(index, 1);
    return res.status(200).json({ message: 'Product deleted successfully' });
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
