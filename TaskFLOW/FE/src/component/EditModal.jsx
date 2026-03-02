import { X } from 'lucide-react';
import { useState } from 'react';
import noteApi from '../api/noteApi';

export default function EditModal({ status, setStatus , task }) {
  if (status === "none") {
    return null;
  }

  const [updateForm,setUpdateForm] = useState({
    title: task.title,
    content: task.content,
    completed: task.completed
  });
  
  const handleChange = (e) => {
    const {name, value} = e.target;
    setUpdateForm({
      ...updateForm,
      [name]: value
    })
  }
  const HandleUpdate = async(e) => {
    e.preventDefault();
    try {
      const res = await noteApi.updateTask(updateForm, task.id);
      if (res.status === 200 || res.status === 201) {
        alert("update thành công");
        window.location.href = "/databoard";
      }
    } catch (error) {
      console.error("Lỗi cập nhật:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Có lỗi xảy ra khi cập nhật");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <form onSubmit={HandleUpdate} className="w-full max-w-xs bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-gray-50">
          <h3 className="font-bold text-gray-700 capitalize">Edit task</h3>
          <button type="button" onClick={() => setStatus("none")} className="text-gray-400 hover:text-gray-600">
            <X size={16} />
          </button>
        </div>
        
        <div className="p-4 flex flex-col gap-4">
          <div>
            <label className="text-xs text-gray-800 font-medium mb-1 block">Title</label>
            <input
              type="text"
              name="title"
              value={updateForm.title}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm text-gray-700 focus:outline-none focus:border-[#549c9c]"
            />
          </div>
          <div>
            <label className="text-xs text-gray-800 font-medium mb-1 block">Details</label>
            <textarea
              rows={4}
              name='content'
              value={updateForm.content}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm text-gray-700 focus:outline-none focus:border-[#549c9c] resize-none"
            ></textarea>
          </div>
          <button 
            type="submit"
            className="w-full bg-[#3d7e7e] text-white py-2 rounded-md font-medium text-sm mt-2 hover:bg-[#326969] transition"
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
}