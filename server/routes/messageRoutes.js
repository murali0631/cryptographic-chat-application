const express = require("express");

const Message = require("../models/Message");
const authMiddleware =
    require("../middleware/authMiddleware");

const router = express.Router();

/*
=================================
SEND MESSAGE
=================================
*/
router.post(
    "/send",
    authMiddleware,
    async (req, res) => {
        try {
            const {
                receiver,
                encryptedMessage
            } = req.body;

            const message =
                new Message({
                    sender:
                        req.user.userId,
                    receiver,
                    encryptedMessage
                });

            await message.save();

            res.status(201).json({
                message:
                    "Message sent"
            });

        } catch (error) {
            res.status(500).json({
                error:
                    error.message
            });
        }
    }
);

/*
=================================
GET CHAT HISTORY
=================================
*/
router.get(
    "/:userId",
    authMiddleware,
    async (req, res) => {
        try {
            const currentUser =
                req.user.userId;

            const otherUser =
                req.params.userId;

            const messages =
                await Message.find({
                    $or: [
                        {
                            sender:
                                currentUser,
                            receiver:
                                otherUser
                        },
                        {
                            sender:
                                otherUser,
                            receiver:
                                currentUser
                        }
                    ]
                }).sort({
                    createdAt: 1
                });

            res.json(messages);

        } catch (error) {
            res.status(500).json({
                error:
                    error.message
            });
        }
    }
);

module.exports = router;