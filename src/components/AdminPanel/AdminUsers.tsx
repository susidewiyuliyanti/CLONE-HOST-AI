import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Search,
  Plus,
  Trash2,
  Edit2,
  Clock,
  Radio,
  CheckCircle2,
  AlertTriangle,
  X
} from 'lucide-react';
import { User, UserPlan, UserStatus, LivePlatform } from '../../types';

export const AdminUsers: React.FC = () => {
  const {
    users,
    addUser,
    updateUser,
    deleteUser,
    showToast
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterPlan, setFilterPlan] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Modal Create / Edit User
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tiktokHandle: '',
    shopeeHandle: '',
    websiteUrl: '',
    platforms: ['TikTok', 'Shopee'] as LivePlatform[],
    plan: 'UMKM' as UserPlan,
    remainingHours: 100,
    totalHoursUsed: 0,
    avatarCount: 3,
    status: 'active' as UserStatus,
    streamKeyConfigured: true
  });

  // Filtered Users
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.tiktokHandle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (u.shopeeHandle || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (u.websiteUrl || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPlan = filterPlan === 'all' || u.plan === filterPlan;
    const matchesStatus = filterStatus === 'all' || u.status === filterStatus;

    return matchesSearch && matchesPlan && matchesStatus;
  });

  const openAddModal = () => {
    setEditingUserId(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      tiktokHandle: '',
      shopeeHandle: '',
      websiteUrl: '',
      platforms: ['TikTok', 'Shopee', 'Website'],
      plan: 'UMKM',
      remainingHours: 100,
      totalHoursUsed: 0,
      avatarCount: 3,
      status: 'active',
      streamKeyConfigured: true
    });
    setIsModalOpen(true);
  };

  const openEditModal = (user: User) => {
    setEditingUserId(user.id);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      tiktokHandle: user.tiktokHandle,
      shopeeHandle: user.shopeeHandle || '',
      websiteUrl: user.websiteUrl || '',
      platforms: user.platforms || ['TikTok'],
      plan: user.plan,
      remainingHours: user.remainingHours,
      totalHoursUsed: user.totalHoursUsed,
      avatarCount: user.avatarCount,
      status: user.status,
      streamKeyConfigured: user.streamKeyConfigured
    });
    setIsModalOpen(true);
  };

  const toggleFormPlatform = (platform: LivePlatform) => {
    setFormData((prev) => {
      const exists = prev.platforms.includes(platform);
      if (exists && prev.platforms.length === 1) return prev;
      return {
        ...prev,
        platforms: exists
          ? prev.platforms.filter((p) => p !== platform)
          : [...prev.platforms, platform]
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.tiktokHandle) {
      showToast('Mohon isi nama, email, dan username TikTok.');
      return;
    }

    if (editingUserId) {
      updateUser(editingUserId, formData);
      showToast(`Data ${formData.name} berhasil diperbarui.`);
    } else {
      addUser({
        ...formData,
        tiktokHandle: formData.tiktokHandle.startsWith('@') ? formData.tiktokHandle : `@${formData.tiktokHandle}`
      });
    }

    setIsModalOpen(false);
  };

  const handleAddHours = (userId: string, hoursToAdd: number) => {
    const target = users.find((u) => u.id === userId);
    if (!target) return;
    const newHours = target.remainingHours + hoursToAdd;
    updateUser(userId, { remainingHours: newHours });
    showToast(`+${hoursToAdd} jam ditambahkan untuk ${target.name} (Total: ${newHours} Jam)`);
  };

  const handleToggleStatus = (userId: string) => {
    const target = users.find((u) => u.id === userId);
    if (!target) return;

    let nextStatus: UserStatus = 'active';
    if (target.status === 'active') nextStatus = 'live';
    else if (target.status === 'live') nextStatus = 'suspended';
    else if (target.status === 'suspended') nextStatus = 'active';

    updateUser(userId, { status: nextStatus });
    showToast(`Status ${target.name} diubah menjadi: ${nextStatus.toUpperCase()}`);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Data Pengguna Real-Time
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Total {users.length} toko terdaftar • Sinkronisasi otomatis ke seluruh sesi browser
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/25 transition-all cursor-pointer flex items-center justify-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Pengguna Baru</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama, email, atau @akun TikTok..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-600 transition-colors"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <select
            value={filterPlan}
            onChange={(e) => setFilterPlan(e.target.value)}
            aria-label="Filter berdasarkan Paket"
            className="text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <option value="all">Semua Paket</option>
            <option value="Free Trial">Free Trial</option>
            <option value="Starter">Starter (Rp299rb)</option>
            <option value="UMKM">UMKM (Rp699rb)</option>
            <option value="Pro">Pro (Rp1.5jt)</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            aria-label="Filter berdasarkan Status"
            className="text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <option value="all">Semua Status</option>
            <option value="live">Sedang Live</option>
            <option value="active">Aktif</option>
            <option value="suspended">Tersuspensi</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3.5 px-4">Pengguna / Toko</th>
                <th className="py-3.5 px-4">Paket</th>
                <th className="py-3.5 px-4">Sisa Kuota Jam</th>
                <th className="py-3.5 px-4">Avatar</th>
                <th className="py-3.5 px-4">Status AI Host</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-200">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 dark:text-slate-500">
                    Tidak ada pengguna yang cocok dengan pencarian.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                    {/* User Info */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center flex-shrink-0 text-xs">
                          {user.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 flex-wrap">
                            <span>{user.name}</span>
                            {(user.platforms || ['TikTok']).map((plat) => (
                              <span
                                key={plat}
                                className={`text-[9px] font-black px-1.5 py-0.2 rounded uppercase ${
                                  plat === 'Shopee'
                                    ? 'bg-orange-100 dark:bg-orange-950/70 text-orange-700 dark:text-orange-300'
                                    : plat === 'Website'
                                    ? 'bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300'
                                    : 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                                }`}
                              >
                                {plat === 'Website' ? 'Web Sync' : plat}
                              </span>
                            ))}
                          </div>
                          <div className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold">
                            {user.tiktokHandle}
                            {user.shopeeHandle ? ` • ${user.shopeeHandle}` : ''}
                          </div>
                          <div className="text-[10px] text-slate-400 dark:text-slate-500">
                            {user.email}
                            {user.websiteUrl ? ` • ${user.websiteUrl}` : ''}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Plan Badge */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          user.plan === 'Pro'
                            ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300 border border-purple-300/40'
                            : user.plan === 'UMKM'
                            ? 'bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60'
                            : user.plan === 'Starter'
                            ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-300/40'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {user.plan}
                      </span>
                    </td>

                    {/* Hours Balance & Quick Recharge */}
                    <td className="py-3.5 px-4">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-black text-slate-900 dark:text-white text-xs">
                            {user.remainingHours} Jam Sisa
                          </span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500">
                            {user.totalHoursUsed} Jam Terpakai
                          </span>
                        </div>
                        <div className="flex gap-1.5 pt-1">
                          <button
                            onClick={() => handleAddHours(user.id, 10)}
                            className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 font-bold text-[10px] border border-slate-200 dark:border-slate-700 cursor-pointer"
                            title="Tambah 10 Jam Langsung"
                          >
                            +10 Jam
                          </button>
                          <button
                            onClick={() => handleAddHours(user.id, 50)}
                            className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 font-bold text-[10px] border border-slate-200 dark:border-slate-700 cursor-pointer"
                            title="Tambah 50 Jam Langsung"
                          >
                            +50 Jam
                          </button>
                        </div>
                      </div>
                    </td>

                    {/* Avatars */}
                    <td className="py-3.5 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      {user.avatarCount} Clone
                    </td>

                    {/* Status Pill Toggle */}
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => handleToggleStatus(user.id)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all ${
                          user.status === 'live'
                            ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 ring-1 ring-emerald-400/50'
                            : user.status === 'active'
                            ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300'
                            : 'bg-red-50 dark:bg-red-950/80 text-red-700 dark:text-red-300'
                        }`}
                        title="Klik untuk ubah status (Live -> Suspended -> Active)"
                      >
                        {user.status === 'live' && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                        )}
                        <span>{user.status}</span>
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(user)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                          title="Edit Pengguna"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Hapus pengguna ${user.name}?`)) {
                              deleteUser(user.id);
                            }
                          }}
                          className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                          title="Hapus Pengguna"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit User Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden text-left">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                {editingUserId ? 'Edit Data Pengguna' : 'Tambah Pengguna Baru'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
                Perubahan langsung tersimpan dan aktif secara real-time.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Nama Lengkap / Perusahaan
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Akun TikTok Shop
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="@namatoko"
                      value={formData.tiktokHandle}
                      onChange={(e) => setFormData({ ...formData, tiktokHandle: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Toko Shopee Live (Opsional)
                    </label>
                    <input
                      type="text"
                      placeholder="shopee.co.id/namatoko"
                      value={formData.shopeeHandle}
                      onChange={(e) => setFormData({ ...formData, shopeeHandle: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Website Perusahaan (Sinkronisasi)
                    </label>
                    <input
                      type="text"
                      placeholder="https://perusahaan.co.id"
                      value={formData.websiteUrl}
                      onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Channel Aktif
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['TikTok', 'Shopee', 'Website'] as LivePlatform[]).map((plat) => (
                      <button
                        key={plat}
                        type="button"
                        onClick={() => toggleFormPlatform(plat)}
                        className={`py-1.5 px-2 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
                          formData.platforms.includes(plat)
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {plat === 'Website' ? 'Website Sync' : `${plat} Live`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Alamat Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Nomor WhatsApp
                    </label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Paket Langganan
                    </label>
                    <select
                      value={formData.plan}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value as UserPlan })}
                      className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                    >
                      <option value="Free Trial">Free Trial</option>
                      <option value="Starter">Starter</option>
                      <option value="UMKM">UMKM</option>
                      <option value="Pro">Pro</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Sisa Kuota Jam
                    </label>
                    <input
                      type="number"
                      value={formData.remainingHours}
                      onChange={(e) => setFormData({ ...formData, remainingHours: Number(e.target.value) })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Status AI
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as UserStatus })}
                      className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                    >
                      <option value="active">Aktif</option>
                      <option value="live">Sedang Live</option>
                      <option value="suspended">Tersuspensi</option>
                    </select>
                  </div>
                </div>

                <div className="pt-3 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition-all cursor-pointer"
                  >
                    {editingUserId ? 'Simpan Perubahan' : 'Buat Pengguna'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
