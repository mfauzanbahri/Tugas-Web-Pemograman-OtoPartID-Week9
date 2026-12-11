import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { SparepartsService } from './spareparts.service';
import { CreateSparepartDto } from './dto/create-sparepart.dto';
import { UpdateSparepartDto } from './dto/update-sparepart.dto';

@Controller('spareparts')
export class SparepartsController {
  // Dependency injection: Nest yang membuat dan menyuntikkan service-nya
  constructor(private readonly sparepartsService: SparepartsService) {}

  @Post()
  create(@Body() createSparepartDto: CreateSparepartDto) {
    return this.sparepartsService.create(createSparepartDto);
  }

  @Get()
  findAll() {
    return this.sparepartsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.sparepartsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSparepartDto: UpdateSparepartDto,
  ) {
    return this.sparepartsService.update(id, updateSparepartDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.sparepartsService.remove(id);
  }
}
