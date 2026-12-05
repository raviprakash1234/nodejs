const express = require("express");

const controller = require("../controllers/users.controller");

const router = express.Router();

router.get("/", controller.list);
router.get("/:id", controller.getById);
router.post("/", controller.create);
router.put("/:id", controller.replace);
router.patch("/:id", controller.update);
router.delete("/:id", controller.remove);

router.get("/async-error", async (req, res, next) => {
  try {
    await Promise.reject(new Error("Async test error"));
  } catch (err) {
    next(err);
  }
});
router.get("/manual-error", (req, res, next) => {
  next(new Error("Manual test error"));
});

module.exports = router;
