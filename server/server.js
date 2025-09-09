const express = require('express');
const http = require('http');
const cors = require('cors');
const PORT = process.env.PORT || 7654;

const app = express();

app.use(cors());
app.use(express.json());

let timers = [
    {id: "1", start: Date.now(), elapsed: 0, name: "Timer1"},
];

function formatTime(seconds) {
    const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
}
function getElapsedTime(timer){
    return timer.elapsed + Math.floor((Date.now() - timer.start) / 1000)
}


// Получить список таймеров
app.get('/list', (req, res) => {
    const now = Date.now();
    res.json(timers.map(elem => ({
        id: elem.id,
        start: elem.start,
        name: elem.name,
        elapsed: formatTime(getElapsedTime(elem))
    })))
})

// Создать новый таймер
app.post('/create', (req, res) => {
    const name = req.body.name
    const newTimer = {
        id: Date.now().toString(),
        start: Date.now(),
        elapsed: 0,
        name: name
    }
    timers.push(newTimer)
    res.json(newTimer)
});

// Обновить таймер
app.patch('/reset/:id', (req, res) => {
    const id = req.params.id

    console.log("id", id)
    const timer = timers.find(elem => elem.id === id)
    if (!timer) {
        return res.status(404).send('Timer not found')
    }
    timer.start = Date.now();
    timer.elapsed = 0;
    res.json(timer)
});

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});