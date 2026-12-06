export interface ContactMessagePayload {
  senderName: string;
  senderEmail: string;
  message: string;
  honeypot?: string;
}
