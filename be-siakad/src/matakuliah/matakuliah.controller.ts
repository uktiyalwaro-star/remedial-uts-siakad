import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  Param,
} from '@nestjs/common';
import { MatakuliahService } from './matakuliah.service';
import { CreateMatakuliahDto } from './create-matakuliah.dto';

@Controller('matakuliah')
export class MatakuliahController {
  constructor(
    private readonly matakuliahService: MatakuliahService,
  ) {}

  @Get()
  findAll() {
    return this.matakuliahService.findAll();
  }

  @Post()
  create(@Body() dto: CreateMatakuliahDto) {
    return this.matakuliahService.create(dto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.matakuliahService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: CreateMatakuliahDto,
  ) {
    return this.matakuliahService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.matakuliahService.remove(+id);
  }
}