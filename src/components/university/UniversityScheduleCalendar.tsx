import { weeklySchedule } from '../../data/university_extras';
import type { ScheduleDay } from '../../data/university_extras';

interface Props {
  showSuccess: (msg: string) => void;
}

function getStatusDot(status: string) {
  if (status === '可派单') return 'bg-green-500';
  if (status === '已排满') return 'bg-orange-500';
  return 'bg-gray-400';
}

function getStatusBg(status: string) {
  if (status === '可派单') return 'bg-green-50 border-green-200';
  if (status === '已排满') return 'bg-orange-50 border-orange-200';
  return 'bg-gray-50 border-gray-200';
}

function getStatusTextColor(status: string) {
  if (status === '可派单') return 'text-green-700';
  if (status === '已排满') return 'text-orange-700';
  return 'text-gray-500';
}

export default function UniversityScheduleCalendar({ showSuccess }: Props) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">志愿服务排班日历</h1>
        <p className="text-sm text-gray-500 mt-1">本周（5/12-5/16）志愿者排班情况</p>
      </div>

      {/* Day Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {weeklySchedule.map((day: ScheduleDay) => (
          <div
            key={day.date}
            className="bg-white rounded-lg shadow-card overflow-hidden"
          >
            {/* Day header */}
            <div className="bg-primary text-white px-4 py-3">
              <div className="text-lg font-semibold">{day.dayOfWeek}</div>
              <div className="text-sm opacity-80">{day.date}</div>
            </div>

            {/* Volunteers list */}
            <div className="p-3 space-y-2">
              {day.volunteers.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-4">当日无排班</p>
              ) : (
                day.volunteers.map((vol) => (
                  <div
                    key={vol.id}
                    className={`border rounded-md px-3 py-2 flex items-center justify-between ${getStatusBg(vol.status)} ${vol.status === '可派单' ? 'cursor-pointer hover:shadow-sm transition-shadow' : ''}`}
                    onClick={() => {
                      if (vol.status === '可派单') {
                        showSuccess(`已查看 ${vol.name} 排班详情`);
                      }
                    }}
                  >
                    <div className="flex items-center space-x-2">
                      <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${getStatusDot(vol.status)}`}></span>
                      <div>
                        <span className="text-sm font-medium text-gray-800">{vol.name}</span>
                        <span className={`text-xs ml-2 ${getStatusTextColor(vol.status)}`}>
                          {vol.status === '已排满' && vol.taskName
                            ? `已排满: ${vol.taskName}`
                            : vol.status}
                        </span>
                      </div>
                    </div>
                    {vol.timeSlot && (
                      <span className="text-xs text-gray-400 flex-shrink-0">{vol.timeSlot}</span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
