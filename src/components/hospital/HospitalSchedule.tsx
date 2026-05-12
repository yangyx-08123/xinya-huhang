import { doctorSchedules } from '../../data/hospital_extras';
import type { DoctorSchedule } from '../../data/hospital_extras';

interface Props {
  showSuccess: (msg: string) => void;
}

const HospitalSchedule = ({ showSuccess }: Props) => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-800">专家排班表</h3>

      {doctorSchedules.map((doctor: DoctorSchedule) => (
        <div key={doctor.id} className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-primary font-semibold text-sm">
                {doctor.doctorName.charAt(0)}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-gray-800">{doctor.doctorName}</span>
                <span className="text-sm text-gray-500">{doctor.title}</span>
              </div>
            </div>
            <span className="ml-auto px-3 py-1 text-xs rounded-full bg-primary/10 text-primary">
              {doctor.specialty}
            </span>
          </div>

          {/* Horizontal date-based schedule grid */}
          <div className="flex gap-4 overflow-x-auto pb-2">
            {doctor.availableSlots.map((day) => (
              <div key={day.date} className="flex-shrink-0 min-w-[180px]">
                <div className="text-sm font-medium text-gray-600 mb-2 border-b pb-1">
                  {day.date}
                </div>
                <div className="space-y-2">
                  {day.timeSlots.map((slot) => {
                    const isAvailable = slot.available;
                    return (
                      <button
                        key={slot.time}
                        disabled={!isAvailable}
                        onClick={() => {
                          if (isAvailable) {
                            showSuccess(
                              `已预约 ${doctor.doctorName} ${day.date} ${slot.time}`
                            );
                          }
                        }}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                          isAvailable
                            ? 'bg-green-100 text-green-800 hover:bg-green-200 cursor-pointer'
                            : 'bg-red-100 text-red-800 cursor-not-allowed'
                        }`}
                      >
                        <div>{slot.time}</div>
                        <div className="text-xs opacity-75 mt-0.5">
                          {slot.currentReferrals}/{slot.maxReferrals}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default HospitalSchedule;
