"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  Plus,
  X,
  Edit2,
  Trash2,
  ChevronDown,
  LogOut,
} from "lucide-react";
import EditModal from "../component/EditModal";
import ViewModal from "../component/ViewModal";
import noteApi from "../api/noteApi";
import authApi from "../api/authApi";
import CreateModal from "../component/CreateModal";

export default function Databoard() {
  const [activeTab, setActiveTab] = useState("inProgress");
  const [showProfile, setShowProfile] = useState(false);
  const [modalState, setModalState] = useState("none");
  const [user, setUser] = useState({
    id: '',
    name: '',
    email: '',
  })
  const [tasks, setTasks] = useState([]);
  const [selectTask, setSelectTask] = useState(null);

  const handleTick = async(task) => {
    try {
      const updateTask = {...task, completed: !task.completed}
      const res = await noteApi.updateTask(updateTask, task.id);
      if (res.status === 200 || res.status === 201) {
          setTasks((pretask) =>
             pretask.map((item) => item.id === task.id ? updateTask : item)
          )
      }
    } catch (error) {
      console.error("Lỗi:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Có lỗi");
    }
  }

  useEffect(() => {
    const fecthData = async() => {
      try {
          const res = await noteApi.dataBoard();
          const data = res.data;
          setUser({
            id: data.id,
            name: data.name,
            email: data.email,
          })
          setTasks(data.notes)
      } catch (error) {
          console.error("Lỗi khi lấy data:", error);
      }
    }
    fecthData();
  },[])

  useEffect(() => {
    console.log(selectTask);
    console.log(modalState);
    
  }, [selectTask])

  return (
    <div className="min-h-screen bg-[#f7f7f5] font-sans text-gray-800 relative">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 bg-white shadow-sm relative z-10">
        <div className="flex items-center gap-2 text-blue-600 font-bold text-lg">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">
            TF
          </div>
          <span className="text-gray-800">TaskFlow</span>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 hover:bg-gray-100 p-1 rounded-md transition"
          >
            <img
              src="https://i.pravatar.cc/150?img=11"
              alt="Alex R."
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-sm font-medium">{user.name}</span>
            <ChevronDown size={16} className="text-gray-500" />
          </button>

          {showProfile && (
            <div className="absolute top-12 right-0 w-56 bg-white rounded-xl shadow-lg border border-gray-100 p-6 flex flex-col items-center z-50">
              <div className="absolute -top-2 right-6 w-4 h-4 bg-white transform rotate-45 border-t border-l border-gray-100"></div>
              <img
                src="https://i.pravatar.cc/150?img=11"
                className="w-16 h-16 rounded-full object-cover mb-3"
              />
              <h3 className="font-semibold text-gray-800">{user.name}</h3>
              <p className="text-xs text-gray-500">{user.email}</p>
              <button
                onClick={() => authApi.logout()}
                className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-md transition-colors"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto pt-8 px-4 pb-24">
        {/* Task List */}
        <div className="flex flex-col gap-3 items-center">
          {tasks.map((task, _) => (
            <div
              key={task.id}
              className="w-full max-w-sm bg-white rounded-lg p-4 shadow-sm flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className={`w-5 h-5 border-2 rounded flex items-center justify-center transition-colors ${task.completed ? "bg-[#549c9c] border-[#549c9c]" : "border-gray-300"}`
              } onClick={() => {handleTick(task)}}>
              </div>
              <span 
              className="text-gray-700 font-medium"
              onClick={() => {
                  setModalState("view");
                  setSelectTask(task);
              }}
              >{task.title}</span>
            </div>
          ))}
        </div>
      </main>

      {/* Floating Action Button */}
      <button 
        onClick={() => setModalState("add")}
        className="fixed bottom-8 right-8 w-14 h-14 bg-[#549c9c] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#438080] transition-colors z-20"
      >
        <Plus size={32} />
      </button>

      {/* MODALS */}
      {modalState === "edit" &&
        (<div className="fixed inset-0 z-40 flex items-center justify-center bg-white/20 backdrop-blur-[1px]">
          <EditModal
                status={modalState}
                setStatus={setModalState}
                task={selectTask}
            />
        </div>)}

      {modalState === "view" &&
        (<div className="fixed inset-0 z-40 flex items-center justify-center bg-white/20 backdrop-blur-[1px]">
          <ViewModal
                status={modalState}
                setStatus={setModalState}
                task={selectTask}
            />
        </div>)}

        {modalState === "add" &&
        (<div className="fixed inset-0 z-40 flex items-center justify-center bg-white/20 backdrop-blur-[1px]">
          <CreateModal
                status={modalState}
                setStatus={setModalState}
            />
        </div>)}
    </div>
  );
}