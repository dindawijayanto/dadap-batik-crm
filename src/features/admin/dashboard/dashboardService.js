import { supabase } from '../../../services/supabase/supabaseClient';

export const getAdminProducts = async () => {
  // Kita join ke table product_images untuk mengambil gambar thumbnail yang is_primary = true
  const { data, error } = await supabase
    .from('products')
    .select(`
      id,
      sku_id,
      name,
      category,
      stock_qty,
      product_images (
        storage_path,
        is_primary
      )
    `)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
};

export const deleteProduct = async (id) => {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  if (error) throw error;
};