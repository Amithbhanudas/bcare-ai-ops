import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({
  region: "ca-central-1",
});

export const dynamoDb = DynamoDBDocumentClient.from(client);

export const TABLE_NAME = "BCareSamples";