import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          User List
        </h2>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          users.map(user => (
            <div
              key={user.id}
              className="border rounded-lg p-4 mb-4 hover:bg-gray-50 transition"
            >
              <p className="text-lg font-semibold text-gray-700">
                {user.name}
              </p>
              <p className="text-sm text-gray-500">
                {user.role}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
