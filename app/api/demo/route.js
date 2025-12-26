export async function GET(request) {
    return Response.json(
        {
            message: "Hello this is API Calling",
            success: true
        }
    )
}