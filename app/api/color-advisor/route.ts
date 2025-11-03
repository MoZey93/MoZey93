import { NextRequest, NextResponse } from 'next/server';

interface ColorAdviceRequest {
  skinTone: string;
  hairColor: string;
  eyeColor: string;
  style: string;
}

interface ColorAdvice {
  recommendedColors: string[];
  bestOutfits: string[];
  avoidColors: { color: string; reason: string }[];
  recommendedMetal: string;
}

// AI-powered color recommendation logic
function generateColorAdvice(data: ColorAdviceRequest): ColorAdvice {
  const { skinTone, hairColor, eyeColor, style } = data;
  
  // Color palettes based on skin tone
  const colorPalettes: Record<string, string[]> = {
    light: ['#2C3E50', '#8E44AD', '#16A085', '#C0392B', '#F39C12', '#34495E'],
    medium: ['#1ABC9C', '#E74C3C', '#9B59B6', '#F1C40F', '#2980B9', '#E67E22'],
    olive: ['#27AE60', '#D35400', '#8E44AD', '#C0392B', '#16A085', '#2C3E50'],
    dark: ['#ECF0F1', '#F39C12', '#E74C3C', '#3498DB', '#1ABC9C', '#9B59B6'],
  };

  // Get recommended colors based on skin tone
  const recommendedColors = colorPalettes[skinTone.toLowerCase()] || colorPalettes.medium;

  // Generate outfit recommendations based on style
  const outfitRecommendations: Record<string, string[]> = {
    casual: [
      `Navy blue chinos with a ${recommendedColors[0]} polo shirt`,
      `Dark denim jeans with a crisp white t-shirt and ${recommendedColors[1]} bomber jacket`,
      `Khaki shorts with a ${recommendedColors[2]} linen shirt for summer`,
    ],
    formal: [
      `Charcoal grey three-piece suit with a ${recommendedColors[0]} tie`,
      `Navy blue suit with white dress shirt and ${recommendedColors[1]} pocket square`,
      `Black tuxedo with ${recommendedColors[2]} bow tie for evening events`,
    ],
    'old-money': [
      `Cream cashmere sweater over ${recommendedColors[0]} Oxford shirt with tailored trousers`,
      `Navy blazer with ${recommendedColors[1]} chinos and loafers`,
      `Camel overcoat with grey flannel suit and ${recommendedColors[2]} silk tie`,
    ],
    street: [
      `Oversized ${recommendedColors[0]} hoodie with black cargo pants`,
      `Graphic tee with ${recommendedColors[1]} bomber jacket and distressed jeans`,
      `${recommendedColors[2]} tracksuit with high-top sneakers`,
    ],
  };

  const bestOutfits = outfitRecommendations[style.toLowerCase()] || outfitRecommendations.casual;

  // Colors to avoid based on skin tone
  const avoidColorsMap: Record<string, { color: string; reason: string }[]> = {
    light: [
      { color: '#FFF5E1', reason: 'Too close to your skin tone, creates a washed-out look' },
      { color: '#FFE4B5', reason: 'Pale yellows can make fair skin appear sallow' },
      { color: '#F5DEB3', reason: 'Beige tones blend too much with light complexions' },
    ],
    medium: [
      { color: '#D2691E', reason: 'Too similar to medium skin tones, lacks contrast' },
      { color: '#CD853F', reason: 'Can make skin appear muddy or dull' },
      { color: '#DEB887', reason: 'Neutral browns may wash out medium complexions' },
    ],
    olive: [
      { color: '#808000', reason: 'Olive greens can clash with olive undertones' },
      { color: '#6B8E23', reason: 'Similar to skin undertone, creates flat appearance' },
      { color: '#BDB76B', reason: 'Khaki tones blend too much with olive skin' },
    ],
    dark: [
      { color: '#2F4F4F', reason: 'Very dark colors can be too harsh without proper contrast' },
      { color: '#1C1C1C', reason: 'Pure black may appear too severe without accessories' },
      { color: '#3C3C3C', reason: 'Dark greys need careful styling to avoid monotone look' },
    ],
  };

  const avoidColors = avoidColorsMap[skinTone.toLowerCase()] || avoidColorsMap.medium;

  // Determine recommended metal based on skin tone and undertones
  let recommendedMetal = 'GOLD';
  
  if (skinTone.toLowerCase() === 'light' && (hairColor.toLowerCase().includes('blonde') || hairColor.toLowerCase().includes('ash'))) {
    recommendedMetal = 'SILVER';
  } else if (skinTone.toLowerCase() === 'dark' || skinTone.toLowerCase() === 'olive') {
    recommendedMetal = 'GOLD';
  } else if (eyeColor.toLowerCase().includes('blue') || eyeColor.toLowerCase().includes('grey')) {
    recommendedMetal = 'SILVER';
  }

  return {
    recommendedColors,
    bestOutfits,
    avoidColors,
    recommendedMetal,
  };
}

export async function POST(request: NextRequest) {
  try {
    const data: ColorAdviceRequest = await request.json();

    // Validate input
    if (!data.skinTone || !data.hairColor || !data.eyeColor || !data.style) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Generate AI-powered color advice
    const advice = generateColorAdvice(data);

    return NextResponse.json(advice);

  } catch (error) {
    console.error('Error in /api/color-advisor:', error);
    return NextResponse.json(
      { error: 'Server error: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    );
  }
}
