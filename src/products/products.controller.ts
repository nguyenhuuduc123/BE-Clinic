import { Body, Controller, Get, Post, Query, UploadedFiles, UseGuards, UseInterceptors } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles.decorator';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ParseJsonPipe } from 'src/common/pipes/parse-json.pipe';

@Controller('products')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProductsController {
  constructor(private readonly productService: ProductsService) { }
  
  @Post()
  @Roles(Role.ADMIN)
  @UseInterceptors(FilesInterceptor('images'))
  create(@Body('data', ParseJsonPipe) createProduct: CreateProductDto,@UploadedFiles() files: Express.Multer.File[]) {
    return this.productService.createProduct(createProduct,files);
  }

  @Get()
  @Roles(Role.ADMIN)
  findAll(@Query('page') page?: number, @Query('limit') limit?: number,@Query('search') search?: string) {
      if (page == null) page = 1;
      if (limit == null) limit = 10;
      return this.productService.findAll(page,limit,search);
    }

}
