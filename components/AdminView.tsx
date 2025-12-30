
import React, { useState } from 'react';
import { WeddingConfig, RSVP } from '../types';
import { ADMIN_PASSWORD } from '../constants';
import { Settings, Users, ArrowLeft, Save, LogOut } from 'lucide-react';

interface AdminViewProps {
  config: WeddingConfig;
  rsvps: RSVP[];
  onUpdateConfig: (config: WeddingConfig) => void;
}

const AdminView: React.FC<AdminViewProps> = ({ config, rsvps, onUpdateConfig }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [formData, setFormData] = useState<WeddingConfig>(config);
  const [activeTab, setActiveTab] = useState<'settings' | 'rsvps'>('settings');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
    } else {
      alert('Password salah!');
    }
  };

  const handleSave = () => {
    onUpdateConfig(formData);
    alert('Konfigurasi berhasil disimpan!');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-betawi-dark flex items-center justify-center p-6">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full">
          <h1 className="font-title text-3xl text-betawi-dark mb-6 text-center">Admin Login</h1>
          <input 
            type="password" 
            placeholder="Masukkan Password Admin"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg mb-4 outline-none focus:ring-2 focus:ring-betawi-gold"
          />
          <button className="w-full bg-betawi-dark text-betawi-gold py-3 rounded-lg font-bold">Login</button>
          <p className="text-center mt-6">
            <a href="/" className="text-gray-400 text-sm flex items-center justify-center gap-1">
              <ArrowLeft size={14} /> Kembali ke Undangan
            </a>
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-betawi-dark text-white p-6 flex flex-col gap-8">
        <div>
          <h2 className="text-xl font-title text-betawi-gold">Admin Panel</h2>
          <p className="text-xs opacity-50">Undangan Betawi Modern</p>
        </div>

        <nav className="flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${activeTab === 'settings' ? 'bg-betawi-gold text-betawi-dark font-bold' : 'hover:bg-white/10'}`}
          >
            <Settings size={20} /> Pengaturan
          </button>
          <button 
            onClick={() => setActiveTab('rsvps')}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${activeTab === 'rsvps' ? 'bg-betawi-gold text-betawi-dark font-bold' : 'hover:bg-white/10'}`}
          >
            <Users size={20} /> Data RSVP ({rsvps.length})
          </button>
        </nav>

        <div className="mt-auto">
          <a href="/" className="flex items-center gap-2 text-betawi-gold text-sm mb-4 hover:underline">
             <ArrowLeft size={16} /> Lihat Undangan
          </a>
          <button 
            onClick={() => setIsLoggedIn(false)}
            className="flex items-center gap-2 text-red-400 text-sm hover:underline"
          >
            <LogOut size={16} /> Keluar
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-1 p-6 md:p-10 max-h-screen overflow-y-auto">
        {activeTab === 'settings' ? (
          <div className="max-w-4xl space-y-8">
            <header className="flex justify-between items-center">
              <h2 className="text-3xl font-title text-betawi-dark">Pengaturan Undangan</h2>
              <button 
                onClick={handleSave}
                className="bg-green-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 shadow-md"
              >
                <Save size={18} /> Simpan Perubahan
              </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm space-y-4 border border-gray-200">
                <h3 className="font-bold border-b pb-2 mb-4">Profil Pengantin</h3>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Nama Panggilan Pria</label>
                  <input type="text" className="w-full mt-1 border p-2 rounded" value={formData.groomName} onChange={e => setFormData({...formData, groomName: e.target.value})} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Nama Lengkap Pria</label>
                  <input type="text" className="w-full mt-1 border p-2 rounded" value={formData.groomFullName} onChange={e => setFormData({...formData, groomFullName: e.target.value})} />
                </div>
                <hr className="my-4" />
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Nama Panggilan Wanita</label>
                  <input type="text" className="w-full mt-1 border p-2 rounded" value={formData.brideName} onChange={e => setFormData({...formData, brideName: e.target.value})} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Nama Lengkap Wanita</label>
                  <input type="text" className="w-full mt-1 border p-2 rounded" value={formData.brideFullName} onChange={e => setFormData({...formData, brideFullName: e.target.value})} />
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm space-y-4 border border-gray-200">
                <h3 className="font-bold border-b pb-2 mb-4">Waktu & Lokasi</h3>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Tanggal Utama (Countdown)</label>
                  <input type="datetime-local" className="w-full mt-1 border p-2 rounded" value={formData.weddingDate.substring(0, 16)} onChange={e => setFormData({...formData, weddingDate: new Date(e.target.value).toISOString()})} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Nama Gedung/Lokasi</label>
                  <input type="text" className="w-full mt-1 border p-2 rounded" value={formData.locationName} onChange={e => setFormData({...formData, locationName: e.target.value})} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Alamat Lengkap</label>
                  <textarea className="w-full mt-1 border p-2 rounded h-20" value={formData.locationAddress} onChange={e => setFormData({...formData, locationAddress: e.target.value})} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Link Google Maps</label>
                  <input type="text" className="w-full mt-1 border p-2 rounded" value={formData.googleMapsUrl} onChange={e => setFormData({...formData, googleMapsUrl: e.target.value})} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-3xl font-title text-betawi-dark">Data Konfirmasi Kehadiran</h2>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-100 text-gray-600 text-sm uppercase">
                  <tr>
                    <th className="px-6 py-4">Nama</th>
                    <th className="px-6 py-4">Tamu</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Ucapan</th>
                    <th className="px-6 py-4">Tanggal</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {rsvps.map(rsvp => (
                    <tr key={rsvp.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-bold">{rsvp.name}</td>
                      <td className="px-6 py-4">{rsvp.guests}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${rsvp.status === 'hadir' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {rsvp.status === 'hadir' ? 'Hadir' : 'Absen'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">{rsvp.wish}</td>
                      <td className="px-6 py-4 text-xs text-gray-400">
                        {new Date(rsvp.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  {rsvps.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-10 text-center text-gray-400">Belum ada data masuk.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminView;
