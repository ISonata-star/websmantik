const { randomUUID } = require("crypto");

const tasks = [];

// GET /
exports.list = (req, res) => {
    res.json(tasks);
};

// GET /:id
exports.detail = (req, res) => {
    const task = tasks.find(t => t.id === req.params.id);

    if (!task) {
        return res.status(404).json({
            message: "Task tidak ditemukan"
        });
    }

    res.json(task);
};

// POST /
exports.create = (req, res) => {
    const { title } = req.body;

    
    if (!title) {
        return res.status(400).json({
            message: "Title wajib diisi"
        });
    }

    if (title.length > 120) {
        return res.status(400).json({
            message: "Title maksimal 120 karakter"
        });
    }

    const task = {
        id: randomUUID(),
        title,
        done: false,
        createdAt: Date.now()
    };

    tasks.unshift(task);

    res.status(201).json(task);
};

// PATCH /:id
exports.update = (req, res) => {
    const task = tasks.find(t => t.id === req.params.id);

    if (!task) {
        return res.status(404).json({
            message: "Task tidak ditemukan"
        });
    }

    const { title, done } = req.body;

    if (title !== undefined) task.title = title;
    if (done !== undefined) task.done = done;

    res.json(task);
};

// DELETE /:id
exports.remove = (req, res) => {
    const index = tasks.findIndex(t => t.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: "Task tidak ditemukan"
        });
    }

    const deleted = tasks.splice(index, 1)[0];

    res.json(deleted);
};

// TEST ERROR 500
exports.testError = (req, res, next) => {
    try {
        // sengaja bikin error
        let data = undefinedVariable;
        res.json(data);
    } catch (err) {
        next(err); // kirim ke error handler
    }
};