import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { FaTrash } from "react-icons/fa";

export default function App() {
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState(0);
  const [balance, setBalance] = useState(0);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("1");

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    setBalance(income - expenses);
  }, [income, expenses]);

  const formSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) return;

    const newTransaction = {
      id: uuidv4(),
      title: title.trim(),
      amount: Number(amount),
      type: type,
    };

    setTransactions((prev) => [...prev, newTransaction]);

    if (type === "1") {
      setIncome((prev) => prev + Number(amount));
    } else {
      setExpenses((prev) => prev + Number(amount));
    }

    setTitle("");
    setAmount("");
    setType("1");
  };

  const onDelete = (id) => {
    const tx = transactions.find((t) => t.id === id);
    if (!tx) return;

    if (tx.type === "1") {
      setIncome((prev) => prev - tx.amount);
    } else {
      setExpenses((prev) => prev - tx.amount);
    }

    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <div 
        className="max-w-5xl mx-auto shadow-[0_0_30px_rgba(34,197,94,0.3)] bg-white rounded-3xl overflow-hidden"
      >
        
        <div className="p-8 border-b">
          <h2 className="text-3xl font-bold text-green-400">Hi, Richard</h2>
          <p className="text-gray-600 mt-1">
            Welcome back to your{" "}
            <span className="text-blue-900 font-medium">Money Manager</span>
          </p>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
          <div className="bg-emerald-50 rounded-2xl p-6 flex items-center gap-4">
            <div className="text-4xl">💰</div>
            <div>
              <p className="text-sm text-gray-500">Your Balance</p>
              <p className="text-3xl font-semibold text-emerald-700">Rs {balance}</p>
            </div>
          </div>

          <div className="bg-green-50 rounded-2xl p-6 flex items-center gap-4">
            <div className="text-4xl">📈</div>
            <div>
              <p className="text-sm text-gray-500">Total Income</p>
              <p className="text-3xl font-semibold text-green-600">Rs {income}</p>
            </div>
          </div>

          <div className="bg-red-50 rounded-2xl p-6 flex items-center gap-4">
            <div className="text-4xl">📉</div>
            <div>
              <p className="text-sm text-gray-500">Total Expenses</p>
              <p className="text-3xl font-semibold text-red-600">Rs {expenses}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 p-8 pt-0">
          {/* Add Transaction Form */}
          <div className="lg:col-span-2 bg-white border rounded-3xl p-8">
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">Add Transaction</h3>

            <form onSubmit={formSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">TITLE</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter title"
                  className="w-full px-5 py-3.5 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">AMOUNT (Rs)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-5 py-3.5 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">TYPE</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-5 py-3.5 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-base"
                >
                  <option value="1">Income</option>
                  <option value="2">Expense</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-4 rounded-2xl transition-all active:scale-95"
              >
                Add Transaction
              </button>
            </form>
          </div>

          {/* History Section */}
          <div className="lg:col-span-3 bg-white border rounded-3xl p-8">
            <h4 className="text-2xl font-semibold mb-6 text-gray-800">History</h4>

            {transactions.length === 0 ? (
              <p className="text-gray-500 text-center py-16">No transactions yet. Start adding!</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-4 font-medium text-gray-600">Title</th>
                      <th className="text-right py-4 font-medium text-gray-600">Amount</th>
                      <th className="text-center py-4 font-medium text-gray-600">Type</th>
                      <th className="w-12"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx) => (
                      <tr key={tx.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-5 font-medium text-gray-800">{tx.title}</td>
                        <td className={`py-5 text-right font-semibold ${tx.type === "1" ? "text-green-600" : "text-red-600"}`}>
                          {tx.type === "1" ? "+" : "-"} Rs {tx.amount}
                        </td>
                        <td className="py-5 text-center">
                          <span className={`px-5 py-1.5 rounded-full text-sm font-medium ${tx.type === "1" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                            {tx.type === "1" ? "Income" : "Expense"}
                          </span>
                        </td>
                        <td className="py-5">
                          <button
                            onClick={() => onDelete(tx.id)}
                            className="text-red-500 hover:text-red-700 p-2 transition-colors"
                          >
                            <FaTrash size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}