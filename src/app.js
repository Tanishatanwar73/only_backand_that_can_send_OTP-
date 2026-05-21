const express = require("express");

const cors = require("cors");

const morgan = require("morgan");

const cookieParser = require("cookie-parser");



// ROUTES
const authRoutes = require("./routes/auth.routes");

const userRoutes = require("./routes/user.routes");

const courseRoutes = require("./routes/course.routes");

const enrollmentRoutes = require("./routes/enrollment.routes");

const assignmentRoutes = require("./routes/assignment.routes");

const adminRoutes = require("./routes/admin.routes");



// MIDDLEWARES
const limiter = require(
    "./middlewares/rateLimit.middleware"
);

const {
    notFound
} = require(
    "./middlewares/notFound.middleware"
);

const {
    errorHandler
} = require(
    "./middlewares/error.middleware"
);



// SWAGGER
const swaggerDocs = require("./config/swagger");



const app = express();



// BODY PARSER
app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));



// CORS
app.use(cors());



// COOKIE PARSER
app.use(cookieParser());



// MORGAN LOGGER
app.use(morgan("dev"));



// RATE LIMITER
app.use(limiter);



// STATIC FOLDER
app.use("/uploads", express.static("uploads"));



// HOME ROUTE
app.get("/", (req, res) => {

    res.status(200).json({

        success: true,

        message: "NGSkillForge Backend Running"

    });

});



// API ROUTES
app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/enrollments", enrollmentRoutes);

app.use("/api/assignments", assignmentRoutes);

app.use("/api/admin", adminRoutes);



// SWAGGER DOCS
swaggerDocs(app);



// 404 HANDLER
app.use(notFound);



// GLOBAL ERROR HANDLER
app.use(errorHandler);



module.exports = app;