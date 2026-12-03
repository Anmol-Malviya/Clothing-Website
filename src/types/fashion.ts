export type GarmentSilhouette =
  | 'anarkali'
  | 'kurti'
  | 'ethnic-suit'
  | 'saree'
  | 'indo-western'
  | 'co-ord'
  | 'festive-lehenga';

export type ShowroomPhase =
  | 'INITIAL_SHOWROOM'
  | 'RAIL_ROTATING'
  | 'GARMENT_HOVERED'
  | 'GARMENT_SELECTED'
  | 'GARMENT_DETACHING'
  | 'GARMENT_TRANSITIONING'
  | 'GARMENT_ALIGNING'
  | 'MANNEQUIN_DRESSING'
  | 'PRODUCT_PRESENTATION'
  | 'SWITCHING_PRODUCT'
  | 'LOADING_PRODUCT'
  | 'ERROR_RECOVERY';

export type CameraPreset = 'showroom' | 'front' | 'side' | 'back' | 'detail';

export interface ProductSize {
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  available: boolean;
  stock?: number;
}

export interface ProductVariant {
  id: string;
  color: string;
  hex: string;
  accentHex: string;
  model3D?: string;
  image: string;
  price?: number;
  sku: string;
}

export interface FashionProduct {
  id: string;
  name: string;
  category: string;
  collectionLabel: string;
  description: string;

  price: number;
  originalPrice?: number;
  isSamplePrototype: boolean;

  fabric: string;
  composition?: string;
  color: string;
  hex: string;
  accentHex: string;
  embroidery?: string;
  occasion: string;
  lining?: string;
  careInstructions?: string;

  silhouette: GarmentSilhouette;

  sizes: ProductSize[];
  variants?: ProductVariant[];

  sku: string;
  image: string;
  thumbnail: string;

  model3D?: string;
  garmentModel3D?: string;

  available: boolean;
}

export interface CartItem {
  productId: string;
  variantId?: string;
  name: string;
  color: string;
  size: string;
  price: number;
  quantity: number;
  sku: string;
}
