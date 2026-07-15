import { useEffect, useState } from "react";
import { getUser, UpdateUser, Deleteuser } from "../../api/service/User.api";
import toast from "react-hot-toast";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getUser();
      setUsers(data?.data || []);
    } catch (err) {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleRole = async (id, role) => {
    try {
      await UpdateUser(id, { role });
      toast.success("Role updated");
      load();
    } catch (err) {
      toast.error("Update failed");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this user?")) return;
    try {
      await Deleteuser(id);
      toast.success("Deleted");
      load();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="bg-white rounded shadow p-6">
      <h1 className="text-2xl font-semibold mb-4">Users</h1>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <table className="w-full text-left">
          <thead>
            <tr>
              <th className="pb-2">Name</th>
              <th className="pb-2">Email</th>
              <th className="pb-2">Role</th>
              <th className="pb-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id || u.id}>
                <td className="py-2">{u.name}</td>
                <td className="py-2">{u.email}</td>
                <td className="py-2">{u.role}</td>
                <td className="py-2">
                  <select defaultValue={u.role} onChange={(e) => handleRole(u._id || u.id, e.target.value)} className="border px-2 py-1 mr-2">
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                  </select>
                  <button className="text-red-600" onClick={() => handleDelete(u._id || u.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
