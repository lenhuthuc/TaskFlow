import {
  Edit2,
  Trash2,
  X,
} from "lucide-react";
import noteApi from "../api/noteApi";

export default function ViewModal({ status, setStatus , task}) {
    console.log(status);
    
    const handleDelete = async() => {
      try {
        const res = await noteApi.deleteTask(task.id);
        if (res.status === 200 || res.status === 201) {
            alert("xóa thành công");
            window.location.href = "/databoard";
        }
      } catch (error) {
        console.error("Lỗi:", error.response?.data || error.message);
        alert(error.response?.data?.message || "Có lỗi xảy ra");
      }
    }
    if (status === "none") {
        return null;
    }
    return (
        <div className="w-full max-w-xs bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="flex justify-between items-center p-4">
                <h3 class="text-sm font-bold">Details</h3>
                <div className="flex items-center gap-3 text-[#549c9c]">
                  <button onClick={() => {
                    setStatus("edit")
                    console.log("edit");
                  }}><Edit2 size={14} /></button>
                  <button onClick={handleDelete} className="text-gray-500 hover:text-gray-700"><Trash2 size={14} /></button>
                  <button type="button" onClick={() => setStatus("none")} className="text-gray-400 hover:text-gray-600">
                      <X size={16} />
                  </button>
                </div>
              </div>
              <div className="p-4 pt-0 flex flex-col gap-4">
                <div>
                  <label className="text-xs text-gray-800 font-medium mb-1 block">Title</label>
                  <div className="w-full bg-[#f4f3ed] rounded-md p-2 text-sm text-gray-700">
                    {task.title}
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-800 font-medium mb-1 block">Details</label>
                  <div className="w-full bg-[#f4f3ed] rounded-md p-2 text-sm text-gray-700 min-h-[80px]">
                    {task.content}
                  </div>
                </div>
              </div>
            </div>
    );
}