import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async saveMessage(userName: string, content: string) {
    let user = await this.prisma.user.findFirst({
      where: { name: userName },
    });

    if (!user) {
      user = await this.prisma.user.create({ data: { name: userName } });
    }

    const message = await this.prisma.message.create({
      data: { content, userId: user.id },
      include: { user: true },
    });

    return {
      id: message.id,
      content: message.content,
      userName: message.user.name,
      createdAt: message.createdAt,
    };
  }

  async getLastMessages(limit = 50) {
    const messages = await this.prisma.message.findMany({
      take: limit,
      orderBy: { createdAt: "desc" },
      include: { user: true },
    });

    return messages.map((m) => ({
      id: m.id,
      content: m.content,
      userName: m.user.name,
      createdAt: m.createdAt,
    }));
  }
}
