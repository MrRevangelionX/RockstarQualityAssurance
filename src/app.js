const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');
const session = require('express-session');
const flash = require('express-flash');
const methodOverride = require('method-override');

const qcRoutes = require('./routes/qcRoutes');
const viewRoutes = require('./routes/viewRoutes');

const app = express();

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// Session & Flash
app.use(session({
    secret: 'rockstar-qc-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 * 60 } // 1 hora
}));
app.use(flash());

// Global variables for views
app.use((req, res, next) => {
    res.locals.success_msg = req.flash('success_msg');
    res.locals.error_msg = req.flash('error_msg');
    res.locals.currentPath = req.path;
    next();
});

// Routes
app.use('/', viewRoutes);
app.use('/api', qcRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        environment: process.env.NODE_ENV,
        timestamp: new Date().toISOString()
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('error', {
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('error', {
        message: 'Página no encontrada',
        error: {}
    });
});

module.exports = app;