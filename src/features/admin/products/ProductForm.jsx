import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, saveProduct, uploadProductImages } from './productService';
import { deleteProduct } from '../dashboard/dashboardService';

const ProductForm = () => {
  const { id } = useParams(); 
  const isEditMode = !!id;
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);
  
  // State Form disederhanakan (Category Dihapus)
  const [formData, setFormData] = useState({
    name: '',
    base_price: '',
    stock_qty: 1,
    dimensions: '', 
    production_technique: 'Batik Tulis', 
    philosophy: '', 
    care_instructions: '', 
    quote: '' 
  });
  
  const [imageFiles, setImageFiles] = useState([]);
  const [existingImages, setExistingImages] = useState([]);

  useEffect(() => {
    if (isEditMode) {
      const loadProductData = async () => {
        try {
          const data = await getProductById(id);
          setFormData({
            name: data.name || '',
            base_price: data.base_price || '',
            stock_qty: data.stock_qty || 0,
            dimensions: data.dimensions || '',
            production_technique: data.production_technique || 'Batik Tulis Traditional',
            philosophy: data.philosophy || '',
            care_instructions: data.care_instructions || '',
            quote: data.quote || ''
          });
          setExistingImages(data.product_images || []);
        } catch (err) {
          alert('Failed to fetch product detail: ' + err.message);
          navigate('/admin/dashboard');
        } finally {
          setFetching(false);
        }
      };
      loadProductData();
    }
  }, [id, isEditMode, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      const MAX_FILE_SIZE = 5 * 1024 * 1024;
      const validFiles = filesArray.filter(file => {
        if (file.size > MAX_FILE_SIZE) {
          alert(`⚠️ Gambar "${file.name}" ditolak karena ukurannya melebihi 5MB.`);
          return false;
        }
        return true;
      });

      setImageFiles(validFiles);
    }
  };

  const handleSubmit = async (isPublishedAction) => {
    if (isPublishedAction) {
      if (
        formData.name.trim() === '' ||
        formData.base_price === '' ||
        formData.stock_qty === ''
      ) {
        alert("⚠️ Harap isi field wajib (Nama, Harga, dan Stok) sebelum melakukan Publish.");
        return;
      }
    }

    setLoading(true);
    try {
      const cleanData = {
        ...formData,
        base_price: parseFloat(formData.base_price) || 0,
        stock_qty: parseInt(formData.stock_qty) || 0,
        is_published: isPublishedAction,
      };

      const savedProduct = await saveProduct(cleanData, isEditMode ? id : null);
      const targetId = isEditMode ? id : savedProduct.id;

      if (imageFiles.length > 0) {
        await uploadProductImages(targetId, imageFiles);
      }

      alert(isEditMode ? 'Product changes saved successfully!' : 'Product added successfully!');
      navigate('/admin/dashboard');
    } catch (err) {
      alert('Error saving product: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAction = async () => {
    if (window.confirm(`Are you sure you want to delete this product?`)) {
      try {
        await deleteProduct(id);
        navigate('/admin/dashboard');
      } catch (err) {
        alert('Delete failed: ' + err.message);
      }
    }
  };

  if (fetching) {
    return <div className="text-center py-24 text-gray-400">Loading product details...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Breadcrumbs & Title */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold mb-1">
            <span 
              onClick={() => navigate('/admin/dashboard')} 
              className="text-gray-400 hover:text-[#3E2723] cursor-pointer transition-colors"
            >
              Dashboard
            </span>
            <span className="text-gray-400">›</span>
            <span className="text-[#3E2723]">
              {isEditMode ? 'Edit Product' : 'Add Product'}
            </span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-serif font-bold text-[#3E2723] mt-1 line-clamp-1">
            {isEditMode ? formData.name : 'Add New Product'}
          </h2>
        </div>

        {!isEditMode && (
          <div className="flex flex-row w-full sm:w-auto gap-3">
            <button 
              type="button" onClick={() => handleSubmit(false)} disabled={loading}
              className="flex-1 sm:flex-none px-4 lg:px-5 py-2.5 border border-gray-300 rounded-xl font-semibold text-xs lg:text-sm bg-white hover:bg-gray-50 text-[#3E2723]"
            >
              Save as Draft
            </button>
            <button 
              type="button" onClick={() => handleSubmit(true)} disabled={loading}
              className="flex-1 sm:flex-none px-4 lg:px-5 py-2.5 bg-[#3E2723] text-white rounded-xl font-semibold text-xs lg:text-sm hover:bg-[#2D1B19]"
            >
              Publish
            </button>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* LEFT PANEL: Detailed Forms */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card 1: Main Identification */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-[#3E2723] font-serif font-bold">
              <span>🏷️</span> <h3>Product Identity</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Product Name</label>
                <input 
                  type="text" name="name" value={formData.name} onChange={handleChange}
                  placeholder="e.g., Kawung Sari Gold"
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]" required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Base Price (IDR)</label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-sm text-gray-400 font-medium">Rp</span>
                  <input 
                    type="number" name="base_price" value={formData.base_price} onChange={handleChange} placeholder="2450000"
                    className="w-full p-3 pl-9 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]" required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Specifications */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-[#3E2723] font-serif font-bold">
              <span>📏</span> <h3>Specifications</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Ukuran</label>
                <input 
                  type="text" name="dimensions" value={formData.dimensions} onChange={handleChange} placeholder="e.g., 1.5m x 2m"
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Technique</label>
                <select 
                  name="production_technique" 
                  value={formData.production_technique} 
                  onChange={handleChange}
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723] cursor-pointer"
                >
                  <option value="Batik Tulis">Batik Tulis</option>
                  <option value="Batik Cap">Batik Cap</option>
                  <option value="Batik Kombinasi">Batik Kombinasi</option>
                  <option value="Product Fashion">Product Fashion</option>
                </select>
              </div>
            </div>
          </div>

          {/* Card 3: Story & Content */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-[#3E2723] font-serif font-bold">
              <span>📖</span> <h3>Story & Content</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Philosophy (Main Text)</label>
                <textarea 
                  name="philosophy" value={formData.philosophy} onChange={handleChange} rows="4"
                  placeholder="This pattern represents the divine connection between earth and sky..."
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#C19B5F] uppercase mb-2">Highlight Quote</label>
                <input 
                  type="text" name="quote" value={formData.quote} onChange={handleChange} 
                  placeholder="e.g., A soul woven into every stroke, a story told in every line."
                  className="w-full p-3 bg-[#FFFDF8] border border-[#EBE7DD] rounded-xl outline-none focus:border-[#C19B5F] italic text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Care Guide</label>
                <textarea 
                  name="care_instructions" value={formData.care_instructions} onChange={handleChange} rows="3"
                  placeholder="Instructions on how to wash and care for this batik..."
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Media, Stock, and Form Actions */}
        <div className="space-y-6">
          
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-[#3E2723] font-serif font-bold">
              <span>🖼️</span> <h3>Media Gallery</h3>
            </div>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center bg-[#FCFBF8] hover:bg-[#FAF9F5] transition-colors relative cursor-pointer">
              <input 
                type="file" multiple onChange={handleFileChange} accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <span className="text-2xl block mb-2">☁️</span>
              <p className="text-xs font-semibold text-gray-600">Drag and drop images</p>
              {/* Tambahkan baris ini untuk instruksi UX */}
              <p className="text-[10px] text-gray-400 mt-1">PNG, JPG, WEBP (Max. 5MB per image)</p>
            </div>
            
            {(imageFiles.length > 0 || existingImages.length > 0) && (
              <div className="mt-4 space-y-2">
                <p className="text-[11px] font-bold text-gray-400 uppercase">Gallery Preview:</p>
                <div className="grid grid-cols-4 gap-2">
                  {existingImages.map((img) => (
                    <img key={img.id} src={img.storage_path} alt="Preview" className="w-full h-12 object-cover rounded-lg border border-gray-200" />
                  ))}
                  {imageFiles.map((file, i) => {
                    const previewUrl = URL.createObjectURL(file);
                    return (
                      <div key={i} className="relative w-full h-12 rounded-lg border border-gray-200 overflow-hidden">
                        <img 
                          src={previewUrl} 
                          alt="New Preview" 
                          className="w-full h-full object-cover opacity-80" 
                        />
                        {/* Label kecil "NEW" di atas gambar */}
                        <div className="absolute top-0 right-0 bg-[#C19B5F] text-white text-[8px] font-bold px-1.5 py-0.5 rounded-bl-lg">
                          NEW
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-[#3E2723] font-serif font-bold">
              <span>📦</span> <h3>Inventory</h3>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Stock Qty</label>
              <input 
                type="number" name="stock_qty" value={formData.stock_qty} onChange={handleChange} placeholder="12"
                className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]" required
              />
            </div>
          </div>

          {isEditMode && (
            <div className="bg-[#FAF9F5] p-4 rounded-2xl border border-gray-200 space-y-3">
              <button 
                type="button" onClick={() => handleSubmit(true)} disabled={loading}
                className="w-full bg-[#3E2723] text-white p-3 rounded-xl font-semibold text-sm hover:bg-[#2D1B19]"
              >
                💾 Save Changes
              </button>
              <button 
                type="button" onClick={() => navigate('/admin/dashboard')}
                className="w-full bg-white border border-gray-300 text-gray-600 p-3 rounded-xl font-semibold text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
              <div className="pt-2 border-t border-gray-200">
                <button 
                  type="button" onClick={handleDeleteAction}
                  className="w-full text-red-600 bg-red-50 hover:bg-red-100 p-3 rounded-xl font-semibold text-sm"
                >
                  🗑️ Delete Product
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductForm;