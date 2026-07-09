import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to Database
connectDB();

// Basic route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Routes will be mounted here
import projectRoutes from './routes/projectRoutes';
app.use('/api/projects', projectRoutes);
// app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
