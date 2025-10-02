import { Logger } from "@nestjs/common";
import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { ChatService } from "./chat.service";
import Redis from "ioredis";
import { createAdapter } from "socket.io-redis";

@WebSocketGateway({
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
})
export class ChatGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server!: Server;
  private logger = new Logger("ChatGateway");

  constructor(private chatService: ChatService) {}

  async afterInit(server: Server) {
    const redisHost = process.env.REDIS_URL || "redis://localhost:6379";
    const pub = new Redis(redisHost);
    const sub = new Redis(redisHost);

    server.adapter(createAdapter({ pubClient: pub, subClient: sub }));
    this.logger.log("Socket.io adapter initialized with Redis.");
  }

  async handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  async handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage("send_message")
  async handleMessage(
    @MessageBody() payload: { user: string; content: string },
    @ConnectedSocket() client: Socket
  ) {
    const saved = await this.chatService.saveMessage(
      payload.user,
      payload.content
    );

    this.server.emit("new_message", saved);
  }

  @SubscribeMessage("get_history")
  async handleHistory(@ConnectedSocket() client: Socket) {
    const messages = await this.chatService.getLastMessages(50);
    client.emit("history", messages.reverse());
  }
}
