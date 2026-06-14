const Message = require("../models/Message");

exports.sendMessage = async (req, res) => {
  console.log("BODY:", req.body);
  console.log("USER:", req.user);

  try {
    const message = await Message.create(
      req.body
    );

    res.status(201).json(message);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        {
          sender: req.user.userId,
          receiver: req.params.id,
        },
        {
          sender: req.params.id,
          receiver: req.user.userId,
        },
      ],
    });

    res.json(messages);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};