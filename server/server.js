const app = require("./app");
require("dotenv").config();
const connectDB = require("./config/db");

// Connect to database
connectDB();

const port = process.env.PORT || 8001;
app.listen(port, () => {
    console.log("Server is running on port", port);
});

process.on("SIGINT",async () => {
    await mongoose.connection.close();
    ServiceWorkerRegistration.close(() => {
        console.log("Server Stopped");
        process.exit(1);
    });
});