import { X } from 'lucide-react';

export default function EditModal({ status, setStatus }) {
  if (status === "none") {
    return null;
  }

  return (
    // THẺ BỌC NGOÀI CÙNG (Overlay)
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      
      {/* NỘI DUNG MODAL (Phải nằm TRONG thẻ overlay) */}
      <div className="w-full max-w-xs bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-gray-50">
          <h3 className="font-bold text-gray-700 capitalize">{status} Task</h3>
          <button onClick={() => setStatus("none")} className="text-gray-400 hover:text-gray-600">
            <X size={16} />
          </button>
        </div>
        
        <div className="p-4 flex flex-col gap-4">
          <div>
            <label className="text-xs text-gray-800 font-medium mb-1 block">Title</label>
            <input
              type="text"
              defaultValue="Grocery shopping"
              className="w-full border border-gray-300 rounded-md p-2 text-sm text-gray-700 focus:outline-none focus:border-[#549c9c]"
            />
          </div>
          <div>
            <label className="text-xs text-gray-800 font-medium mb-1 block">Details</label>
            <textarea
              rows={4}
              defaultValue="Milk, eggs, bread"
              className="w-full border border-gray-300 rounded-md p-2 text-sm text-gray-700 focus:outline-none focus:border-[#549c9c] resize-none"
            ></textarea>
          </div>
          <button 
            onClick={() => setStatus("none")}
            className="w-full bg-[#3d7e7e] text-white py-2 rounded-md font-medium text-sm mt-2 hover:bg-[#326969] transition"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}