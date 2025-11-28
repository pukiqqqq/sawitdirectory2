import { useState, useEffect } from 'react';
import { Mill } from '../lib/firebase';

interface MillFormProps {
  mill?: Mill | null;
  onSubmit: (data: Omit<Mill, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>) => void;
  onCancel: () => void;
  loading?: boolean;
}

export function MillForm({ mill, onSubmit, onCancel, loading }: MillFormProps) {
  const [formData, setFormData] = useState({
    nama_perusahaan: '',
    provinsi: '',
    kabupaten_kota: '',
    alamat: '',
    kontak: '',
    kantor_pusat: '',
    kontak_kantor_pusat: '',
  });

  useEffect(() => {
    if (mill) {
      setFormData({
        nama_perusahaan: mill.nama_perusahaan,
        provinsi: mill.provinsi,
        kabupaten_kota: mill.kabupaten_kota,
        alamat: mill.alamat,
        kontak: mill.kontak,
        kantor_pusat: mill.kantor_pusat,
        kontak_kantor_pusat: mill.kontak_kantor_pusat,
      });
    }
  }, [mill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nama Perusahaan *
          </label>
          <input
            type="text"
            value={formData.nama_perusahaan}
            onChange={(e) => setFormData({ ...formData, nama_perusahaan: e.target.value })}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Provinsi *
          </label>
          <input
            type="text"
            value={formData.provinsi}
            onChange={(e) => setFormData({ ...formData, provinsi: e.target.value })}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kabupaten/Kota *
          </label>
          <input
            type="text"
            value={formData.kabupaten_kota}
            onChange={(e) => setFormData({ ...formData, kabupaten_kota: e.target.value })}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Alamat *
          </label>
          <textarea
            value={formData.alamat}
            onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
            required
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kontak *
          </label>
          <input
            type="text"
            value={formData.kontak}
            onChange={(e) => setFormData({ ...formData, kontak: e.target.value })}
            required
            placeholder="Nomor telepon, email, dll"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kantor Pusat *
          </label>
          <input
            type="text"
            value={formData.kantor_pusat}
            onChange={(e) => setFormData({ ...formData, kantor_pusat: e.target.value })}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kontak Kantor Pusat *
          </label>
          <input
            type="text"
            value={formData.kontak_kantor_pusat}
            onChange={(e) => setFormData({ ...formData, kontak_kantor_pusat: e.target.value })}
            required
            placeholder="Nomor telepon, email, dll"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
          />
        </div>
      </div>

      <div className="flex gap-4 justify-end pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? 'Menyimpan...' : mill ? 'Update' : 'Tambah Perusahaan'}
        </button>
      </div>
    </form>
  );
}
