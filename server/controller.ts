import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { Database } from './database';
import type { RoomView } from '../shared/types';
import { validCollection } from '../shared/collection';
@Controller('rooms')
export class AppController {
  constructor(private readonly db: Database) {}
  private async room(id: string) {
    const room = await this.db.room.findUnique({ where: { id } });
    if (!room) throw new NotFoundException('Room not found.');
    return room;
  }
  @Post() create(@Body() body: Record<string, unknown>) {
    const title = body?.title;
    const collection = body?.collection;
    if (
      typeof title !== 'string' ||
      !title.trim() ||
      title.length > 64 ||
      !validCollection(collection)
    )
      throw new BadRequestException('Name the room and choose three different exhibits.');
    return this.db.room.create({
      data: { title: title.trim(), collection: JSON.stringify(collection) },
      select: { id: true, key: true },
    });
  }
  @Get(':id') async view(@Param('id') id: string): Promise<RoomView> {
    const room = await this.room(id);
    return { title: room.title, collection: JSON.parse(room.collection) };
  }
}
