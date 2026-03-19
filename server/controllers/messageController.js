const Message = require("../models/Message");
const { getReceiverSocketId, io } = require("../lib/socket");
const User = require("../models/User");
const cloudinary = require("../config/cloudinary");

const getUsersForSideBar = async (req, res) => {
    try {
        const loggedInUserId = req.user._id;

        // ดึงรายชื่อผู้ใช้ทั้งหมด ยกเว้นตัวเอง
        const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");

        res.status(200).json({ filteredUsers });
    }catch (error) {
        res.status(500).json({ message: "Internal Server Error while fetching users for sidebar" });
    }
}

const getMessages = async (req, res) => {
    try {
        const myId = req.user._id;
        const { id : userToChat } = req.params;
        const message  = await Message.find({
            $or: [
                { sender: myId, recipient: userToChat },
                { sender: userToChat, recipient: myId }
            ]
        }).sort({ createdAt: 1 })
        res.status(200).json({ message });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error while fetching messages" });
    }
}

const sendMessage = async (req, res) => {
    try {
        const sender = req.user._id;
        const { id : recipient } = req.params;
        if (!recipient) {
            return res.status(400).json({ message: "Recipient ID is required" });
        }

        const { text,file } = req.body;
        let fileUrl = "";
        if (file) {
    const uploadResponse = await cloudinary.uploader.upload(file, {
        folder: "chat",
        resource_type: "image"
    });

    fileUrl = uploadResponse.secure_url;
}

        const newMessage = new Message({
            sender,
            recipient,
            text,
            file: fileUrl
        })

        const savedMessage = await newMessage.save();

        const receiverSocketId = getReceiverSocketId(recipient.toString());

        if(receiverSocketId){
            io.to(receiverSocketId).emit("newMessage", savedMessage);
        }

        io.to(req.user.socketId).emit("newMessage", savedMessage);

        res.status(201).json({ message: "Message sent successfully", savedMessage });
    }catch (error) {
    console.error("SEND MESSAGE ERROR:", error);

    res.status(500).json({
        message: "Internal Server Error while sending message"
    });
}
}

const messageController = {
    getUsersForSideBar,
    getMessages,
    sendMessage
}

module.exports = messageController;