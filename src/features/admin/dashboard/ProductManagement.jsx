import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminProducts, deleteProduct } from './dashboardService';

const ProductManagement = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('published');

  useEffect(() => {
    let isMounted = true;

    async function loadDashboardData() {
      try {
        const data = await getAdminProducts();
        if (isMounted) {
          setProducts(data || []);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          alert('Failed to load products: ' + err.message);
          setLoading(false);
        }
      }
    }

    loadDashboardData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      try {
        await deleteProduct(id);
        setProducts(prev => prev.filter(p => p.id !== id));
      } catch (err) {
        alert('Failed to delete product: ' + err.message);
      }
    }
  };

  const getStatusBadge = (stock) => {
    if (stock === 0) {
      return <span className="bg-[#F5EAE6] text-[#C15F5F] text-xs font-semibold px-3 py-1 rounded-full">Out of Stock</span>;
    } else if (stock <= 15) {
      return <span className="bg-[#FFF9E6] text-[#C19B5F] text-xs font-semibold px-3 py-1 rounded-full">Low Stock</span>;
    } else {
      return <span className="bg-[#EDF5E6] text-[#5FC162] text-xs font-semibold px-3 py-1 rounded-full">In Stock</span>;
    }
  };

  // Filter data berdasarkan tab yang aktif
  const displayedProducts = products.filter(product => 
    activeTab === 'published' ? product.is_published === true : product.is_published === false
  );

  return (
    <div>
      {/* Header Title Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 lg:mb-8">
        <div>
          <h2 className="text-2xl lg:text-3xl font-serif font-bold text-[#3E2723]">Product Management</h2>
          <p className="text-xs lg:text-sm text-gray-500 mt-1">Manage your batik collection catalog and inventory levels.</p>
        </div>
        <button 
          onClick={() => navigate('/admin/products/new')}
          className="w-full sm:w-auto justify-center bg-[#3E2723] text-white text-sm font-semibold px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-[#2D1B19] transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
          </svg>
          Add New Product
        </button>
      </div>

      {/* Main Catalog Card */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
        
        {/* Tabs Navigation */}
        <div className="flex gap-6 border-b border-gray-200 px-4 lg:px-6 pt-4 bg-[#FAF9F5] overflow-x-auto whitespace-nowrap">
          <button 
            onClick={() => setActiveTab('published')}
            className={`pb-3 text-sm font-semibold transition-colors ${activeTab === 'published' ? 'text-[#3E2723] border-b-2 border-[#3E2723]' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Published Products
          </button>
          <button 
            onClick={() => setActiveTab('draft')}
            className={`pb-3 text-sm font-semibold transition-colors ${activeTab === 'draft' ? 'text-[#3E2723] border-b-2 border-[#3E2723]' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Drafts
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF9F5] border-b border-gray-200 text-[11px] font-bold tracking-wider text-gray-400 uppercase">
                <th className="py-4 px-6 w-[35%]">Product Name</th>
                <th className="py-4 px-6">Technique</th>
                <th className="py-4 px-6">Price</th>
                <th className="py-4 px-6">Stock</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-center w-[15%]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-[#3E2723]">
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-gray-400">Loading your beautiful collection...</td>
                </tr>
              ) : displayedProducts.length === 0 ? ( 
                <tr>
                  <td colSpan="6" className="text-center py-12 text-gray-400">No products found in this section.</td>
                </tr>
              ) : (
                displayedProducts.map((product) => {
                  const primaryImg = product.product_images?.find(img => img.is_primary)?.storage_path;
                  
                  return (
                    <tr key={product.id} className="hover:bg-[#FAF9F5]/40 transition-colors">
                      {/* Product Name */}
                      <td className="py-5 px-6 flex items-center gap-4">
                        <div className="w-14 h-14 bg-gray-100 rounded-xl border border-gray-200 flex items-center justify-center overflow-hidden flex-shrink-0">
                          {primaryImg ? (
                            <img src={primaryImg} alt={product.name} className="w-full h-full object-cover" />
                          ) : (
                            <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-base text-gray-800">{product.name}</p>
                        </div>
                      </td>

                      {/* Technique */}
                      <td className="py-5 px-6 font-medium text-gray-600">
                        {product.production_technique || '-'}
                      </td>

                      {/* Price */}
                      <td className="py-5 px-6 font-medium text-gray-600">
                        Rp {product.base_price?.toLocaleString('id-ID') || '0'}
                      </td>

                      {/* Stock */}
                      <td className="py-5 px-6 font-semibold text-gray-700">{product.stock_qty}</td>

                      {/* Status Tag */}
                      <td className="py-5 px-6">{getStatusBadge(product.stock_qty)}</td>

                      {/* Action Buttons */}
                      <td className="py-5 px-6 text-center">
                        <div className="flex items-center justify-center gap-3">
                          <button 
                            onClick={() => navigate(`/admin/products/edit/${product.id}`)}
                            className="p-2 text-gray-400 hover:text-[#3E2723] hover:bg-gray-100 rounded-lg transition-all"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          <button 
                            onClick={() => handleDelete(product.id, product.name)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer / Pagination Controls */}
        <div className="bg-[#FAF9F5] border-t border-gray-200 px-6 py-4 flex items-center justify-between text-xs text-gray-500 font-medium">
          <span>Showing {loading ? 0 : displayedProducts.length} items in this section</span>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-200 bg-white rounded-lg hover:bg-gray-50 transition-colors shadow-sm text-gray-600 font-semibold disabled:opacity-50">Previous</button>
            <button className="px-4 py-2 border border-gray-200 bg-white rounded-lg hover:bg-gray-50 transition-colors shadow-sm text-gray-600 font-semibold disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductManagement;