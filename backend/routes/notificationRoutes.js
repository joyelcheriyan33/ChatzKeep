const express = require("express");

const Notification = require(
  "../models/Notification"
);

const router = express.Router();

router.get("/", async (req, res) => {
  const notifications =
    await Notification.find();

  res.json(notifications);
});

module.exports = router;