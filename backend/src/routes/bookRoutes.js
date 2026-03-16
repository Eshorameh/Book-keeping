import express from 'express';
import cloudinary from '../libs/cloudinary.js';
import Book from '../models/Book.js';
import protectRoute from '../middleware/auth.middleware.js';
const router = express.Router();

router.get("/", protectRoute, async (req, res) => {
    
    try {
        const {title, caption, image, rating} = req.body;
        if (!title || !caption || !image || !rating) {
            return res.status(400).json({ message: "All fields are required" });
        }

        //upload image to cloudinary
        const uploadResponse = await cloudinary.uploader.upload(image)
        const imageUrl = uploadResponse.secure_url;
        //save book to database
        const newBook = new Book({
            title,
            caption,
            image: imageUrl,  
            rating,
            user: req.user._id,
        });
        await newBook.save();
        res.status(201).json({ message: "Book created successfully", book: newBook });
    } catch (error) {
        console.error("Error creating book:", error);
        res.status(500).json({ message: "Error creating book", error: error.message });
    }
});

   

//pagination => loading
router.get("/", async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;
        const books = await Book.find()
        .sort({ createdAt: -1 })
        .skip(0)
        .limit(limit)
        .populate("user", "username profileImage");

        const total = await Book.countDocuments();

        res.send({
            books,
            currentPage: page,
            totalBooks: total,
            totalPages: Math.ceil(total / limit)
        });

    } catch (error) {
        console.error("Error fetching all books:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

// get recommended books by login user
router.get("/user", protectRoute, async (req, res) => {
    try {
        const books = await Book.find({ user: req.user._id })
        .sort({ createdAt: -1 });
    } catch (error) {
        console.error("Error fetching user books:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});



router.delete("/:id", protectRoute, async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        // Check if the user is the creator of the book
        if (book.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Unauthorized to delete this book" });
        }


        // Delete the image from Cloudinary
        if(book.image && book.image.includes("res.cloudinary.com")) {
            try{
                const publicId = book.image.split("/").pop().split(".")[0]; // Extract public ID from URL
                await cloudinary.uploader.destroy(publicId);
            } catch (deleteError) {
                console.log("Error deleting image from Cloudinary:", deleteError);
            }
        }

        await cloudinary.uploader.destroy(publicId);
        // Delete the book
        await book.deleteOne();

        res.json({ message: "Book deleted successfully" });
    } catch (error) {
        console.error("Error deleting book:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

export default router;
