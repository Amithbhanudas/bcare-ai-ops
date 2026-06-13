import { NextResponse } from "next/server";
import { GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import { dynamoDb, TABLE_NAME } from "@/lib/dynamodb";

const sampleId = "BCARE-1001";

export async function GET() {
  const result = await dynamoDb.send(
    new GetCommand({
      TableName: TABLE_NAME,
      Key: { sampleId },
    })
  );

  return NextResponse.json(
    result.Item ?? {
      sampleId,
      patientName: "Ravi Kumar",
      status: "Sample Collected",
      updatedAt: new Date().toISOString(),
    }
  );
}

export async function POST(request: Request) {
  const body = await request.json();

  const item = {
    sampleId,
    patientName: "Ravi Kumar",
    status: body.status,
    updatedAt: new Date().toISOString(),
  };

  await dynamoDb.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: item,
    })
  );

  return NextResponse.json(item);
}