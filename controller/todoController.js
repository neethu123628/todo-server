const Todo = require('../models/todoModel');

/* ================= ADD TODO ================= */
exports.addTodo = async (req, res) => {
  try {
    const { title } = req.body;
    console.log('Adding todo for userId:', req.userId);

    if (!title) return res.status(400).json({ message: 'Todo title is required' });
    if (!req.userId) return res.status(400).json({ message: 'User ID is missing' });

    const todo = new Todo({
      title,
      userId: req.userId,
      completed: false
    });

    const savedTodo = await todo.save();
    res.status(201).json(savedTodo);
  } catch (error) {
    console.error('Error in addTodo:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/* ================= GET ALL TODOS (user-specific) ================= */
exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(todos);
  } catch (error) {
    console.error('Error in getTodos:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/* ================= GET TODAY'S 5 RANDOM TODOS (all users) ================= */
exports.getTodayTodos = async (req, res) => {
  try {
    const todos = await Todo.aggregate([
      { $match: { completed: false } },
      { $sample: { size: 5 } }
    ]);
    res.json(todos);
  } catch (error) {
    console.error('Error in getTodayTodos:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/* ================= COMPLETE TODO ================= */
exports.completeTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { completed: true },
      { new: true }
    );
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.json(todo);
  } catch (error) {
    console.error('Error in completeTodo:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/* ================= DELETE TODO ================= */
exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    console.error('Error in deleteTodo:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
