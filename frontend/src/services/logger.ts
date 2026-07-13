"use server";

export async function logToServer(method: string, endpoint: string, status: number | string, duration: number | string, payload: any, response: any, isError: boolean) {
  const icon = !isError ? "✅" : "❌";
  console.log(`\n${icon} [API] ${method} ${endpoint} (${status}) - ${duration}ms`);
  
  if (payload) {
    console.log("📤 Payload:", JSON.stringify(payload, null, 2));
  }
  
  if (isError) {
    console.log("📥 Error Response:", JSON.stringify(response, null, 2));
  } else {
    console.log("📥 Response:", JSON.stringify(response, null, 2));
  }
  console.log("--------------------------------------------------\n");
}
