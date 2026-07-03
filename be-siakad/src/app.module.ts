import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MatakuliahModule } from './matakuliah/matakuliah.module';
import { MahasiswaModule } from './mahasiswa/mahasiswa.module';
import { EmailModule } from './email/email.module';
import { RuanganModule } from './ruangan/ruangan.module';

@Module({
  imports: [
    MatakuliahModule,
    MahasiswaModule,
    EmailModule,
    RuanganModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}