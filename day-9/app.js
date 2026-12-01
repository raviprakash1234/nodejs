const express = require("express");
const usersRouter = require("./routes/users.routes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const morgan = require("morgan");
const requestLogger = require("./middleware/requestLogger");
const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
  }),
);
app.use(morgan("dev"));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use("/api", apiLimiter);
app.use(express.json());
app.use("/api/users", usersRouter);

app.use(requestLogger);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
