import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { responseSuccess } from 'src/common/response/response.helper';
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService,private cloudService : CloudinaryService) { }

  async createProduct(dto: CreateProductDto,files: Express.Multer.File[]) {
     const imageUrls = await this.cloudService.uploadImage(files);

    const product = await this.prisma.product.create({
      data: {
        name: dto.name,
        description: dto.description,
        price: dto.price,
        quantity: dto.quantity ?? 0,
        user: { connect: { id: dto.userId } },
        category: { connect: { id: dto.categoryId } },
        images: imageUrls && imageUrls.length > 0
        ? {
            create:  imageUrls.map((url) => ({ url })),
          }
        : undefined,
      },
      include: {
        images: true
      },
    });

    return responseSuccess(product, 'Product created');
  }

  async findAll(page: number, limit: number,search?: string) {
    const skip = (page - 1) * limit;
    const where = search
      ? {
          OR: [
            { name: { contains: search.toLowerCase() } },
            { description: { contains: search.toLowerCase() } },
          ],
        }
      : {};

    const [data, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: { images: true },
      }),
      this.prisma.product.count({ where }),
    ]);

    return responseSuccess({ products: data, total }, 'Get all products', 200, page, limit);

  }
}
