import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const EXPENSES_FILE = path.join(__dirname, '..', 'storage', 'expenses.json');
const CATEGORIES_FILE = path.join(__dirname, '..', 'storage', 'categories.json');

// Get all expenses
app.get('/expenses', (req, res) => {
  fs.readFile(EXPENSES_FILE, 'utf8', (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to read expenses file' });
    }
    try {
      res.json(JSON.parse(data));
    } catch (parseError) {
      // If file is empty or invalid, return valid empty array
      res.json([]);
    }
  });
});

// Add new expense
app.post('/expenses', (req, res) => {
  const newTransaction = req.body;
  console.log('Received transaction:', newTransaction);
  
  fs.readFile(EXPENSES_FILE, 'utf8', (err, data) => {
    if (err && err.code !== 'ENOENT') {
      console.error(err);
      return res.status(500).json({ error: 'Failed to read expenses file' });
    }
    
    let expenses = [];
    if (data) {
      try {
        expenses = JSON.parse(data);
      } catch (e) {
        console.error('JSON parse error:', e);
      }
    }
    
    // Auto-increment ID if needed (though client can send ID)
    if (!newTransaction.id) {
        newTransaction.id = Date.now();
    }
    
    expenses.push(newTransaction);
    
    fs.writeFile(EXPENSES_FILE, JSON.stringify(expenses, null, 2), (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Failed to save transaction' });
      }
      res.json({ message: 'Transaction saved successfully', transaction: newTransaction });
    });
  });
});

// Delete transaction
app.delete('/expenses/:id', (req, res) => {
  const idToDelete = parseInt(req.params.id);

  fs.readFile(EXPENSES_FILE, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading expenses file:', err);
      return res.status(500).json({
        error: 'Failed to read expenses file',
        details: err.message,
        stack: err.stack
      });
    }

    let expenses = [];
    try {
      expenses = JSON.parse(data);
    } catch (parseError) {
      console.error('Error parsing expenses data:', parseError);
      console.error('File contents:', data);
      return res.status(500).json({
        error: 'Failed to parse expenses data',
        details: parseError.message,
        stack: parseError.stack
      });
    }

    const index = expenses.findIndex(t => Number(t.id) === idToDelete);
    if (index === -1) {
      console.error(`Transaction ID ${idToDelete} NOT FOUND in expenses`);
      return res.status(404).json({
        error: 'Transaction not found',
        attemptedId: idToDelete,
        currentIds: expenses.map(t => t.id)
      });
    }

    const deletedTransaction = expenses.splice(index, 1)[0];

    fs.writeFile(EXPENSES_FILE, JSON.stringify(expenses, null, 2), (writeErr) => {
      if (writeErr) {
        console.error('Error writing updated expenses file:', writeErr);
        return res.status(500).json({
          error: 'Failed to delete transaction',
          details: writeErr.message,
          stack: writeErr.stack
        });
      }

      console.log(`Transaction ID ${idToDelete} deleted successfully`);
      res.json({
        message: 'Transaction deleted successfully',
        deleted: deletedTransaction
      });
    });
  });
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
