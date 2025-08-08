import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ParseJsonPipe implements PipeTransform {
  transform(value: any) {
    try {
      return typeof value === 'object' ? value : JSON.parse(value);
    } catch (error) {
      throw new BadRequestException('Invalid JSON string in "data" field');
    }
  }
}
