export const ok = (data: any) => ({
    statusCode: 200,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    body: JSON.stringify(data)
});

export const badRequest = (message: string) => ({
    statusCode: 400,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    body: JSON.stringify({ error: message })
});

export const internalError = (error: any) => ({
    statusCode: 500,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" },
    body: JSON.stringify({ 
        error: "Error interno en la orden",
        message: error.message
    })
});