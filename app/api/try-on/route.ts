import { NextRequest, NextResponse } from 'next/server';
import sharp from 'sharp';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const personFile = formData.get('person') as File;
    const outfitFile = formData.get('outfit') as File;
    const tx = parseFloat(formData.get('tx') as string || '0');
    const ty = parseFloat(formData.get('ty') as string || '0');
    const scale = parseFloat(formData.get('scale') as string || '1.0');
    const rot = parseFloat(formData.get('rot') as string || '0');

    if (!personFile || !outfitFile) {
      return NextResponse.json(
        { error: 'Missing person or outfit image' },
        { status: 400 }
      );
    }

    // Convert files to buffers
    const personBuffer = Buffer.from(await personFile.arrayBuffer());
    const outfitBuffer = Buffer.from(await outfitFile.arrayBuffer());

    // Get person image metadata
    const personMeta = await sharp(personBuffer).metadata();
    const canvasW = personMeta.width || 800;
    const canvasH = personMeta.height || 1200;

    // Process outfit image
    const outfitMeta = await sharp(outfitBuffer).metadata();
    const baselineOutfitWidth = Math.round(canvasW * 0.6);
    const targetOutfitWidth = Math.max(8, Math.round(baselineOutfitWidth * scale));
    const outfitRatio = (outfitMeta.width || 1) / (outfitMeta.height || 1);
    const targetOutfitHeight = Math.round(targetOutfitWidth / outfitRatio);

    // Resize outfit
    let outfitProcessed = await sharp(outfitBuffer)
      .resize(targetOutfitWidth, targetOutfitHeight, { fit: 'fill' })
      .png()
      .toBuffer();

    // Rotate outfit
    outfitProcessed = await sharp(outfitProcessed)
      .rotate(rot, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();

    // Get rotated outfit dimensions
    const outfitRotMeta = await sharp(outfitProcessed).metadata();
    const drawW = outfitRotMeta.width || targetOutfitWidth;
    const drawH = outfitRotMeta.height || targetOutfitHeight;

    // Calculate position
    const centerX = canvasW / 2;
    const centerY = canvasH / 2;
    const destLeft = Math.round(centerX + tx - (drawW / 2));
    const destTop = Math.round(centerY + ty - (drawH / 2));

    // Composite images
    const composedBuffer = await sharp(personBuffer)
      .composite([{
        input: outfitProcessed,
        left: destLeft,
        top: destTop,
        blend: 'over'
      }])
      .png()
      .toBuffer();

    // Return the composed image
    return new NextResponse(composedBuffer as unknown as BodyInit, {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'no-store',
      },
    });

  } catch (error) {
    console.error('Error in /api/try-on:', error);
    return NextResponse.json(
      { error: 'Server error: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    );
  }
}
