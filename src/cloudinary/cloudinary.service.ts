import { BadRequestException, Injectable } from '@nestjs/common';
import {
  DeleteApiResponse,
  UploadApiErrorResponse,
  UploadApiResponse,
  v2,
} from 'cloudinary';
import toStream = require('buffer-to-stream');
@Injectable()
export class CloudinaryService {
  async uploadImage(
  files: Express.Multer.File | Express.Multer.File[],
): Promise<string[]> {
  const fileList = Array.isArray(files) ? files : [files];

  const uploadPromises = fileList.map(
    (file) =>
      new Promise<string>((resolve, reject) => {
        const upload = v2.uploader.upload_stream((error, result) => {
          if (error || !result) return reject(error);
          resolve(result.secure_url);
        });

        toStream(file.buffer).pipe(upload);
      }),
  );

  return Promise.all(uploadPromises); // ✅ luôn trả về string[]
  }
    
  async deleteImage(publicId: string): Promise<DeleteApiResponse> {
    return await v2.uploader.destroy(publicId).catch((e) => {
      throw new BadRequestException(e);
    });
  }
  async deleteImages(files: any[]) {
    try {
      return await files.map((file) => this.deleteImage(file.public_id));
    } catch (e) {
      throw new BadRequestException(e);
    }
  }
}
