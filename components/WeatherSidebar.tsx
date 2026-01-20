
import React from 'react';
import { Sun, Moon, CloudSun, CloudRain } from 'lucide-react';

const WeatherSidebar: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Current Conditions */}
      <div className="bg-[#1c2128] p-6 rounded-2xl border border-gray-800">
        <h3 className="text-gray-400 text-sm font-semibold mb-4">Current Conditions</h3>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Sun className="w-12 h-12 text-yellow-400" />
            <span className="text-5xl font-bold">39°</span>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">28°C</p>
            <p className="text-xs text-gray-500">Predominant</p>
          </div>
        </div>
        
        <div className="flex justify-between border-t border-gray-800 pt-4 mb-4">
          <div className="flex items-center space-x-2">
            <Sun className="w-4 h-4 text-yellow-500" />
            <div>
              <p className="text-[10px] text-gray-500 uppercase">Sunrise</p>
              <p className="text-xs font-semibold">12:00 AM</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Moon className="w-4 h-4 text-blue-400" />
            <div>
              <p className="text-[10px] text-gray-500 uppercase">Sunset</p>
              <p className="text-xs font-semibold">2:20 AM</p>
            </div>
          </div>
        </div>

        <h4 className="text-gray-400 text-xs font-semibold mb-3">3-Day Forecast</h4>
        <div className="grid grid-cols-3 gap-2">
          {['Mon', 'Sat', 'Sun'].map((day, i) => (
            <div key={day} className="text-center p-2 rounded-lg bg-[#0d1117] border border-gray-800">
              <p className="text-[10px] text-gray-400 mb-1">{day}</p>
              {i === 0 ? <CloudSun className="w-6 h-6 mx-auto text-yellow-500 mb-1" /> : <CloudRain className="w-6 h-6 mx-auto text-blue-400 mb-1" />}
              <p className="text-xs font-bold">{39 - i * 3}°C</p>
              <p className="text-[8px] text-gray-600">May 17</p>
            </div>
          ))}
        </div>
      </div>

      {/* Live Updates */}
      <div className="bg-[#1c2128] p-6 rounded-2xl border border-gray-800">
        <h3 className="text-gray-400 text-sm font-semibold mb-4">Live Updates</h3>
        <div className="space-y-3">
          <div className="p-3 bg-[#0d1117] rounded-lg border-l-2 border-yellow-400">
            <p className="text-xs font-semibold mb-1">Live Updates</p>
            <p className="text-[10px] text-gray-500">The updates are now from the tricianion...</p>
          </div>
          <div className="p-3 bg-[#0d1117] rounded-lg border-l-2 border-gray-600">
            <p className="text-xs font-semibold mb-1">Live Updates</p>
            <p className="text-[10px] text-gray-500">The update is over time from the bottom...</p>
          </div>
        </div>
      </div>

      {/* Practical Info */}
      <div className="bg-[#1c2128] p-6 rounded-2xl border border-gray-800">
        <h3 className="text-gray-400 text-sm font-semibold mb-4">Practical Information</h3>
        <ul className="space-y-2 text-xs text-gray-300">
          <li>• FAQs</li>
          <li>• Enter smart areas</li>
          <li>• Practical information Culebra, PR</li>
          <li>• Contact information</li>
        </ul>
      </div>

      {/* Map */}
      <div className="bg-[#1c2128] p-4 rounded-2xl border border-gray-800 overflow-hidden">
        <h3 className="text-gray-400 text-sm font-semibold mb-4">Map</h3>
        <div className="h-40 bg-[#0d1117] rounded-xl mb-4 relative overflow-hidden flex items-center justify-center">
            {/* Mock map graphic */}
            <svg viewBox="0 0 200 100" className="w-full h-full opacity-30">
                <path d="M20,50 Q40,20 60,50 T100,50 T140,50 T180,50" stroke="white" fill="none" />
                <circle cx="100" cy="50" r="4" fill="#fde047" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                 <div className="bg-[#fde047] p-1 rounded-full text-black">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/></svg>
                 </div>
            </div>
        </div>
        <button className="w-full bg-[#fde047] text-black py-2.5 rounded-xl text-sm font-bold hover:bg-yellow-400 transition-colors">
          Get Directions
        </button>
      </div>
    </div>
  );
};

export default WeatherSidebar;
