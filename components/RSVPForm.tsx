
import React, { useState } from 'react';
import { RSVP } from '../types';

interface RSVPFormProps {
  onAddRSVP: (rsvp: RSVP) => void;
}

const RSVPForm: React.FC<RSVPFormProps> = ({ onAddRSVP }) => {
  const [formData, setFormData] = useState({
    name: '',
    guests: 1,
    status: 'hadir' as 'hadir' | 'tidak_hadir',
    wish: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRSVP: RSVP = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      createdAt: new Date().toISOString()
    };
    onAddRSVP(newRSVP);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white/90 p-8 rounded-xl text-center border-2 border-betawi-gold shadow-xl">
        <h3 className="font-title text-2xl text-betawi-dark mb-2">Terima Kasih!</h3>
        <p className="text-gray-600">Konfirmasi Anda telah kami terima.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-4 text-betawi-gold underline text-sm"
        >
          Kirim konfirmasi lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/90 p-6 md:p-10 rounded-xl border-2 border-betawi-gold shadow-2xl space-y-4">
      <div>
        <label className="block text-betawi-dark font-semibold mb-1">Nama Lengkap</label>
        <input 
          required
          type="text" 
          value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-betawi-gold outline-none"
          placeholder="Nama Anda"
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-betawi-dark font-semibold mb-1">Jumlah Tamu</label>
          <select 
            value={formData.guests}
            onChange={e => setFormData({...formData, guests: parseInt(e.target.value)})}
            className="w-full px-4 py-2 border rounded-lg outline-none"
          >
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Orang</option>)}
          </select>
        </div>
        <div>
          <label className="block text-betawi-dark font-semibold mb-1">Kehadiran</label>
          <select 
            value={formData.status}
            onChange={e => setFormData({...formData, status: e.target.value as any})}
            className="w-full px-4 py-2 border rounded-lg outline-none"
          >
            <option value="hadir">Hadir</option>
            <option value="tidak_hadir">Berhalangan</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-betawi-dark font-semibold mb-1">Ucapan & Doa</label>
        <textarea 
          required
          value={formData.wish}
          onChange={e => setFormData({...formData, wish: e.target.value})}
          className="w-full px-4 py-2 border rounded-lg h-24 outline-none"
          placeholder="Tuliskan ucapan selamat..."
        />
      </div>

      <button 
        type="submit"
        className="w-full bg-betawi-dark text-betawi-gold py-3 rounded-lg font-bold hover:bg-betawi-accent transition-colors shadow-lg"
      >
        Kirim Konfirmasi
      </button>
    </form>
  );
};

export default RSVPForm;
