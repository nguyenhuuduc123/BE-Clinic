import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { CreateClinicDto } from './dto/create-clinic.dto';
import { ClinicService } from './clinic.service';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UpdateClinicDto } from './dto/update-clinic.dto';
import { Role } from 'src/common/enums/role.enum';


@ApiBearerAuth('access-token')
@Controller('clinic')
export class ClinicController {
  constructor(private readonly clinicService: ClinicService) { }

  @Post()
    @Roles(Role.ADMIN, Role.DOCTOR)
  create(@Body() createClinicDto: CreateClinicDto) {
      return this.clinicService.create(createClinicDto);
    }
  
    @Get()
    @Roles(Role.ADMIN, Role.DOCTOR)
    findAll() {
      return this.clinicService.findAll();
    }
  
    @Get(':id')
    @Roles(Role.ADMIN, Role.DOCTOR)
    findOne(@Param('id', ParseIntPipe) id: number) {
      return this.clinicService.findOne(id);
    }
  
    @Patch(':id')
    @Roles(Role.ADMIN, Role.DOCTOR)
    update(
      @Param('id', ParseIntPipe) id: number,
      @Body() updateClinicDto: UpdateClinicDto,
    ) {
      return this.clinicService.update(id, updateClinicDto);
    }
  
    @Delete(':id')
    @Roles(Role.ADMIN, Role.DOCTOR)
    remove(@Param('id', ParseIntPipe) id: number) {
      return this.clinicService.remove(id);
    }
}
