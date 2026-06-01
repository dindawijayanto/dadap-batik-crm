import { supabase } from '../../../services/supabase/supabaseClient';

// Fetch single product data untuk Edit mode
export const getProductById = async (id) => {
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      product_images (*)
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
};

// Handle upload gambar ke Supabase Storage & catat ke table product_images
export const uploadProductImages = async (productId, files) => {
  const uploadPromises = files.map(async (file, index) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}_${index}.${fileExt}`;
    const filePath = `${productId}/${fileName}`;

    // 1. Upload file fisik ke Storage Bucket 'product-images'
    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    // Dapatkan Public URL-nya
    const { data: { publicUrl } } = supabase.storage
      .from('product-images')
      .getPublicUrl(filePath);

    // 2. Insert metadata path ke table product_images
    const { error: dbError } = await supabase
      .from('product_images')
      .insert({
        product_id: productId,
        storage_path: publicUrl,
        is_primary: index === 0, // Gambar pertama otomatis jadi thumbnail utama
        display_order: index
      });

    if (dbError) throw dbError;
  });

  await Promise.all(uploadPromises);
};

// Save (Insert / Update) Product
export const saveProduct = async (productData, id = null) => {
  if (id) {
    // Mode Edit: Update
    const { data, error } = await supabase
      .from('products')
      .update(productData)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  } else {
    // Mode Add: Insert
    // Generate SKU ID sederhana, misal: PR-timestamp (atau biarkan diisi manual via UI)
    const finalData = {
      ...productData,
      sku_id: `PR-${Math.floor(1000 + Math.random() * 9000)}`
    };
    const { data, error } = await supabase
      .from('products')
      .insert(finalData)
      .select()
      .single();
    if (error) throw error;
    return data;
  }
};