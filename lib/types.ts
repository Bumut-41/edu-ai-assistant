export type UserRole = "teacher" | "student" | "admin";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
  role: UserRole;
}
