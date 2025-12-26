export async function GET(request) {
    return Response.json({
        users: [
            { id: 1, name: "Deepesh Kumar", role: "Developer", location: "India" },
            { id: 2, name: "Aarav Sharma", role: "Frontend Developer", location: "India" },
            { id: 3, name: "Priya Verma", role: "Backend Developer", location: "India" },
            { id: 4, name: "Rahul Singh", role: "Full Stack Developer", location: "India" },
            { id: 5, name: "Sneha Patel", role: "UI/UX Designer", location: "India" },
            { id: 6, name: "Rohan Mehta", role: "DevOps Engineer", location: "India" },
            { id: 7, name: "Ananya Gupta", role: "Product Manager", location: "India" },
            { id: 8, name: "Kunal Jain", role: "QA Engineer", location: "India" },
            { id: 9, name: "Neha Kapoor", role: "Data Analyst", location: "India" },
            { id: 10, name: "Vikram Rao", role: "Software Architect", location: "India" }
        ]
    });
}
