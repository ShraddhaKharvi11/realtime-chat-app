const Message = require("../models/Message");

// Send Message
const sendMessage = async (req, res) => {
    try {

        const { username, message } = req.body;

        if (!username || !message) {
            return res.status(400).json({
                success: false,
                message: "Username and Message are required"
            });
        }

        const newMessage = await Message.create({
            username,
            message
        });

        // Send message to all connected users
        const io = req.app.get("io");
        io.emit("newMessage", newMessage);

        res.status(201).json({
            success: true,
            data: newMessage
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// Get All Messages
const getMessages = async (req, res) => {

    try {

        const messages = await Message.find().sort({ createdAt: 1 });

        res.status(200).json({
            success: true,
            data: messages
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    sendMessage,
    getMessages
};