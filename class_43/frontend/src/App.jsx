
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [editId, setEditId] = useState(null);



  const datafetch = async()=>{
    try {
      const response = await axios.get(`http://localhost:8000/api/users`);
      console.log(response.data.data);
      setUsers(response.data.data)
    } catch (error) {
      console.log(error);
    }
  }


  useEffect(()=>{
    datafetch()

  } , [])




  const handleSubmit = async(e) => {
    e.preventDefault();

    try {

      if(editId){
        await axios.put(`http://localhost:8000/api/user/${editId}` , form)
        setEditId(null)
         datafetch();
        setForm({
          name:"",
          email:"",
          phone:""
        })
      }else{
         await axios.post(`http://localhost:8000/api/user` , form )
      // console.log(data);
      datafetch();
      }

    } catch (error) {
      console.log(error);
      
      
    }
  };

  const handleEdit = (user) => {
    console.log(user.name);
    
    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
    setEditId(user._id);
  };

  const handleDelete = async(id) => {
    // console.log(id);
    try {
      const datadelete = await axios.delete(`http://localhost:8000/api/user/${id}`,)
      alert("data delete sucessfully ! ")
      datafetch()
      
    } catch (error) {
      console.log(error);
      
      
    }
    
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        User Management
      </h1>

      <div className="flex flex-col md:flex-row gap-6">

        {/* Form - 30% */}
        <div className="w-full md:w-[30%] bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-5">
            {editId  ? "Edit User" : "Add User"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="block mb-1 font-medium">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Enter name"
                className="w-full border rounded-md p-2 outline-blue-500"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="Enter email"
                className="w-full border rounded-md p-2 outline-blue-500"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Phone</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
                placeholder="Enter phone"
                className="w-full border rounded-md p-2 outline-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
            >
              {editId !== null ? "Update User" : "Add User"}
            </button>

            {editId !== null && (
              <button
                type="button"
                onClick={() => {
                  setEditId(null);
                  setForm({ name: "", email: "", phone: "" });
                }}
                className="w-full bg-gray-500 text-white py-2 rounded-md"
              >
                Cancel
              </button>
            )}
          </form>
        </div>

        {/* Table - 70% */}
        <div className="w-full md:w-[70%] bg-white p-6 rounded-lg shadow overflow-x-auto">
          <h2 className="text-xl font-semibold mb-5">
            User List
          </h2>

          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="border p-3">#</th>
                <th className="border p-3">Name</th>
                <th className="border p-3">Email</th>
                <th className="border p-3">Phone</th>
                <th className="border p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center p-5 text-gray-500">
                    No users found ! 
                  </td>
                </tr>
              ) : (
                users.map((user, index) => (
                  <tr key={user._id} className="hover:bg-gray-50">
                    <td className="border p-3">{index + 1}</td>
                    <td className="border p-3">{user.name}</td>
                    <td className="border p-3">{user.email}</td>
                    <td className="border p-3">{user.phone}</td>
                    <td className="border p-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(user)}
                          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(user._id)}
                          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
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