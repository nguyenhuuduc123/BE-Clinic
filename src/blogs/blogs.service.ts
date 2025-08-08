import { Injectable } from '@nestjs/common';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { responseSuccess } from 'src/common/response/response.helper';

@Injectable()
export class BlogsService {
  constructor(private prisma : PrismaService) {}
 async create(createBlogDto: CreateBlogDto) {
    const blog =  this.prisma.blog.create({
      data: createBlogDto,
    });
    return responseSuccess(blog, 'blog created');
  }

  findAll(page: number = 1, limit: number = 10, search?: string) {
    const where = search
    ? {
        OR: [
          { title: { contains: search.toLowerCase()} },
          { content: { contains: search.toLowerCase() } },
        ],
      }
    : {};
    const blogs = this.prisma.blog.findMany();


     return responseSuccess(blogs, 'get all blogs', 200);
  }

  findOne(id: number) {
    return `This action returns a #${id} blog`;
  }

  update(id: number, updateBlogDto: UpdateBlogDto) {
    return `This action updates a #${id} blog`;
  }

  remove(id: number) {
    return `This action removes a #${id} blog`;
  }
}
