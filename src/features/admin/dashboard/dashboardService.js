import { supabase } from '../../../services/supabase/supabaseClient';

export const getAdminProducts = async () => {
  // Kita sesuaikan query-nya dengan struktur tabel terbaru
  const { data, error } = await supabase
    .from('products')
    .select(`
      id,
      name,
      base_price,
      production_technique,
      stock_qty,
      is_published,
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