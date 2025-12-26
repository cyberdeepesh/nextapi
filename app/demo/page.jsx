export default async function Demo() {
    const res = await fetch('http://localhost:3000/api/demo');
    const data = await res.json();

    return (
        <div>
            <h1>Demo Page</h1>
            <p>{data.message}</p>
        </div>
    );
}