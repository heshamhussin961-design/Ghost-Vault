const express = require('express');
const path = require('path');
const { v4: uuidv4 } = require('uuid'); // مكتبة توليد أرقام عشوائية
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// هنا هنخزن الرسائل في "الذاكرة" (RAM) مش داتابيز دائمة
// عشان لما السيرفر يطفي، كل حاجة تتمسح (أمان زيادة)
const secrets = {};

// 1. API لإنشاء رسالة جديدة
app.post('/api/create', (req, res) => {
    const { message } = req.body;
    const id = uuidv4(); // توليد كود عشوائي فريد
    secrets[id] = message; // تخزين الرسالة
    res.json({ id }); // إرسال الكود للمستخدم
});

// 2. API لقراءة الرسالة (وحذفها فوراً)
app.get('/api/read/:id', (req, res) => {
    const { id } = req.params;

    if (secrets[id]) {
        const message = secrets[id];
        delete secrets[id]; // 💥 تدمير الرسالة فوراً بعد القراءة
        res.json({ success: true, message });
    } else {
        res.json({ success: false, error: "This message has self-destructed or never existed." });
    }
});

// تشغيل الموقع
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`👻 Ghost Vault running on port ${PORT}`));