import { ArrowLeft, Factory, MapPin, Phone, Building } from 'lucide-react';
import { Mill } from '../lib/firebase';

interface MillDetailProps {
  mill: Mill;
  onBack: () => void;
}

export function MillDetail({ mill, onBack }: MillDetailProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      <header className="bg-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-green-600 hover:text-green-700 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Kembali ke Daftar</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="bg-green-600 p-4 rounded-lg">
              <Factory className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{mill.nama_perusahaan}</h1>
              <p className="text-lg text-gray-600 mt-1">{mill.kabupaten_kota}, {mill.provinsi}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Informasi Detail</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Lokasi Kantor</h3>
                  <p className="text-gray-600">{mill.alamat}</p>
                  <p className="text-gray-600 text-sm mt-1">{mill.kabupaten_kota}, {mill.provinsi}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Kontak Utama</h3>
                  <p className="text-gray-600 break-words">{mill.kontak}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Building className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Kantor Pusat</h3>
                  <p className="text-gray-600">{mill.kantor_pusat}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-4">Kontak Kantor Pusat</h3>
                <p className="text-gray-600 break-words">{mill.kontak_kantor_pusat}</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-4">ID Perusahaan</h3>
                <p className="font-mono text-gray-900 text-sm break-all">{mill.id}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
