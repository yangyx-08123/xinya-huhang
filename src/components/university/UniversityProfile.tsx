import React, { useState } from 'react';
import { MapPin, UsersRound, CheckCircle, FileCheck, Gift, X } from 'lucide-react';
import type { UniversityUserProfile, UniversityTask } from '../../types';

export type ProfileTabType = 'dashboard' | 'recruit' | 'publicity' | 'activity' | 'review' | 'survey' | 'record' | 'profile';

interface UniversityProfileProps {
  userProfile: UniversityUserProfile;
  tasks: UniversityTask[];
  onTabChange: (tab: ProfileTabType) => void;
  showSuccess: (message: string) => void;
}

const UniversityProfile: React.FC<UniversityProfileProps> = ({ userProfile, tasks, onTabChange, showSuccess }) => {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<string>('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const renderModal = () => {
    if (!showModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">
              {modalType === 'profileDetail' && '个人信息详情'}
              {modalType === 'statsDetail' && '统计详情'}
              {modalType === 'volunteerDirectionDetail' && '志愿方向详情'}
            </h3>
            <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {modalType === 'profileDetail' && selectedItem && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">个人信息详情</h2>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
                      <span className="text-teal-600 text-xl font-bold">{selectedItem.name[0]}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{selectedItem.name}</h3>
                      <p className="text-gray-600 text-sm">{selectedItem.college} · {selectedItem.grade}</p>
                    </div>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">所属学校</span>
                      <span className="text-gray-800">首都师范大学</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">角色</span>
                      <span className="text-gray-800">{selectedItem.role}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">专业</span>
                      <span className="text-gray-800">心理学</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">联系方式</span>
                      <span className="text-gray-800">{selectedItem.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">邮箱</span>
                      <span className="text-gray-800">{selectedItem.email}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      setShowModal(false);
                      showSuccess('个人信息编辑功能开发中');
                    }}
                    className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
                  >
                    编辑信息
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                  >
                    关闭
                  </button>
                </div>
              </div>
            )}

            {modalType === 'statsDetail' && selectedItem && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">{selectedItem.title}详情</h2>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="text-center mb-4">
                    <p className="text-3xl font-bold text-teal-600">{selectedItem.value}</p>
                    <p className="text-gray-500 mt-1">{selectedItem.type === 'courses' ? '门课程' : selectedItem.type === 'hours' ? '小时' : '个任务'}</p>
                  </div>
                  {selectedItem.type === 'courses' && (
                    <div className="space-y-3">
                      <h4 className="font-medium text-gray-700">已完成课程</h4>
                      <ul className="space-y-2">
                        {['基础心理健康知识', '沟通规范', '伦理与保密要求', '活动协助流程', '平台使用规则'].map((course, idx) => (
                          <li key={idx} className="flex items-center justify-between p-2 rounded bg-white border border-gray-100">
                            <span className="text-gray-800">{course}</span>
                            <CheckCircle size={16} className="text-green-600" />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {selectedItem.type === 'hours' && (
                    <div className="space-y-3">
                      <h4 className="font-medium text-gray-700">服务时长分布</h4>
                      <div className="space-y-2">
                        {[
                          { activity: '心理讲座协助', hours: 12 },
                          { activity: '社区心理宣传', hours: 8 },
                          { activity: '调研支持', hours: 6 },
                          { activity: '团辅活动', hours: 4 }
                        ].map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between">
                            <span className="text-gray-800 text-sm">{item.activity}</span>
                            <span className="text-gray-600 text-sm">{item.hours}小时</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {selectedItem.type === 'tasks' && (
                    <div className="space-y-3">
                      <h4 className="font-medium text-gray-700">可参与任务</h4>
                      <ul className="space-y-2">
                        {tasks.slice(0, 3).map(task => (
                          <li key={task.id} className="p-2 rounded bg-white border border-gray-100">
                            <p className="text-gray-800 text-sm font-medium">{task.title}</p>
                            <p className="text-gray-500 text-xs">{task.type} · {task.deadline}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <div className="space-y-3">
                  <button
                    onClick={() => setShowModal(false)}
                    className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
                  >
                    关闭
                  </button>
                </div>
              </div>
            )}

            {modalType === 'volunteerDirectionDetail' && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">志愿方向详情</h2>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 border border-gray-100">
                    <h3 className="font-medium text-gray-800 mb-3">已选择方向</h3>
                    <ul className="space-y-3">
                      {[
                        { name: '心理健康科普宣传', description: '参与心理健康知识的科普宣传活动，包括推文制作、海报设计等' },
                        { name: '社区心理讲座协助', description: '协助心理教师开展社区心理讲座，包括场地布置、签到引导等' },
                        { name: '心理健康调研支持', description: '参与心理健康相关调研，包括问卷发放、数据整理等' }
                      ].map((direction, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <CheckCircle size={18} className="text-green-600 mt-0.5" />
                          <div>
                            <p className="font-medium text-gray-800">{direction.name}</p>
                            <p className="text-gray-600 text-sm mt-1">{direction.description}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-gray-100">
                    <h3 className="font-medium text-gray-800 mb-3">感兴趣方向</h3>
                    <ul className="space-y-3">
                      {[
                        { name: '青少年心理健康辅导', description: '参与青少年心理健康辅导活动，提供支持性服务' },
                        { name: '老年心理关怀服务', description: '为老年人提供心理关怀服务，开展相关活动' },
                        { name: '心理危机干预支持', description: '参与心理危机干预的支持性工作，协助专业人员' }
                      ].map((direction, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <CheckCircle size={18} className="text-gray-400 mt-0.5" />
                          <div>
                            <p className="font-medium text-gray-800">{direction.name}</p>
                            <p className="text-gray-600 text-sm mt-1">{direction.description}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-4 space-y-3">
                  <button
                    onClick={() => {
                      setShowModal(false);
                      showSuccess('志愿方向修改功能开发中');
                    }}
                    className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
                  >
                    修改志愿方向
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                  >
                    关闭
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {renderModal()}
      {/* 个人信息 */}
      <div onClick={() => {
        setSelectedItem(userProfile);
        setModalType('profileDetail');
        setShowModal(true);
        showSuccess('个人信息详情已打开');
      }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:border-teal-200 hover:shadow-md transition-all">
        <div className="flex items-start space-x-6">
          <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-teal-600 text-2xl font-bold">{userProfile.name[0]}</span>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-800">{userProfile.name}</h2>
            <p className="text-gray-600 mt-1">{userProfile.college} · {userProfile.grade}</p>
            <div className="flex items-center space-x-4 mt-3">
              <div className="flex items-center space-x-1 text-gray-600">
                <MapPin size={16} />
                <span>首都师范大学</span>
              </div>
              <div className="flex items-center space-x-1 text-gray-600">
                <UsersRound size={16} />
                <span>{userProfile.role}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 个人统计 */}
      <div className="grid grid-cols-3 gap-4">
        <div onClick={() => {
          setSelectedItem({ title: '已完成培训课程', value: userProfile.completedCourses, type: 'courses' });
          setModalType('statsDetail');
          setShowModal(true);
          showSuccess('培训课程详情已打开');
        }} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:border-teal-200 hover:shadow-md transition-all">
          <p className="text-gray-500 text-sm">已完成培训课程</p>
          <p className="text-2xl font-bold text-teal-600 mt-1">{userProfile.completedCourses}门</p>
        </div>
        <div onClick={() => {
          setSelectedItem({ title: '累计服务时长', value: userProfile.totalHours, type: 'hours' });
          setModalType('statsDetail');
          setShowModal(true);
          showSuccess('服务时长详情已打开');
        }} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:border-teal-200 hover:shadow-md transition-all">
          <p className="text-gray-500 text-sm">累计服务时长</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{userProfile.totalHours}小时</p>
        </div>
        <div onClick={() => {
          setSelectedItem({ title: '当前可参与任务', value: userProfile.availableTasks, type: 'tasks' });
          setModalType('statsDetail');
          setShowModal(true);
          showSuccess('可参与任务详情已打开');
        }} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:border-teal-200 hover:shadow-md transition-all">
          <p className="text-gray-500 text-sm">当前可参与任务</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{userProfile.availableTasks}个</p>
        </div>
      </div>

      {/* 志愿方向 */}
      <div onClick={() => {
        setModalType('volunteerDirectionDetail');
        setShowModal(true);
        showSuccess('志愿方向详情已打开');
      }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:border-teal-200 hover:shadow-md transition-all">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">志愿方向</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="text-md font-medium text-gray-700 mb-2">已选择方向</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-600" />
                <span>心理健康科普宣传</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-600" />
                <span>社区心理讲座协助</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-600" />
                <span>心理健康调研支持</span>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-md font-medium text-gray-700 mb-2">感兴趣方向</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-gray-400" />
                <span>青少年心理健康辅导</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-gray-400" />
                <span>老年心理关怀服务</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-gray-400" />
                <span>心理危机干预支持</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 服务记录入口 */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">服务记录入口</h3>
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => {
            onTabChange('record');
            showSuccess('已切换至服务记录模块');
          }} className="bg-teal-50 border border-teal-200 rounded-lg p-4 text-center hover:bg-teal-100 transition-colors">
            <FileCheck size={32} className="text-teal-600 mx-auto mb-2" />
            <h4 className="font-medium text-teal-800">查看服务记录</h4>
            <p className="text-sm text-teal-600 mt-1">查看所有服务历史</p>
          </button>
          <button onClick={() => {
            onTabChange('record');
            showSuccess('已切换至服务记录模块');
          }} className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-center hover:bg-amber-100 transition-colors">
            <Gift size={32} className="text-amber-600 mx-auto mb-2" />
            <h4 className="font-medium text-amber-800">查看积分与徽章</h4>
            <p className="text-sm text-amber-600 mt-1">查看积分记录与获得徽章</p>
          </button>
        </div>
      </div>

      {/* 待办任务 */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">待办任务</h3>
        <div className="space-y-3">
          {tasks.slice(0, 3).map(task => (
            <div key={task.id} onClick={() => {
              showSuccess('任务详情已打开');
            }} className="p-4 rounded-lg border border-gray-100 hover:border-teal-200 hover:bg-teal-50 cursor-pointer transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-800">{task.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{task.type} · {task.deadline}</p>
                </div>
                <span className="px-2 py-1 bg-amber-50 text-amber-600 rounded text-xs">{task.points}积分</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UniversityProfile;
