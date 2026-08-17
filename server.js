const express = require("express");
const path = require("path");

const app = express();

const PORT = 3000;


// ======================================
// MIDDLEWARE
// ======================================

// Serve CSS, JavaScript, Images and other
// static files from public folder

app.use(
    express.static(
        path.join(__dirname, "public")
    )
);


// Allow JSON data

app.use(express.json());


// Allow form data

app.use(express.urlencoded({
    extended: true
}));


// ======================================
// HOME PAGE
// ======================================

app.get("/", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "public",
            "views",
            "index.html"
        )
    );

});


// ======================================
// LOGIN PAGE
// ======================================

app.get("/login", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "public",
            "views",
            "login.html"
        )
    );

});


// ======================================
// SIGNUP PAGE
// ======================================

app.get("/signup", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "public",
            "views",
            "signup.html"
        )
    );

});
// ======================================
// MENU PAGE
// ======================================

app.get("/menu", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "public",
            "views",
            "menu.html"
        )
    );

});


// ======================================
// CART PAGE
// ======================================

app.get("/cart", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "public",
            "views",
            "cart.html"
        )
    );

});


// ======================================
// CHECKOUT PAGE
// ======================================

app.get("/checkout", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "public",
            "views",
            "checkout.html"
        )
    );

});


// ======================================
// ORDERS PAGE
// ======================================

app.get("/orders", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "public",
            "views",
            "orders.html"
        )
    );

});


// ======================================
// PREVIOUS ORDERS PAGE
// ======================================

app.get("/previous-orders", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "public",
            "views",
            "orders.html"
        )
    );

});


// ======================================
// PROFILE PAGE
// ======================================

app.get("/profile", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "public",
            "views",
            "profile.html"
        )
    );

});
// ======================================
// ADMIN PAGE
// ======================================

app.get("/admin", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "public",
            "views",
            "admin.html"
        )
    );

});


// ======================================
// 404 PAGE
// ======================================

app.use((req, res) => {

    res.status(404).send(`
        <div style="
            font-family:Arial;
            text-align:center;
            padding:80px;
        ">

            <h1>404 - Page Not Found</h1>

            <p>
                Sorry, the page you are looking for
                does not exist.
            </p>

            <a href="/">
                Go Back Home
            </a>

        </div>
    `);

});


// ======================================
// START SERVER
// ======================================

app.listen(PORT, () => {

    console.log(
        `✅ Server running at http://localhost:${PORT}`
    );

});