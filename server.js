const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Set view engine to EJS
app.set('view engine', 'ejs');
app.set('views', __dirname); // Views are in the root directory

// Serve static files from 'public' directory
app.use(express.static(path.join(__dirname, 'public')));
// Also serve images from root if they are still there, or move them. 
// For now, assuming images might still be in root or we need to move them too.
// The user didn't explicitly ask to move images, but for a clean structure we should.
// Let's keep the root static for now to avoid breaking existing image links until we fix them.
app.use(express.static(__dirname));

// Define routes for all EJS files
// This is a basic mapping. You might want to group these or make them more dynamic.

const pages = [
    'about', 'about_ka', 'cellar', 'cellar_dashboard (1)', 'cellar_dashboard_ka (1)',
    'cellar_ka', 'change_password', 'contact', 'contact_ka', 'disease_forecast',
    'disease_forecast_ka', 'edit_qr', 'edit_qr_ka', 'elabel', 'elabel_QR', 'elabel_ka',
    'engineering_test_dashboard', 'faq', 'faq_ka', 'footer', 'footerka', 'header',
    'headerka', 'home', 'home_ka', 'invoice', 'landing', 'landing_ka', 'layout',
    'login', 'login_ka', 'my_QR_codes', 'my_QR_codes_ka', 'password-recovery',
    'profile', 'profile_ka', 'qr', 'qr_ka', 'redirect_login', 'redirect_login_ka',
    'register', 'register_ka', 'reset-password',
    'terms', 'terms_ka', 'weather_monitoring', 'weather_monitoring_ka'
];

// Home route
app.get('/', (req, res) => {
    res.render('home');
});

// Explicitly map /services to services.ejs
app.get('/services', (req, res) => {
    res.render('services');
});

app.get('/services_ka', (req, res) => {
    res.render('services_ka');
});

// Dynamic route handler for other pages
pages.forEach(page => {
    // Handle filenames with spaces or special chars if necessary, 
    // but for now mapping directly to route names, replacing spaces with underscores or similar if needed.
    // For simplicity, we'll just expose them as is or cleaned up.

    let routeName = page.replace(/\s+/g, '_').replace(/[()]/g, '');

    app.get(`/${routeName}`, (req, res) => {
        res.render(page);
    });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
// Trigger restart
