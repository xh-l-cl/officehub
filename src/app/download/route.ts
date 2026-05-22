import { NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import { join } from 'path';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const filePath = join(process.cwd(), 'public', 'office-manage-1.2.apk');
    const file = await readFile(filePath);
    return new NextResponse(file, {
      headers: {
        'Content-Type': 'application/vnd.android.package-archive',
        'Content-Disposition': 'attachment; filename="office-manage-1.2.apk"',
        'Content-Length': String(file.length),
      },
    });
  } catch {
    return NextResponse.json({ error: 'APK not found' }, { status: 404 });
  }
}
