import { Module } from "@nestjs/common";
import { ChatGateway } from "./chat/chat.gateway";
import { ChatService } from "./chat/chat.service";
import { PrismaService } from "./prisma/prisma.service";

@Module({
  imports: [],
  providers: [ChatGateway, ChatService, PrismaService],
})
export class AppModule {}
