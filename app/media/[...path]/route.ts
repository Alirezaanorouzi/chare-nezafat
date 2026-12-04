import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { storageUploadsDir } from "@/lib/storage-paths";

const MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

type Props = { params: Promise<{ path: string[] }> };

export async function GET(_request: Request, { params }: Props) {
  const segments = (await params).path;
  if (!segments?.length || segments.some((s) => s.includes(".."))) {
    return new NextResponse("Not found", { status: 404 });
  }

  const root = storageUploadsDir();
  const filePath = path.resolve(root, ...segments);
  if (!filePath.startsWith(path.resolve(root))) {
    return new NextResponse("Not found", { status: 404 });
  }

  try {
    const buf = await readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const type = MIME[ext] ?? "application/octet-stream";
    return new NextResponse(buf, {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}