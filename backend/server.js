const express = require("express");
const sql = require("mssql");
const bcrypt = require("bcrypt");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// CHANGE THESE VALUES TO YOUR SQL SERVER
const config = {
    user: 'abdo',
    password: '1234',
    server: 'DESKTOP-BBJAP8I',
    database: 'MuseumDB',
    options: {
        trustServerCertificate: true
    }
};

// REGISTER
app.post("/api/register", async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
        return res.status(400).send("Missing fields");

    try {
        let pool = await sql.connect(config);
        let hashed = await bcrypt.hash(password, 10);

        await pool.request()
            .input("Name", sql.VarChar, name)
            .input("Email", sql.VarChar, email)
            .input("Password", sql.VarChar, hashed)
            .query("INSERT INTO Users (Name, Email, Password) VALUES (@Name, @Email, @Password)");

        res.send("Registered Successfully");
    } catch (e) {
        console.log(e);
        res.status(500).send("DB Error");
    }
});

// LOGIN
app.post("/api/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        let pool = await sql.connect(config);
        let result = await pool.request()
            .input("Email", sql.VarChar, email)
            .query("SELECT * FROM Users WHERE Email = @Email");

        if (result.recordset.length === 0)
            return res.status(401).send("Email not found");

        let user = result.recordset[0];
        let match = await bcrypt.compare(password, user.Password);

        if (!match)
            return res.status(401).send("Wrong password");

        res.send("Login Successful");
    } catch (e) {
        console.log(e);
        res.status(500).send("DB Error");
    }
});

app.listen(3000, () => {
    console.log("Backend running on port 3000");
});
