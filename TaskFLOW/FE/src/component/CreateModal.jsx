import { X } from 'lucide-react';
import { useState } from 'react';
import noteApi from '../api/noteApi';

export default function CreateModal({ status, setStatus }) {
  if (status === "none") {
    return null;
  }

  const [note,setNote] = useState({
    title: '',
    content: '',
  });

  const handleChange = (e) => {
    const {name, value} = e.target;
    setNote({
      ...note,
      [name]: value
    })
  }

  const handleSave = async(e) => {
    e.preventDefault();
    try {
      const res = await noteApi.cretaeTask(note);
      if (res.status === 200 || res.status === 201) {
        alert("thêm thành công");
        window.location.href = "/databoard";
      }
    } catch (error) {
      console.error("Lỗi:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Có lỗi");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-xs bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-gray-50">
          <h3 className="font-bold text-gray-700 capitalize">Create Task</h3>
          <button onClick={() => setStatus("none")} className="text-gray-400 hover:text-gray-600">
            <X size={16} />
          </button>
        </div>
        
        <form onSubmit={handleSave} className="p-4 flex flex-col gap-4">
          <div>
            <label className="text-xs text-gray-800 font-medium mb-1 block">Title</label>
            <input
              type="text"
              name='title'
              value={note.title}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm text-gray-700 focus:outline-none focus:border-[#549c9c]"
            />
          </div>
          <div>
            <label className="text-xs text-gray-800 font-medium mb-1 block">Details</label>
            <textarea
              rows={4}
              name='content'
              value={note.content}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm text-gray-700 focus:outline-none focus:border-[#549c9c] resize-none"
            ></textarea>
          </div>
          <button 
            type='submit'
            className="w-full bg-[#3d7e7e] text-white py-2 rounded-md font-medium text-sm mt-2 hover:bg-[#326969] transition"
          >
            ADD
          </button>
        </form>
      </div>
    </div>
  );
}