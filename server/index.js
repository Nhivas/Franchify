const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const db = require('./config/database');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Database connection
// Database connection
db.authenticate()
    .then(() => {
        console.log('Database connected...');
        return db.sync({ alter: true });
    })
    .then(() => console.log('Database synced...'))
    .catch(err => console.log('Error: ' + err));

// Load models
require('./models');

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tree', require('./routes/treeRoutes'));
app.use('/api/wallet', require('./routes/walletRoutes'));
app.use('/api/portal', require('./routes/portalRoutes'));

app.get('/', (req, res) => res.send('API Running'));

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
