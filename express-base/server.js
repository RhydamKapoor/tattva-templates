import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import http from "http";
import {Server} from 'socket.io'
import '@dotenvx/dotenvx'
dotenv.config();

const app = express()

const server = http.createServer(app);

const allowedOrigins = [process.env.CLIENT_URL]
const cors_function = (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
    }else {
        callback(new Error('Not allowed by CORS'))
    }
}

app.use(cors({
    origin: cors_function,
    credentials: true,
    methods: ["GET","POST","PUT","DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "x-retry"],
}))

export const io = new Server(server, {
    cors: {
        origin: cors_function,
        credentials: true,
        methods: ["GET","POST","PUT","DELETE"]
    }
});

// When user connects
io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  // Send welcome message
  socket.emit("welcome", "Hello from server!");

  socket.on("testing", (data) => {
    console.log("Received testing message:", data);
    socket.emit("testing_response", "Testing response from server!");
  });

  // When user disconnects
  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

app.get('/', (req, res) => {
    res.send('Hello World! Its nodemon')
})

app.use(express.json());

server.listen(5000, () => {
    console.log('Server is running on port 5000');
})