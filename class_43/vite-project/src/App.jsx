
import { useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    contact: "",
  });

  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setUsers(
        users.map((user) =>
          user.id === editId
            ? { ...user, ...form }
            : user
        )
      );
      setEditId(null);
    } else {
      setUsers([
        ...users,
        { id: Date.now(), ...form },
      ]);
    }

    setForm({ name: "", contact: "" });
  };

  const handleEdit = (user) => {
    setForm({
      name: user.name,
      contact: user.contact,
    });
    setEditId(user.id);
  };

  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));
    
    if (editId === id) {
      setEditId(null);
      setForm({ name: "", contact: "" });
    }
  };

  return (
    <div className="min-h-screen p-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        React CRUD Application
      </h1>

      <div className="flex flex-col md:flex-row gap-6">

        {/* FORM - 30% WIDTH */}
        <div className="w-full md:w-[30%] bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-5">
            {editId !== null ? "Edit User" : "Add User"}
          </h2>

          <form onSubmit={handleSubmit}>

            <label className="block mb-2 font-medium">
              Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full border p-3 rounded mb-4 outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <label className="block mb-2 font-medium">
              Email or Phone
            </label>

            <input
              type="text"
              placeholder="Enter email or phone"
              value={form.contact}
              onChange={(e) =>
                setForm({ ...form, contact: e.target.value })
              }
              className="w-full border p-3 rounded mb-5 outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded font-semibold"
            >
              {editId !== null ? "Update User" : "Add User"}
            </button>

            {editId !== null && (
              <button
                type="button"
                onClick={() => {
                  setEditId(null);
                  setForm({ name: "", contact: "" });
                }}
                className="w-full bg-gray-500 hover:bg-gray-600 text-white p-3 rounded mt-3"
              >
                Cancel
              </button>
            )}

          </form>
        </div>

        {/* TABLE - 70% WIDTH */}
        <div className="w-full md:w-[70%] bg-white p-6 rounded-lg shadow overflow-x-auto">

          <h2 className="text-xl font-bold mb-5">
            User Records
          </h2>

          <table className="w-full border-collapse">

            <thead>
              <tr className="bg-gray-200">
                <th className="border p-3">ID</th>
                <th className="border p-3">Name</th>
                <th className="border p-3">Email / Phone</th>
                <th className="border p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center p-5 text-gray-500"
                  >
                    No records found
                  </td>
                </tr>
              ) : (
                users.map((user, index) => (
                  <tr key={user.id} className="hover:bg-gray-50">

                    <td className="border p-3 text-center">
                      {index + 1}
                    </td>

                    <td className="border p-3">
                      {user.name}
                    </td>

                    <td className="border p-3">
                      {user.contact}
                    </td>

                    <td className="border p-3">
                      <div className="flex gap-2 justify-center">

                        <button
                          onClick={() => handleEdit(user)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(user.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded"
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}

export default App;
