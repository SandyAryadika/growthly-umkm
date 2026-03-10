import { useState } from 'react';
import { Search, Plus, Edit, Trash2, Save, X, Package, Archive, AlertCircle } from 'lucide-react';
import StatCard from '../components/ui/StatCard';
import { initialInventoryData } from '../data/mockData';

const Products = () => {
  const [productsList, setProductsList] = useState(initialInventoryData);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({ id: '', name: '', category: 'Accessories', price: '', stock: 0 });
  const [productSearch, setProductSearch] = useState('');
  const [stockFilter, setStockFilter] = useState('all');

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setProductForm({ id: `PRD-${Math.floor(Math.random()*1000).toString().padStart(3,'0')}`, name: '', category: 'Accessories', price: '$0.00', stock: 0 });
    setIsProductModalOpen(true);
  };
  const handleOpenEdit = (product) => { setEditingProduct(product); setProductForm(product); setIsProductModalOpen(true); };
  const handleDelete = (id) => setProductsList(productsList.filter(p => p.id !== id));
  const handleSave = () => {
    if (!productForm.name) return;
    const stockNum = parseInt(productForm.stock, 10) || 0;
    const status = stockNum === 0 ? 'Out of Stock' : stockNum <= 20 ? 'Low Stock' : 'In Stock';
    const finalProduct = { ...productForm, stock: stockNum, status };
    if (editingProduct) setProductsList(productsList.map(p => p.id === editingProduct.id ? finalProduct : p));
    else setProductsList([finalProduct, ...productsList]);
    setIsProductModalOpen(false);
  };

  const filteredProducts = productsList.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(productSearch.toLowerCase()) || product.id.toLowerCase().includes(productSearch.toLowerCase());
    const statusFormatted = product.status === 'In Stock' ? 'in-stock' : product.status === 'Low Stock' ? 'low-stock' : 'out-of-stock';
    return matchesSearch && (stockFilter === 'all' || statusFormatted === stockFilter);
  });

  const lowStockCount = productsList.filter(p => p.status === 'Low Stock').length;
  const outOfStockCount = productsList.filter(p => p.status === 'Out of Stock').length;

  const statusClass = (status) => {
    if (status === 'In Stock') return 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800';
    if (status === 'Low Stock') return 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-800';
    return 'bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-800';
  };

  return (
    <div className="space-y-5 lg:space-y-6 animate-in fade-in duration-500 relative">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Products & Inventory</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">Manage your catalog, monitor stock levels, and prevent lost sales.</p>
        </div>
        <button onClick={handleOpenAdd}
          className="self-start sm:self-auto bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors shadow-sm shadow-blue-200 dark:shadow-none flex items-center">
          <Plus className="w-4 h-4 mr-2" /> Add Product
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard title="Total Products"   value={productsList.length}  change={`+${Math.max(0,productsList.length-6)}`} isPositive={true}  icon={Package} />
        <StatCard title="Low Stock"        value={lowStockCount}         change="Action Needed" isPositive={false} icon={AlertCircle} customColorClass="bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400" />
        <StatCard title="Out of Stock"     value={outOfStockCount}       change="Lost Revenue"  isPositive={false} icon={Archive}     customColorClass="bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400" />
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50/30 dark:bg-slate-800/50">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Inventory Status</h2>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
            <select value={stockFilter} onChange={(e) => setStockFilter(e.target.value)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-medium rounded-lg px-3 py-2 outline-none text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-blue-100 cursor-pointer shadow-sm">
              <option value="all">All Inventory</option>
              <option value="in-stock">In Stock</option>
              <option value="low-stock">Low Stock</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" placeholder="Search products..." value={productSearch} onChange={(e) => setProductSearch(e.target.value)}
                className="pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 w-full sm:w-56 bg-white dark:bg-slate-900 dark:text-white shadow-sm" />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400 min-w-[500px]">
            <thead className="bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-semibold border-b border-slate-100 dark:border-slate-700">
              <tr>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Product</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs hidden sm:table-cell">Category</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Price</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs hidden md:table-cell">Stock</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Status</th>
                <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
              {filteredProducts.length > 0 ? filteredProducts.map((product, idx) => (
                <tr key={idx} className="hover:bg-blue-50/30 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-400 shrink-0"><Package className="w-4 h-4" /></div>
                      <div>
                        <span className="font-bold text-slate-900 dark:text-white block text-xs sm:text-sm leading-tight">{product.name}</span>
                        <span className="text-xs text-slate-400 font-medium sm:hidden">{product.category}</span>
                        <span className="text-xs text-slate-400 font-medium">{product.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 sm:px-6 py-4 font-medium text-xs sm:text-sm hidden sm:table-cell">{product.category}</td>
                  <td className="px-4 sm:px-6 py-4 font-bold text-slate-900 dark:text-white text-xs sm:text-sm">{product.price}</td>
                  <td className="px-4 sm:px-6 py-4 font-semibold text-slate-900 dark:text-white text-xs sm:text-sm hidden md:table-cell">{product.stock} units</td>
                  <td className="px-4 sm:px-6 py-4">
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-bold border ${statusClass(product.status)}`}>{product.status}</span>
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-1">
                      <button onClick={() => handleOpenEdit(product)} className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-700 rounded-lg transition-colors"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(product.id)} className="p-1.5 text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-slate-700 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="6" className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                  <div className="flex flex-col items-center space-y-2"><Archive className="w-8 h-8 text-slate-300" /><p>No products found.</p>
                    <button onClick={() => { setProductSearch(''); setStockFilter('all'); }} className="text-blue-700 text-sm font-bold">Clear all filters</button>
                  </div></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Modal — bottom sheet on mobile */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-800 rounded-t-2xl sm:rounded-2xl shadow-xl w-full sm:max-w-md overflow-hidden animate-in slide-in-from-bottom-5 sm:zoom-in-95 duration-200 border border-slate-200 dark:border-slate-700 max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => setIsProductModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-4 overflow-y-auto">
              <div><label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Product Name</label>
                <input type="text" value={productForm.name} onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                  className="w-full font-medium border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100 outline-none" placeholder="e.g. Organic Serum" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Category</label>
                  <select value={productForm.category} onChange={(e) => setProductForm({...productForm, category: e.target.value})} className="w-full font-medium border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100 outline-none">
                    <option>Apparel</option><option>Accessories</option><option>Home Goods</option><option>Skincare</option>
                  </select></div>
                <div><label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Price</label>
                  <input type="text" value={productForm.price} onChange={(e) => setProductForm({...productForm, price: e.target.value})}
                    className="w-full font-medium border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100 outline-none" placeholder="e.g. $25.00" /></div>
              </div>
              <div><label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Stock Level</label>
                <input type="number" min="0" value={productForm.stock} onChange={(e) => setProductForm({...productForm, stock: e.target.value})}
                  className="w-full font-medium border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100 outline-none" />
                <p className="text-[10px] text-slate-400 mt-1 font-medium">*Status auto-calculated.</p></div>
            </div>
            <div className="p-4 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-2 bg-slate-50/50 dark:bg-slate-800/50">
              <button onClick={() => setIsProductModalOpen(false)} className="px-4 py-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} className="px-5 py-2 text-sm font-bold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 rounded-xl shadow-sm flex items-center"><Save className="w-4 h-4 mr-2" /> Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
