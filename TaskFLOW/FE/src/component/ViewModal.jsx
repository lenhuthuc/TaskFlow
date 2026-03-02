import {
  Edit2,
  Trash2,
} from "lucide-react";

export default function ViewModal({ status, setStatus }) {
    if (status === "none") {
        return null;
    }
    return (
        <div className="w-full max-w-xs bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="flex justify-between items-center p-4">
                <div className="flex items-center gap-3 text-[#549c9c]">
                  <button><Edit2 size={14} /></button>
                  <button onClick={() => setStatus("none")} className="text-gray-500 hover:text-gray-700"><Trash2 size={14} /></button>
                </div>
              </div>
              <div className="p-4 pt-0 flex flex-col gap-4">
                <div>
                  <label className="text-xs text-gray-800 font-medium mb-1 block">Title</label>
                  <div className="w-full bg-[#f4f3ed] rounded-md p-2 text-sm text-gray-700">
                    Grocery shopping
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-800 font-medium mb-1 block">Details</label>
                  <div className="w-full bg-[#f4f3ed] rounded-md p-2 text-sm text-gray-700 min-h-[80px]">
                    Milk, eggs, bread
                  </div>
                </div>
              </div>
            </div>
    );
}