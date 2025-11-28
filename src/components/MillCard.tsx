import { Factory, Phone, MapPin } from 'lucide-react';
import { Mill } from '../lib/firebase';

interface MillCardProps {
  mill: Mill;
  onClick: () => void;
}

export function MillCard({ mill, onClick }: MillCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer p-6 border border-gray-100 hover:border-green-400"
    >
      <div className="flex items-start gap-4">
        <div className="bg-green-100 p-3 rounded-lg">
          <Factory className="w-6 h-6 text-green-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">
            {mill.nama_perusahaan}
          </h3>

          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2 text-gray-600">
              <MapPin className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span>{mill.kabupaten_kota}, {mill.provinsi}</span>
            </div>
            <div className="flex items-start gap-2 text-gray-600">
              <MapPin className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="line-clamp-2">{mill.alamat}</span>
            </div>
            <div className="flex items-start gap-2 text-gray-600">
              <Phone className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="line-clamp-1">{mill.kontak}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
