const express = require('express')
const cors = require('cors')
const connectDB = require('./db')
const User = require('./models/userschema')
const Product =require('./models/productschema')
const Cart = require("./models/cart")
const Order=require('./models/order')
const bcrypt = require('bcryptjs')
const jwt = require("jsonwebtoken");
const app = express()
app.use(express.json())
app.use(cors())
connectDB()
app.get("/", (req, res) => {
    console.log("backend works perfectly")
    res.send("backend works perfectly")
})
app.post("/signup", async (req, res) => {
    try {
        const { name, email, password, role } = req.body

        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role
        })

        await newUser.save()

        res.status(201).json({
            message: "User registered successfully",
            user: newUser
        })

    } catch (error) {
        res.status(500).json({
            message: "Error",
            error: error.message
        })
    }
})
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const existUser = await User.findOne({ email });
        if (!existUser) {
            return res.status(400).json({
                message: "User not exist, please signup"
            });
        }

        const isMatch = await bcrypt.compare(password, existUser.password);
        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: existUser._id,
                role: existUser.role   
            },
            "secretkey",
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: existUser
        });

    } catch (error) {
        res.status(500).json({
            message: "Error",
            error: error.message
        });
    }
});
app.put("/resetpassword", async (req, res) => {
    try {
        const { email, newPassword, confirmPassword } = req.body;

        if (newPassword !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        await user.save();

        res.status(200).json({
            message: "Password reset successful"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error",
            error: error.message
        });
    }
});
app.post("/addproduct", async (req, res) => {
    try {
        const { productName, price, description, category, image, stock } = req.body;
        const product = new Product({
            productName,
            price,
            description,
            category,
            image,
            stock
        });
        await product.save();
        res.status(201).json({
            message: "Product added successfully",
            product
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
app.get("/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization;
        if (!token) {
            return res.status(401).json({ message: "No token" });
        }
        const actualToken = token.split(" ")[1];
        const decoded = jwt.verify(actualToken, "secretkey");
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: "Invalid token" });
    }
};
app.post("/addtocart", authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId, quantity } = req.body;

        let cart = await Cart.findOne({ user: userId });
        if (!cart) {
            cart = new Cart({
                user: userId, 
                products: [{ product: productId, quantity }]
            });
        } else {
            const productIndex = cart.products.findIndex(
                p => p.product.toString() === productId
            );

            if (productIndex > -1) {
                cart.products[productIndex].quantity += quantity;
            } else {
                cart.products.push({ product: productId, quantity });
            }
        }

        await cart.save();

        res.status(200).json({
            message: "Product added to cart",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
app.delete("/removefromcart", authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.body;

        const cart = await Cart.findOne({ user: userId });

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        cart.products = cart.products.filter(
            p => p.product.toString() !== productId
        );

        await cart.save();

        res.status(200).json({
            message: "Product removed from cart",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
app.get("/cart", authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;

        
        const cart = await Cart.findOne({ user: userId })
            .populate("products.product"); 

        if (!cart) {
            return res.status(404).json({
                message: "Cart is empty"
            });
        }

        res.status(200).json({
            message: "Cart fetched successfully",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
app.post("/order", authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;

        const cart = await Cart.findOne({ user: userId })
            .populate("products.product");

        if (!cart || cart.products.length === 0) {
            return res.status(400).json({
                message: "Cart is empty"
            });
        }

        let total = 0;

        for (let item of cart.products) {

            if (item.product.stock < item.quantity) {
                return res.status(400).json({
                    message: `${item.product.productName} is out of stock`
                });
            }

            total += item.product.price * item.quantity;

            item.product.stock -= item.quantity;

            await item.product.save();
        }

        const order = new Order({
            user: userId,
            items: cart.products.map(item => ({
                product: item.product._id,
                quantity: item.quantity
            })),
            totalPrice: total,
            status: "Pending"
        });

        await order.save();

        cart.products = [];
        await cart.save();

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
app.get("/orders", authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;

        const orders = await Order.find({ user: userId })
            .populate("items.product");

        res.status(200).json({
            orders
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
const adminMiddleware = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Access denied. Admin only"
        });
    }
    next();
};
app.get("/admin/orders", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("items.product");

        res.status(200).json({
            orders
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
app.put("/admin/order/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { status } = req.body;

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        order.status = status;
        await order.save();

        res.status(200).json({
            message: "Order status updated",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
app.get("/product/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
app.listen(3000, () => {
    console.log("server is listening")
})