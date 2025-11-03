// "use client";
// import { useState } from "react";

// export default function AddCustomer() {
//   const [form, setForm] = useState({ name: "", phone: "", city: "" });
//   const [msg, setMsg] = useState("");

//   const handleSubmit = async (e:any) => {
//     e.preventDefault();
//     const res = await fetch("/api/customner_api", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });
//     const data = await res.json();
//     if (data.success) {
//       setMsg("Customer added successfully!");
//       setForm({ name: "", phone: "", city: "" });
//     } else {
//       setMsg("Error adding customer");
//     }
//   };

//   return (
//     <div className="p-6 max-w-md mx-auto">
//       <h1 className="text-xl font-bold mb-4">Add New Customer</h1>
//       <form onSubmit={handleSubmit} className="space-y-3">
//         <input
//           className="border p-2 w-full"
//           placeholder="Customer Name"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//         />
//         <input
//           className="border p-2 w-full"
//           placeholder="Phone Number"
//           value={form.phone}
//           onChange={(e) => setForm({ ...form, phone: e.target.value })}
//         />
//         <input
//           className="border p-2 w-full"
//           placeholder="City"
//           value={form.city}
//           onChange={(e) => setForm({ ...form, city: e.target.value })}
//         />
//         <button className="bg-blue-600 text-white px-4 py-2 rounded">
//           Save
//         </button>
//       </form>
//       {msg && <p className="mt-3 text-green-600">{msg}</p>}
//     </div>
//   );
// }


"use client";
import { useState, useEffect } from "react";

export default function AddCustomer() {
  const [form, setForm] = useState({ name: "", phone: "", city: "" });
  const [msg, setMsg] = useState("");
  const [customers, setCustomers] = useState([]);

  // ✅ Fetch all customers from backend
  const fetchCustomers = async () => {
    const res = await fetch("/api/customner_api");
    const data = await res.json();
    if (data.success) setCustomers(data.data);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // ✅ Handle form submit
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/customner_api", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();

    if (data.success) {
      setMsg("✅ Customer added successfully!");
      setForm({ name: "", phone: "", city: "" });
      fetchCustomers(); // refresh list
    } else {
      setMsg("❌ Error adding customer");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">Add New Customer</h1>

      <form onSubmit={handleSubmit} className="space-y-3 mb-6">
        <input
          className="border p-2 w-full rounded"
          placeholder="Customer Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="border p-2 w-full rounded"
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <input
          className="border p-2 w-full rounded"
          placeholder="City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
          Save
        </button>
      </form>

      {msg && <p className="mb-4 text-green-600 font-semibold">{msg}</p>}

      <h2 className="text-lg font-semibold mb-2">📋 Customer List</h2>
      <table className="w-full border border-gray-300 text-sm">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Phone</th>
            <th className="p-2 border">City</th>
          </tr>
        </thead>
        <tbody>
          {customers.length > 0 ? (
            customers.map((c: any) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="p-2 border text-center">{c.id}</td>
                <td className="p-2 border">{c.name}</td>
                <td className="p-2 border">{c.phone}</td>
                <td className="p-2 border">{c.city}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="p-3 text-center text-gray-500">
                No customers yet
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
