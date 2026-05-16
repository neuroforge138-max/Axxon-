const express = require('express');
const mysql = require('mysql2');
const nodemailer = require('nodemailer');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Your MySQL username
    password: 'your_password', // Your MySQL password
    database: 'axxon_db'
});

// 1. ADMIN OVERRIDE (Only Ahmad with code 2712)
app.post('/api/admin/system-update', (req, res) => {
    const { code, targetField, newValue } = req.body;
    if (code !== '2712') return res.status(403).send("ACCESS DENIED");

    const query = `UPDATE admin_controls SET ${targetField} = ? WHERE id = 1`;
    db.query(query, [newValue], (err) => {
        if (err) return res.status(500).send(err);
        res.json({ status: "Success", msg: `Field ${targetField} updated by Admin.` });
    });
});

// 2. BOT TOGGLE (Shut down or turn on anybody's bot)
app.post('/api/admin/toggle-bot', (req, res) => {
    const { code, clientWallet, status } = req.body;
    if (code !== '2712') return res.status(403).send("ACCESS DENIED");

    db.query("UPDATE clients SET bot_status = ? WHERE wallet_address = ?", [status, clientWallet], (err) => {
        if (err) return res.status(500).send(err);
        res.json({ status: `Bot for ${clientWallet} is now ${status ? 'ON' : 'OFF'}` });
    });
});

// 3. SUBSCRIPTION NOTIFIER
app.post('/api/subscribe', (req, res) => {
    const { wallet, plan } = req.body;
    
    // Alert Ahmad via email
    let transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: 'your_system_email', pass: 'your_app_pass' }});
    transporter.sendMail({
        from: 'AXXON ENGINE',
        to: 'neuroforge138@gmail.com',
        subject: `🚨 NEW SUB: ${plan}`,
        text: `Client ${wallet} has just paid for the ${plan} plan.`
    });

    res.json({ status: "Pending verification" });
});

app.listen(5000, () => console.log('AXXON ENGINE ONLINE ON PORT 5000'));
