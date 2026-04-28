import React from 'react';
import { LayoutDashboard, Settings, Menu, Bell } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-[#0e1116] text-white">
      <aside className="w-64 bg-[#15181e] p-6 border-r border-gray-800 hidden lg:block h-full">
        <h1 className="text-xl font-bold mb-8">IoT Monitor</h1>

        <nav className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-blue-900/30 text-blue-400 rounded-lg cursor-pointer">
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </div>
        </nav>
      </aside>

      <main className="w-full flex flex-col h-full">
        <header className="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-[#0e1116]">
          <button className="lg:hidden text-gray-400">
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-6 ml-auto">
            <span className="text-sm text-emerald-400 bg-emerald-900/30 px-3 py-1 rounded-full">1 Online</span>
            <Bell className="w-5 h-5 text-gray-400" />
            <Settings className="w-5 h-5 text-gray-400" />
          </div>
        </header>

        <div className="p-6 grid grid-cols-1 gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="bg-[#171c25] border border-gray-800 p-6 rounded-xl min-h-50">
              <h3 className="text-lg font-bold text-gray-300 mb-6">DHT22</h3>
              <div className="text-center">
                <span className="text-6xl font-bold text-blue-100">26.4</span>
                <span className="text-2xl text-gray-500">°C</span>
                <p className="text-sm text-gray-400 mt-2">Temperature</p>
              </div>
            </div>

            <div className="bg-[#171c25] border border-gray-800 border-dashed p-6 rounded-xl flex items-center justify-center min-h-50">
              <span className="text-gray-500 font-bold">Desain Sendiri (ADXL345)</span>
            </div>

            <div className="bg-[#171c25] border border-gray-800 border-dashed p-6 rounded-xl flex items-center justify-center min-h-50">
              <span className="text-gray-500 font-bold">Desain Sendiri (Output Devices)</span>
            </div>

            <div className="bg-[#171c25] border border-gray-800 border-dashed p-6 rounded-xl flex items-center justify-center min-h-50">
              <span className="text-gray-500 font-bold">Desain Sendiri (MQ Series)</span>
            </div>

          </div>

           <div className="bg-[#171c25] border border-gray-800 border-dashed p-6 rounded-xl flex items-center justify-center min-h-100">
              <span className="text-gray-500 font-bold">Desain Sendiri Bebas mau di isi apa (optional)</span>
            </div>

        </div>
      </main>
    </div>
  );
}
