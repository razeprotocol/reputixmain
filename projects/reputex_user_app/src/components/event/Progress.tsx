import React from "react";
import { LuPlane, LuQrCode } from "react-icons/lu";

export const Progress = () => {
  return (
    <div className="space-y-6">
      {/* Starts in info */}
      <div className="text-xs text-gray-400 px-1">Starts in 4 days, 10 hrs</div>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-[5px] top-2 bottom-2 w-px bg-gray-300" />

        {/* Departure */}
        <div className="flex items-start gap-4 mb-10">
          <div className="relative z-10 w-3 h-3 rounded-full border-2 border-black bg-white mt-1" />
          <div>
            <div className="text-gray-500 text-sm">Application Approved</div>
            <div className="text-xl font-semibold">
              6:10 <span className="text-xs text-gray-400">AM</span>
            </div>
          </div>
        </div>

        {/* Arrival */}
        <div className="flex items-start gap-4">
          <div className="relative z-10 w-3 h-3 rounded-full bg-black mt-1" />
          <div>
            <div className="text-gray-500 text-sm">Venue Registration</div>
            <div className="text-xl font-semibold">
              9:25 <span className="text-xs text-gray-400">AM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom price summary */}
      <div className="bg-black text-white rounded-2xl p-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-gray-400">Sylhet</div>
          <div className="text-lg font-semibold">6:10 AM</div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400"></div>
          <LuQrCode size={32} />
        </div>

        <div className="text-right">
          <div className="text-xs text-gray-400">New York</div>
          <div className="text-lg font-semibold">9:25 AM</div>
        </div>
      </div>
    </div>
  );
};

export default Progress;
