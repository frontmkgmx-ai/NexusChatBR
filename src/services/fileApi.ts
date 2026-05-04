import { S3Client, DeleteObjectCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";

export const PUBLIC_FILE_API_BASE_URL = "https://hofehxzukldxdewgntof.supabase.co";
const BUCKET_NAME = "chatgeral";

const s3Client = new S3Client({
  forcePathStyle: true,
  region: "sa-east-1", // Any valid AWS region name works for Supabase S3
  endpoint: "https://hofehxzukldxdewgntof.storage.supabase.co/storage/v1/s3",
  credentials: {
    accessKeyId: "b4d924a0ed998d1d1070932677c409dc",
    secretAccessKey: "e31bd6026c3d0ce9ebad50eb5a15df0e6f8e64ecbdb2772021305c84f443637d",
  }
});

function generateUniquePath(file: File) {
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 15);
  // remove whitespace and special characters from original name, just keep extension safe
  const ext = file.name.split('.').pop() || '';
  return `${timestamp}-${randomStr}.${ext}`;
}

// Função para obter URL pública de um arquivo para ser exibida nas tags <img>, <video>, etc.
export function getPublicFileUrl(path: string) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const cleanPath = path.startsWith('/') ? path.substring(1) : path;
  
  // Extrai apenas o nome do arquivo se vier com caminho junto
  let file = cleanPath;
  if (cleanPath.includes('/')) {
     file = cleanPath.split('/').slice(1).join('/');
  }

  return `${PUBLIC_FILE_API_BASE_URL}/storage/v1/object/public/${BUCKET_NAME}/${file}`;
}

// Função para obter URL de um video pelo player de iFrame
export function getEmbedFileUrl(path: string) {
  return getPublicFileUrl(path);
}

export async function getSysInfo() {
  return { status: "online", storage: "supabase-s3" };
}

export function getDownloadFileUrl(path: string) {
  return getPublicFileUrl(path);
}

export function sanitizeUrl(url: string | null | undefined): string {
  if (!url) return "";
  return url;
}

interface UploadFileParams {
  file: File;
  bucket?: string; // we ignore bucket now and use BUCKET_NAME
  onProgress?: (progress: number) => void;
}

export async function uploadFileToBucket({ file, bucket, onProgress }: UploadFileParams) {
  try {
    const path = generateUniquePath(file);
    
    const upload = new Upload({
      client: s3Client,
      params: {
        Bucket: BUCKET_NAME,
        Key: path,
        Body: file,
        ContentType: file.type,
      },
    });

    if (onProgress) {
        upload.on("httpUploadProgress", (progress) => {
            if (progress.total && progress.loaded) {
                onProgress(Math.round((progress.loaded / Math.max(progress.total, 1)) * 100));
            }
        });
    }

    await upload.done();

    const publicUrl = getPublicFileUrl(path);

    const fileData = {
      name: file.name,
      mimeType: file.type,
      size: file.size,
      filename: path,
      path: path,
      url: publicUrl,
      createdAt: new Date().toISOString()
    };

    return { file: fileData };
  } catch (err: any) {
    throw new Error(err.message || "Network error during upload");
  }
}

export async function uploadProfilePhoto({ userId, file, onProgress }: { userId: string, file: File, onProgress?: (p: number) => void }) {
  return uploadFileToBucket({ file, onProgress });
}

export async function uploadUserPhoto({ userId, file, onProgress }: { userId: string, file: File, onProgress?: (p: number) => void }) {
  return uploadFileToBucket({ file, onProgress });
}

export async function uploadChatImage({ chatId, userId, messageId, file, onProgress }: { chatId: string, userId: string, messageId: string, file: File, onProgress?: (p: number) => void }) {
  return uploadFileToBucket({ file, onProgress });
}

export async function uploadChatVideo({ chatId, userId, messageId, file, onProgress }: { chatId: string, userId: string, messageId: string, file: File, onProgress?: (p: number) => void }) {
  return uploadFileToBucket({ file, onProgress });
}

export async function uploadChatAudio({ chatId, userId, messageId, file, onProgress }: { chatId: string, userId: string, messageId: string, file: File, onProgress?: (p: number) => void }) {
  return uploadFileToBucket({ file, onProgress });
}

export async function uploadChatDocument({ chatId, userId, messageId, file, onProgress }: { chatId: string, userId: string, messageId: string, file: File, onProgress?: (p: number) => void }) {
  return uploadFileToBucket({ file, onProgress });
}

export async function uploadGroupImage({ groupId, userId, messageId, file, onProgress }: { groupId: string, userId: string, messageId: string, file: File, onProgress?: (p: number) => void }) {
  return uploadFileToBucket({ file, onProgress });
}

export async function uploadGroupVideo({ groupId, userId, messageId, file, onProgress }: { groupId: string, userId: string, messageId: string, file: File, onProgress?: (p: number) => void }) {
  return uploadFileToBucket({ file, onProgress });
}

export async function uploadGroupAudio({ groupId, userId, messageId, file, onProgress }: { groupId: string, userId: string, messageId: string, file: File, onProgress?: (p: number) => void }) {
  return uploadFileToBucket({ file, onProgress });
}

export async function uploadGroupDocument({ groupId, userId, messageId, file, onProgress }: { groupId: string, userId: string, messageId: string, file: File, onProgress?: (p: number) => void }) {
  return uploadFileToBucket({ file, onProgress });
}

export async function uploadGroupAvatar({ groupId, userId, file, onProgress }: { groupId: string, userId: string, file: File, onProgress?: (p: number) => void }) {
  return uploadFileToBucket({ file, onProgress });
}

// Função de listagem do bucket da API
export async function listFiles(bucket = "attachments") {
  const command = new ListObjectsV2Command({ Bucket: BUCKET_NAME });
  const response = await s3Client.send(command);
  
  if (!response.Contents) return [];
  
  return response.Contents.map(obj => ({
    name: obj.Key,
    id: obj.Key,
    updated_at: obj.LastModified?.toISOString(),
    created_at: obj.LastModified?.toISOString(),
    last_accessed_at: obj.LastModified?.toISOString(),
    metadata: {
      size: obj.Size,
      mimetype: obj.Key?.endsWith('.jpg') || obj.Key?.endsWith('.jpeg') ? 'image/jpeg' 
              : obj.Key?.endsWith('.png') ? 'image/png' 
              : obj.Key?.endsWith('.mp4') ? 'video/mp4' : 'application/octet-stream'
    }
  }));
}

// Manter essa função vazia para não quebrar referências
export async function mkdirFileApi(path: string) {
  return { success: true };
}

// Remover um arquivo do bucket especificado
export async function deleteFile(fileIdOrPath: string) {
  let file = fileIdOrPath;
  if (fileIdOrPath.includes('/')) {
     file = fileIdOrPath.split('/').slice(1).join('/');
  }

  const command = new DeleteObjectCommand({
    Bucket: BUCKET_NAME,
    Key: file,
  });

  await s3Client.send(command);
  return { success: true };
}
