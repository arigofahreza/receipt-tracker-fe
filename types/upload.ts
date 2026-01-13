export type UploadSource = 'upload' | 'camera';

export interface UploadPayload {
  file: File;
  source: UploadSource;
  timestamp: number;
}
