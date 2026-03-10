import { useState } from 'react';
import { Search, Megaphone, TrendingUp, Percent, MousePointerClick, Edit, Trash2, Save, X, Ticket, Plus } from 'lucide-react';
import StatCard from '../components/ui/StatCard';
import { initialCampaignsData, initialPromoCodes } from '../data/mockData';

const Marketing = () => {
  const [marketingSearch, setMarketingSearch] = useState('');
  const [campaignsList, setCampaignsList] = useState(initialCampaignsData);
  const [isCampaignModalOpen, setIsCampaignModalOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [campaignForm, setCampaignForm] = useState({ id: '', name: '', platform: 'Meta Ads', spend: 0, revenue: 0, status: 'Active' });
  const [promos, setPromos] = useState(initialPromoCodes);
  const [isManagingPromos, setIsManagingPromos] = useState(false);
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoDiscount, setNewPromoDiscount] = useState('');

  const stripCurrency = (str) => parseFloat(String(str).replace(/[^0-9.-]+/g, "")) || 0;

  const handleOpenAddCampaign = () => {
    setEditingCampaign(null);
    setCampaignForm({ id: `CMP-${Math.floor(Math.random()*1000).toString().padStart(3,'0')}`, name: '', platform: 'Meta Ads', spend: '', revenue: '', status: 'Active' });
    setIsCampaignModalOpen(true);
  };
  const handleOpenEditCampaign = (campaign) => {
    setEditingCampaign(campaign);
    setCampaignForm({ ...campaign, spend: stripCurrency(campaign.spend), revenue: stripCurrency(campaign.revenue) });
    setIsCampaignModalOpen(true);
  };
  const handleDeleteCampaign = (id) => setCampaignsList(campaignsList.filter(c => c.id !== id));
  const handleSaveCampaign = () => {
    if (!campaignForm.name) return;
    const spendNum = parseFloat(campaignForm.spend) || 0;
    const revenueNum = parseFloat(campaignForm.revenue) || 0;
    let roi = spendNum === 0 && revenueNum > 0 ? '∞' : spendNum > 0 ? `${Math.round(((revenueNum-spendNum)/spendNum)*100)}%` : '0%';
    const finalCampaign = { ...campaignForm, spend: `$${spendNum.toFixed(2)}`, revenue: `$${revenueNum.toFixed(2)}`, roi };
    if (editingCampaign) setCampaignsList(campaignsList.map(c => c.id === editingCampaign.id ? finalCampaign : c));
    else setCampaignsList([finalCampaign, ...campaignsList]);
    setIsCampaignModalOpen(false);
  };

  const filteredCampaigns = campaignsList.filter(c =>
    c.name.toLowerCase().includes(marketingSearch.toLowerCase()) ||
    c.platform.toLowerCase().includes(marketingSearch.toLowerCase()) ||
    c.status.toLowerCase().includes(marketingSearch.toLowerCase())
  );
  const totalSpend = campaignsList.reduce((acc, curr) => acc + stripCurrency(curr.spend), 0);
  const totalRev = campaignsList.reduce((acc, curr) => acc + stripCurrency(curr.revenue), 0);
  const avgRoi = totalSpend > 0 ? Math.round(((totalRev-totalSpend)/totalSpend)*100) : 0;

  return (
    <div className="space-y-5 lg:space-y-6 animate-in fade-in duration-500 relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Marketing Campaigns</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">Track ad spend, measure ROI, and optimize promotional efforts.</p>
        </div>
        <button onClick={handleOpenAddCampaign}
          className="self-start sm:self-auto bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors shadow-sm shadow-blue-200 dark:shadow-none flex items-center">
          <Megaphone className="w-4 h-4 mr-2" /> New Campaign
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Ad Spend"   value={`$${totalSpend.toLocaleString()}`}  change="Dynamic" isPositive={false} icon={Megaphone}       customColorClass="bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400" />
        <StatCard title="Revenue from Ads" value={`$${totalRev.toLocaleString()}`}     change="Dynamic" isPositive={true}  icon={TrendingUp}      customColorClass="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400" />
        <StatCard title="Average ROI"      value={`${avgRoi}%`}                        change="Dynamic" isPositive={true}  icon={Percent}         customColorClass="bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400" />
        <StatCard title="Total Clicks"     value="4,240"                                change="+8.1%"   isPositive={true}  icon={MousePointerClick} customColorClass="bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" />
      </div>

      {/* Campaign Table + Promos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50/30 dark:bg-slate-800/50">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Campaign Performance</h2>
            <div className="relative w-full sm:w-56">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" placeholder="Search campaigns..." value={marketingSearch} onChange={(e) => setMarketingSearch(e.target.value)}
                className="pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 w-full bg-white dark:bg-slate-900 dark:text-white shadow-sm" />
            </div>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400 min-w-[560px]">
              <thead className="bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-semibold border-b border-slate-100 dark:border-slate-700">
                <tr>
                  <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Campaign</th>
                  <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs hidden md:table-cell">Platform</th>
                  <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Spend</th>
                  <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">Revenue</th>
                  <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs">ROI</th>
                  <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs text-center hidden sm:table-cell">Status</th>
                  <th className="px-4 sm:px-6 py-4 uppercase tracking-wider text-xs text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                {filteredCampaigns.length > 0 ? filteredCampaigns.map((camp, idx) => (
                  <tr key={idx} className="hover:bg-blue-50/30 dark:hover:bg-slate-700/30 transition-colors">
                    <td className="px-4 sm:px-6 py-4">
                      <span className="font-bold text-slate-900 dark:text-white block text-xs sm:text-sm leading-tight">{camp.name}</span>
                      <span className="text-xs text-slate-400 font-medium md:hidden">{camp.platform}</span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 font-medium text-xs sm:text-sm hidden md:table-cell">{camp.platform}</td>
                    <td className="px-4 sm:px-6 py-4 font-medium text-xs sm:text-sm">{camp.spend}</td>
                    <td className="px-4 sm:px-6 py-4 font-bold text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm">{camp.revenue}</td>
                    <td className="px-4 sm:px-6 py-4 font-bold text-blue-700 dark:text-blue-400 text-xs sm:text-sm">{camp.roi}</td>
                    <td className="px-4 sm:px-6 py-4 text-center hidden sm:table-cell">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border inline-block ${camp.status === 'Active' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800' : 'bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600'}`}>{camp.status}</span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-1">
                        <button onClick={() => handleOpenEditCampaign(camp)} className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-700 rounded-lg transition-colors"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => handleDeleteCampaign(camp.id)} className="p-1.5 text-rose-500 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-slate-700 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="7" className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                    <div className="flex flex-col items-center space-y-2"><Search className="w-8 h-8 text-slate-300" /><p>No campaigns found.</p>
                      <button onClick={() => setMarketingSearch('')} className="text-blue-700 text-sm font-bold">Clear filter</button></div>
                  </td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Promos */}
        <div className="bg-white dark:bg-slate-800 p-5 lg:p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-base lg:text-lg font-bold text-slate-900 dark:text-white flex items-center"><Ticket className="w-5 h-5 mr-2 text-blue-700 dark:text-blue-400" />Active Promos</h2>
          </div>
          <div className="space-y-3 flex-1 overflow-y-auto pr-0.5">
            {isManagingPromos && (
              <div className="p-3 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-900/20 mb-3 space-y-2 animate-in fade-in slide-in-from-top-2">
                <h3 className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wider">Add New Promo</h3>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input type="text" placeholder="Code (e.g. SALE20)" value={newPromoCode} onChange={(e) => setNewPromoCode(e.target.value.toUpperCase())}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-400" />
                  <input type="text" placeholder="Discount" value={newPromoDiscount} onChange={(e) => setNewPromoDiscount(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-400" />
                </div>
                <button onClick={() => { if(newPromoCode&&newPromoDiscount){setPromos([{code:newPromoCode,uses:0,discount:newPromoDiscount,revenue:'$0',status:'Active'},...promos]);setNewPromoCode('');setNewPromoDiscount('');}}}
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 rounded-lg text-xs flex items-center justify-center">
                  <Plus className="w-3.5 h-3.5 mr-1" /> Save Promo
                </button>
              </div>
            )}
            {promos.map((promo, idx) => (
              <div key={idx} className="p-3 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-blue-100 dark:hover:border-slate-600 hover:bg-blue-50/30 dark:hover:bg-slate-700/30 transition-all group relative">
                {isManagingPromos && (
                  <button onClick={() => setPromos(promos.filter((_,i) => i !== idx))}
                    className="absolute -top-2 -right-2 bg-rose-100 dark:bg-rose-900 text-rose-600 dark:text-rose-300 hover:bg-rose-500 hover:text-white p-1.5 rounded-full transition-colors shadow-sm z-10">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
                <div className="flex justify-between items-start mb-2">
                  <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold text-xs tracking-widest rounded border border-slate-200 dark:border-slate-700 border-dashed group-hover:border-blue-300 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">{promo.code}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${promo.status === 'Active' ? 'text-emerald-500' : 'text-slate-400'}`}>{promo.status}</span>
                </div>
                <div className="mt-2 flex justify-between items-end">
                  <div><p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium uppercase mb-0.5">Discount</p><p className="font-bold text-slate-900 dark:text-white text-sm">{promo.discount}</p></div>
                  <div className="text-right"><p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium uppercase mb-0.5">Generated</p><p className="font-bold text-emerald-600 dark:text-emerald-400 text-sm">{promo.revenue}</p></div>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-700 flex justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>Total Uses</span><span className="font-bold text-slate-700 dark:text-slate-300">{promo.uses}×</span>
                </div>
              </div>
            ))}
            {promos.length === 0 && <div className="text-center py-8 text-slate-500 text-sm font-medium">No promos available.</div>}
          </div>
          <button onClick={() => setIsManagingPromos(!isManagingPromos)}
            className={`w-full mt-4 font-bold py-2.5 rounded-xl text-sm transition-colors shadow-sm ${isManagingPromos ? 'bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 text-white' : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200'}`}>
            {isManagingPromos ? 'Done Managing' : 'Manage Promos'}
          </button>
        </div>
      </div>

      {/* Campaign Modal — full screen on mobile */}
      {isCampaignModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-800 rounded-t-2xl sm:rounded-2xl shadow-xl w-full sm:max-w-md overflow-hidden animate-in slide-in-from-bottom-5 sm:zoom-in-95 duration-200 border border-slate-200 dark:border-slate-700 max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">{editingCampaign ? 'Edit Campaign' : 'Add Campaign'}</h3>
              <button onClick={() => setIsCampaignModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-4 overflow-y-auto">
              <div><label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Campaign Name</label>
                <input type="text" value={campaignForm.name} onChange={(e) => setCampaignForm({...campaignForm, name: e.target.value})}
                  className="w-full font-medium border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100 outline-none" placeholder="e.g. End of Year Sale" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Platform</label>
                  <select value={campaignForm.platform} onChange={(e) => setCampaignForm({...campaignForm, platform: e.target.value})} className="w-full font-medium border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100 outline-none">
                    <option>Meta Ads</option><option>Google Ads</option><option>TikTok Shop</option><option>Email Marketing</option><option>Other</option>
                  </select></div>
                <div><label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Status</label>
                  <select value={campaignForm.status} onChange={(e) => setCampaignForm({...campaignForm, status: e.target.value})} className="w-full font-medium border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100 outline-none">
                    <option>Active</option><option>Completed</option>
                  </select></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Spend ($)</label>
                  <input type="number" min="0" value={campaignForm.spend} onChange={(e) => setCampaignForm({...campaignForm, spend: e.target.value})} className="w-full font-medium border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100 outline-none" /></div>
                <div><label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Revenue ($)</label>
                  <input type="number" min="0" value={campaignForm.revenue} onChange={(e) => setCampaignForm({...campaignForm, revenue: e.target.value})} className="w-full font-medium border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 dark:text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-100 outline-none" /></div>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">*ROI auto-calculated.</p>
            </div>
            <div className="p-4 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-2 bg-slate-50/50 dark:bg-slate-800/50">
              <button onClick={() => setIsCampaignModalOpen(false)} className="px-4 py-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSaveCampaign} className="px-5 py-2 text-sm font-bold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 rounded-xl shadow-sm flex items-center"><Save className="w-4 h-4 mr-2" /> Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Marketing;
