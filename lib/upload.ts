import { UploadPayload } from '../types/upload';

export async function uploadToWebhook(payload: UploadPayload, webhookUrl: string): Promise<Response> {
  const formData = new FormData();
  formData.append('file', payload.file);
  formData.append('source', payload.source);
  formData.append('timestamp', payload.timestamp.toString());

  return fetch(webhookUrl, {
    method: 'POST',
    body: formData,
  });
}
