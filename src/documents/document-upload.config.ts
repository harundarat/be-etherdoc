import { FileValidator } from '@nestjs/common';

export const PDF_UPLOAD_MAX_BYTES = 5 * 1024 * 1024;

export class PdfMagicBytesValidator extends FileValidator {
  constructor() {
    super({});
  }

  isValid(file?: unknown): boolean {
    if (
      !file ||
      typeof file !== 'object' ||
      !('buffer' in file) ||
      !Buffer.isBuffer(file.buffer)
    ) {
      return false;
    }
    const header = file.buffer.subarray(0, 1024).toString('latin1');
    return /(?:^|[\r\n])%PDF-\d\.\d/.test(header);
  }

  buildErrorMessage(): string {
    return 'Validation failed (file content is not a PDF)';
  }
}

export const PDF_UPLOAD_MULTER_OPTIONS = {
  limits: {
    fieldNameSize: 64,
    fieldSize: 16 * 1024,
    fields: 8,
    // Multer >= 2.5 treats limits as inclusive maximums (it passes limit + 1 to
    // busboy itself), so this keeps the public 5 MiB limit inclusive.
    fileSize: PDF_UPLOAD_MAX_BYTES,
    files: 1,
    parts: 9,
  },
} as const;
