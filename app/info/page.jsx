export default async function Demo() {
    const res = await fetch('http://localhost:3000/api/info');
    const data = await res.json();

    return (
        <div>
            <h1>User Cards</h1>
            <div className="caret-indigo-400 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.users.map((user) => (
                    <div key={user.id} className="border p-4 mb-4 rounded shadow">
                        <h2 className="text-xl font-bold mb-2">{user.name}</h2>
                        <p className="mb-1"><strong>Role:</strong> {user.role}</p>
                        <p><strong>Location:</strong> {user.location}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}