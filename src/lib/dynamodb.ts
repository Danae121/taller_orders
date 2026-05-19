import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({
    endpoint: "http://host.docker.internal:4566",
    region: "us-east-1"
});

export const dynamo = DynamoDBDocumentClient.from(client);