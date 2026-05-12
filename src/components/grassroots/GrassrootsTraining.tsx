import { BookOpen, FileText, ChevronRight } from 'lucide-react';
import type { ManualItem } from '../../data/grassroots';

interface TrainingCourse {
  id: number;
  name: string;
  progress: number;
  status: string;
  duration: string;
}

interface GrassrootsTrainingProps {
  trainingCourses: TrainingCourse[];
  manualItems: ManualItem[];
  setSelectedCourse: (course: TrainingCourse) => void;
  setCurrentChapter: (chapter: number) => void;
  setShowCourseLearningModal: (show: boolean) => void;
  setSelectedManual: (manual: ManualItem) => void;
  setShowManualDetailModal: (show: boolean) => void;
  showSuccess: (message: string) => void;
}

const GrassrootsTraining: React.FC<GrassrootsTrainingProps> = ({
  trainingCourses,
  manualItems,
  setSelectedCourse,
  setCurrentChapter,
  setShowCourseLearningModal,
  setSelectedManual,
  setShowManualDetailModal,
  showSuccess
}) => {
  return (
    <div className="space-y-6">
      {/* 培训统计 */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('全部课程详情已加载')}>
          <div className="text-gray-500 text-sm">全部课程</div>
          <div className="text-2xl font-semibold text-gray-800 mt-1">{trainingCourses.length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('已完成课程详情已加载')}>
          <div className="text-gray-500 text-sm">已完成</div>
          <div className="text-2xl font-semibold text-green-600 mt-1">{trainingCourses.filter(c => c.status === '已完成').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('学习中课程详情已加载')}>
          <div className="text-gray-500 text-sm">学习中</div>
          <div className="text-2xl font-semibold text-blue-600 mt-1">{trainingCourses.filter(c => c.status === '学习中').length}</div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => showSuccess('未开始课程详情已加载')}>
          <div className="text-gray-500 text-sm">未开始</div>
          <div className="text-2xl font-semibold text-gray-400 mt-1">{trainingCourses.filter(c => c.status === '未开始').length}</div>
        </div>
      </div>

      {/* 培训课程列表 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-medium text-gray-800">培训课程</h4>
        </div>
        <div className="space-y-4">
          {trainingCourses.map(course => (
            <div key={course.id} className="p-4 border border-gray-200 rounded-lg hover:border-secondary transition-colors cursor-pointer" onClick={() => {
              setSelectedCourse(course);
              setCurrentChapter(0);
              setShowCourseLearningModal(true);
              showSuccess('课程详情已打开');
            }}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <BookOpen size={20} className="text-secondary" />
                    <h5 className="font-medium text-gray-800">{course.name}</h5>
                    <span className={`px-2 py-0.5 rounded text-xs ${course.status === '已完成' ? 'bg-green-100 text-green-800' : course.status === '学习中' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                      {course.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>课时: {course.duration}</span>
                  </div>
                  {course.progress > 0 && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">学习进度</span>
                        <span className="text-gray-800 font-medium">{course.progress}%</span>
                      </div>
                      <div className="bg-gray-200 rounded-full h-2">
                        <div
                          className={`rounded-full h-2 ${course.status === '已完成' ? 'bg-green-500' : 'bg-secondary'}`}
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className={`px-4 py-2 rounded text-sm ${course.status === '未开始' ? 'bg-secondary text-white hover:bg-secondary/90' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCourse(course);
                      setCurrentChapter(0);
                      setShowCourseLearningModal(true);
                      showSuccess(course.status === '未开始' ? '开始学习' : course.status === '学习中' ? '继续学习' : '查看课程');
                    }}
                  >
                    {course.status === '未开始' ? '开始学习' : course.status === '学习中' ? '继续学习' : '查看'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 操作手册 */}
      <div className="bg-white rounded-lg shadow-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-medium text-gray-800">常用操作手册</h4>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {manualItems.map((manual) => (
            <div
              key={manual.id}
              className="p-4 border border-gray-200 rounded-lg hover:border-secondary transition-colors cursor-pointer"
              onClick={() => {
                setSelectedManual(manual);
                setShowManualDetailModal(true);
                showSuccess('操作手册详情已打开');
              }}
            >
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-secondary" />
                <div>
                  <h5 className="font-medium text-gray-800">{manual.title}</h5>
                  <p className="text-sm text-gray-500">{manual.desc}</p>
                </div>
                <ChevronRight size={18} className="ml-auto text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GrassrootsTraining;
