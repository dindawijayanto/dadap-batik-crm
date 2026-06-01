import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, saveProduct, uploadProductImages } from './productService';
import { deleteProduct } from '../dashboard/dashboardService';

const ProductForm = () => {
  const { id } = useParams(); // Jika ada id, berarti Mode Edit 
  const isEditMode = !!id;
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);
  
  // State Form fields gabungan dari Add & Edit UI
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    motif_name: '',
    production_technique: 'Batik Tulis (Hand-painted)',
    origin: '',
    era_collection: '',
    philosophy: '',
    material: '',
    dye_type: '',
    dimensions: '',
    care_instructions: '',
    base_price: '',
    stock_qty: 1,
    category: 'Classic Heritage' // Default category untuk column table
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
            description: data.description || '',
            motif_name: data.motif_name || '',
            production_technique: data.production_technique || 'Batik Tulis (Hand-painted)',
            origin: data.origin || '',
            era_collection: data.era_collection || '',
            philosophy: data.philosophy || '',
            material: data.material || '',
            dye_type: data.dye_type || '',
            dimensions: data.dimensions || '',
            care_instructions: data.care_instructions || '',
            base_price: data.base_price || '',
            stock_qty: data.stock_qty || 0,
            category: data.category || 'Classic Heritage'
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
      setImageFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async (isPublishedAction) => {
  if (isPublishedAction) {
    if (
      formData.name.trim() === '' ||
      formData.description.trim() === '' ||
      formData.base_price === '' ||
      formData.stock_qty === ''
    ) {
      alert("⚠️ Harap isi semua field wajib (Nama, Deskripsi, Harga, dan Stok) sebelum melakukan Publish.");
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
        // Menyinkronkan Era/Collection ke field Category untuk table listing
        category: formData.era_collection || formData.category 
      };

      // 1. Simpan data text/numbers produk
      const savedProduct = await saveProduct(cleanData, isEditMode ? id : null);
      const targetId = isEditMode ? id : savedProduct.id;

      // 2. Upload file gambar jika ada yang baru ditambahkan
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
          {!isEditMode && <p className="text-xs text-gray-400 mt-1">Register a new piece of artisanal heritage to the premium collection.</p>}
        </div>

        {/* Top Actions for Add Mode */}
        {!isEditMode && (
          <div className="flex flex-row w-full sm:w-auto gap-3">
            <button 
              type="button" 
              onClick={() => handleSubmit(false)}
              disabled={loading}
              className="flex-1 sm:flex-none px-4 lg:px-5 py-2.5 border border-gray-300 rounded-xl font-semibold text-xs lg:text-sm bg-white hover:bg-gray-50 text-[#3E2723]"
            >
              Save as Draft
            </button>
            <button 
              type="button" 
              onClick={() => handleSubmit(true)}
              disabled={loading}
              className="flex-1 sm:flex-none px-4 lg:px-5 py-2.5 bg-[#3E2723] text-white rounded-xl font-semibold text-xs lg:text-sm hover:bg-[#2D1B19]"
            >
              Publish
            </button>
          </div>
        )}
      </div>
      
      {/* Main Form Layout (2 Columns Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* LEFT PANEL: Detailed Forms */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card 1: Basic Information */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-[#3E2723] font-serif font-bold">
              <span>📝</span> <h3>Basic Information</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Product Name</label>
                <input 
                  type="text" name="name" value={formData.name} onChange={handleChange}
                  placeholder="e.g., Premium Silk Parang Kencana"
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]" required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Description</label>
                <textarea 
                  name="description" value={formData.description} onChange={handleChange} rows="5"
                  placeholder="Describe the intricate details and craftsmanship of this batik piece..."
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
                />
              </div>
            </div>
          </div>

          {/* Card 2: Batik & Heritage */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-[#3E2723] font-serif font-bold">
              <span>🎨</span> <h3>Batik & Heritage</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Motif Name</label>
                <input 
                  type="text" name="motif_name" value={formData.motif_name} onChange={handleChange} placeholder="Parang Rusak"
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Production Technique</label>
                <select 
                  name="production_technique" value={formData.production_technique} onChange={handleChange}
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
                >
                  <option>Batik Tulis (Hand-painted)</option>
                  <option>Batik Cap (Stamped)</option>
                  <option>Batik Kombinasi</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Region of Origin</label>
                <input 
                  type="text" name="origin" value={formData.origin} onChange={handleChange} placeholder="e.g., Solo, Central Java"
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Era / Collection</label>
                <input 
                  type="text" name="era_collection" value={formData.era_collection} onChange={handleChange} placeholder="e.g., Heritage Gold 2024"
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Philosophy & Symbolism</label>
              <textarea 
                name="philosophy" value={formData.philosophy} onChange={handleChange} rows="3"
                placeholder="Explain the cultural significance and the story behind the motif..."
                className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
              />
              <p className="text-[10px] text-gray-400 mt-1 italic">This information will be featured on the premium certificate of authenticity.</p>
            </div>
          </div>

          {/* Card 3: Fabric & Material Details */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-[#3E2723] font-serif font-bold">
              <span>🧵</span> <h3>Fabric & Material Details</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Material Type</label>
                <input 
                  type="text" name="material" value={formData.material} onChange={handleChange} placeholder="e.g., Mulberry Silk"
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Dye Type</label>
                <input 
                  type="text" name="dye_type" value={formData.dye_type} onChange={handleChange} placeholder="Natural Sogan Dye"
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Dimensions (cm)</label>
                <input 
                  type="text" name="dimensions" value={formData.dimensions} onChange={handleChange} placeholder="e.g., 250 x 110"
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Care Instructions</label>
              <textarea 
                name="care_instructions" value={formData.care_instructions} onChange={handleChange} rows="2"
                placeholder="Specific handling for natural dyes and delicate fabrics..."
                className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]"
              />
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Media, Pricing, and Form Actions */}
        <div className="space-y-6">
          
          {/* Media Gallery Card */}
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
              <p className="text-xs font-semibold text-gray-600">Drag and drop images here</p>
              <p className="text-[10px] text-gray-400 mt-1">or click to browse files</p>
            </div>
            
            {/* Preview image file names */}
            {(imageFiles.length > 0 || existingImages.length > 0) && (
              <div className="mt-4 space-y-2">
                <p className="text-[11px] font-bold text-gray-400 uppercase">Selected Files / Gallery:</p>
                <div className="grid grid-cols-4 gap-2">
                  {existingImages.map((img) => (
                    <img key={img.id} src={img.storage_path} alt="Preview" className="w-full h-12 object-cover rounded-lg border border-gray-200" />
                  ))}
                  {imageFiles.map((file, i) => (
                    <div key={i} className="w-full h-12 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-400">
                      New
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Pricing & Stock Card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-[#3E2723] font-serif font-bold">
              <span>💰</span> <h3>Commercials</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Base Price (IDR)</label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-sm text-gray-400 font-medium">Rp</span>
                  <input 
                    type="number" name="base_price" value={formData.base_price} onChange={handleChange} placeholder="4,500,000"
                    className="w-full p-3 pl-9 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]" required
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Stock Qty</label>
                <input 
                  type="number" name="stock_qty" value={formData.stock_qty} onChange={handleChange} placeholder="12"
                  className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-xl outline-none focus:border-[#3E2723]" required
                />
              </div>
            </div>
          </div>

          {/* Side Control Panel Actions for Edit Mode */}
          {isEditMode && (
            <div className="bg-[#FAF9F5] p-4 rounded-2xl border border-gray-200 space-y-3">
              <button 
                type="button" onClick={() => handleSubmit(true)} disabled={loading}
                className="w-full bg-[#3E2723] text-white p-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#2D1B19]"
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
                  className="w-full text-red-600 bg-red-50 hover:bg-red-100 p-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
                >
                  🗑️ Delete Product
                </button>
              </div>
              <p className="text-[10px] text-gray-400 text-center mt-2 uppercase tracking-wide">
                ⏱️ Last Edited: Admin 2 hours ago
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ProductForm;