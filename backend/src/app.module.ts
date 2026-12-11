import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SparepartsModule } from './spareparts/spareparts.module';

@Module({
  imports: [SparepartsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
