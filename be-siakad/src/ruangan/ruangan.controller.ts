import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Delete,
  Param,
  Query,
} from '@nestjs/common';
import { RuanganService } from './ruangan.service';
import { CreateRuanganDto } from './dto/create-ruangan.dto';
import { UpdateRuanganDto } from './dto/update-ruangan.dto';

@Controller('ruangan')
export class RuanganController {
  constructor(private readonly ruanganService: RuanganService) {}

  @Post()
  create(@Body() createRuanganDto: CreateRuanganDto) {
    return this.ruanganService.create(createRuanganDto);
  }

  @Get()
  findAll(
    @Query('search') search?: string,
    @Query('kategori') kategori?: string,
  ) {
    return this.ruanganService.findAll(search, kategori);
  }

  @Get(':kodeRuangan')
  findOne(@Param('kodeRuangan') kodeRuangan: string) {
    return this.ruanganService.findOne(kodeRuangan);
  }

  @Put(':kodeRuangan')
  update(
    @Param('kodeRuangan') kodeRuangan: string,
    @Body() updateRuanganDto: UpdateRuanganDto,
  ) {
    return this.ruanganService.update(kodeRuangan, updateRuanganDto);
  }

  @Delete(':kodeRuangan')
  remove(@Param('kodeRuangan') kodeRuangan: string) {
    return this.ruanganService.remove(kodeRuangan);
  }
}