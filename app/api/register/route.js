export async function POST(request) {
    const body = await request.json();
    const {username, email} = body;
    
    return Response.json(
        {
            success: true,
            message: `User ${username} with email ${email} registered successfully!`,
            user: {
                username,
                email
            }
        }
    );
}