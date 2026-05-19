import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";
import { dynamo } from "../lib/dynamodb";
import { badRequest, ok, internalError } from "../lib/response";
import { Order } from "../types/order";

const ORDERS_TABLE = process.env.ORDERS_TABLE ?? "taller-orders-local-orders";

export async function createOrder(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
    try {
        const body = typeof event.body === "string" ? JSON.parse(event.body) : (event.body ?? {});
        const { userId, products } = body;

        if (!userId || !products || !Array.isArray(products) || products.length === 0) {
            return badRequest("userId y una lista de productos son requeridos.");
        }

        let totalAmount = 0;
        for (const item of products) {
            if (!item.productId || !item.price || !item.quantity) {
                return badRequest("Cada producto debe incluir productId, price y quantity.");
            }
            totalAmount += Number(item.price) * Number(item.quantity);
        }

        const now = new Date().toISOString();
        const order: Order = {
            orderId: uuidv4(),
            userId,
            products,
            totalAmount,
            status: "PENDING",
            createdAt: now,
            updatedAt: now
        };

        await dynamo.send(new PutCommand({
            TableName: ORDERS_TABLE,
            Item: order
        }));

        return ok({ message: "Orden creada exitosamente", order });
    } catch (error: any) {
        return internalError(error);
    }
}