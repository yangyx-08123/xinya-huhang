import { useState } from 'react';
import { X, BookOpen } from 'lucide-react';
import { trainingCourses } from '../../data/university';
import type { TrainingCourseItem } from '../../data/university';

interface Props {
  showSuccess: (msg: string) => void;
}

export default function UniversityTraining({ showSuccess }: Props) {
  const [selectedCourse, setSelectedCourse] = useState<TrainingCourseItem | null>(null);
  const [showCourseModal, setShowCourseModal] = useState(false);

  const categoryColors: Record<string, string> = {
    '伦理与边界': 'bg-blue-100 text-blue-800',
    '沟通技能': 'bg-green-100 text-green-800',
    '危机识别': 'bg-red-100 text-red-800',
    '活动带领': 'bg-purple-100 text-purple-800',
    '心理科普': 'bg-indigo-100 text-indigo-800',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">培训与准入考核</h1>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trainingCourses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-lg shadow-card p-4 hover:shadow-card-hover transition-shadow cursor-pointer"
            onClick={() => {
              setSelectedCourse(course);
              setShowCourseModal(true);
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-medium text-gray-800 text-sm">{course.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className={`text-xs px-2 py-1 rounded-full ${categoryColors[course.category] || 'bg-gray-100 text-gray-800'}`}>
                {course.category}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ${course.status === '必修' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-600'}`}>
                {course.status}
              </span>
            </div>
            <div className="text-xs text-gray-500 mb-2">时长：{course.duration}</div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">
                完成：{course.completedCount}/{course.totalCount}
              </span>
              <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${(course.completedCount / course.totalCount) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Course Detail Modal */}
      {showCourseModal && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">{selectedCourse.title}</h3>
              <button
                onClick={() => { setShowCourseModal(false); setSelectedCourse(null); }}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="flex gap-2 mb-4">
                <span className={`text-xs px-2 py-1 rounded-full ${categoryColors[selectedCourse.category] || 'bg-gray-100 text-gray-800'}`}>
                  {selectedCourse.category}
                </span>
                <span className={`text-xs px-2 py-1 rounded-full ${selectedCourse.status === '必修' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-600'}`}>
                  {selectedCourse.status}
                </span>
                <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">{selectedCourse.duration}</span>
              </div>
              <div className="text-sm text-gray-600 mb-4">
                完成人数：{selectedCourse.completedCount} / {selectedCourse.totalCount}
              </div>
              <h4 className="font-medium text-gray-800 mb-3">课程章节</h4>
              <div className="space-y-3">
                {selectedCourse.chapters.map((chapter, idx) => (
                  <div key={chapter.id} className="p-3 rounded-lg border border-gray-200">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-medium">
                        {idx + 1}
                      </span>
                      <span className="font-medium text-sm text-gray-800">{chapter.title}</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-2 ml-8">{chapter.content}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-4 border-t border-gray-200 flex space-x-3">
              <button
                className="flex-1 bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 text-sm"
                onClick={() => { setShowCourseModal(false); showSuccess(`开始学习：${selectedCourse.title}`); }}
              >
                <BookOpen size={14} className="inline mr-1" />
                开始学习
              </button>
              <button
                className="flex-1 bg-secondary text-white px-4 py-2 rounded-md hover:bg-secondary/90 text-sm"
                onClick={() => { setShowCourseModal(false); showSuccess(`参加考核：${selectedCourse.title}`); }}
              >
                参加考核
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
