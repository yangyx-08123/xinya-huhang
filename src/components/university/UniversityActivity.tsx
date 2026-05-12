import React, { useState } from 'react';
import { Handshake, Calendar, CheckSquare, FileText, CheckCircle, MapPin, Clock, Users, FileCheck, X } from 'lucide-react';

export type ActivityTabType = 'dashboard' | 'recruit' | 'publicity' | 'activity' | 'review' | 'survey' | 'record' | 'profile';

interface UniversityActivityProps {
  showSuccess: (message: string) => void;
}

const UniversityActivity: React.FC<UniversityActivityProps> = ({ showSuccess }) => {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<string>('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showActivitySignup, setShowActivitySignup] = useState(false);
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [showFieldRecord, setShowFieldRecord] = useState(false);

  const activities = [
    { id: 1, title: '社区心理讲座', type: '健康讲座', date: '2025-01-15', time: '09:00-12:00', location: '阳光社区活动中心', status: '报名中', participants: 12, maxParticipants: 20 },
    { id: 2, title: '校园心理健康日', type: '宣传活动', date: '2025-01-18', time: '14:00-17:00', location: '大学生活动中心', status: '报名中', participants: 8, maxParticipants: 30 },
    { id: 3, title: '老年情绪关怀', type: '关怀活动', date: '2025-01-22', time: '10:00-14:00', location: '夕阳红养老院', status: '报名中', participants: 5, maxParticipants: 15 }
  ];

  const renderModal = () => {
    if (!showModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">
              {modalType === 'activity' && '活动详情'}
            </h3>
            <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {modalType === 'activity' && selectedItem && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">{selectedItem.title}</h2>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs">{selectedItem.type}</span>
                  <span className="px-2 py-1 bg-green-50 text-green-600 rounded text-xs">{selectedItem.status}</span>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2"><Calendar size={14} className="text-gray-400" /> {selectedItem.date}</p>
                    {selectedItem.time && <p className="flex items-center gap-2"><Clock size={14} className="text-gray-400" /> {selectedItem.time}</p>}
                    <p className="flex items-center gap-2"><MapPin size={14} className="text-gray-400" /> {selectedItem.location}</p>
                    <p className="flex items-center gap-2"><Users size={14} className="text-gray-400" /> {selectedItem.participants ? `${selectedItem.participants}/${selectedItem.maxParticipants}人` : `${selectedItem.registered}/${selectedItem.slots}人`}</p>
                  </div>
                </div>

                {selectedItem.description && (
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-700 mb-2">活动描述</h4>
                    <p className="text-sm text-gray-600">{selectedItem.description}</p>
                  </div>
                )}

                {selectedItem.requirements && (
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-700 mb-2">活动要求</h4>
                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                      {selectedItem.requirements.map((req: string, idx: number) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedItem.workflow && (
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-700 mb-2">工作流程</h4>
                    <ol className="list-decimal list-inside text-sm text-gray-600 space-y-1">
                      {selectedItem.workflow.map((step: string, idx: number) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="bg-teal-50 rounded-lg p-4 mb-4">
                  <h4 className="font-medium text-teal-800 mb-2">志愿者分工说明</h4>
                  <ul className="text-sm text-teal-700 space-y-1">
                    <li>· 签到登记（2人）</li>
                    <li>· 现场引导（2人）</li>
                    <li>· 资料发放（1人）</li>
                    <li>· 现场记录（1人）</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      setShowActivitySignup(true);
                      setShowModal(false);
                      showSuccess('进入报名页面');
                    }}
                    className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
                  >
                    确认报名
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                  >
                    取消
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderActivitySignup = () => {
    if (!showActivitySignup) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-lg p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-teal-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">报名成功</h3>
            <p className="text-gray-500">您已成功报名活动，我们会通过短信通知您活动详情</p>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => {
                setShowActivitySignup(false);
                setShowCheckIn(true);
              }}
              className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors"
            >
              查看活动详情
            </button>
            <button
              onClick={() => setShowActivitySignup(false)}
              className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              稍后查看
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderCheckIn = () => {
    if (!showCheckIn) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">活动现场签到</h3>
            <button onClick={() => setShowCheckIn(false)} className="p-1 hover:bg-gray-100 rounded">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FileCheck size={80} className="text-gray-400" />
                </div>
                <p className="text-sm text-gray-500 mb-2">请扫描二维码进行签到</p>
                <p className="text-xs text-gray-400">或点击下方按钮手动签到</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-800 mb-3">活动信息</h4>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-500">活动名称：</span><span className="text-gray-700">社区心理讲座</span></p>
                  <p><span className="text-gray-500">时间：</span><span className="text-gray-700">2025-01-15 09:00-12:00</span></p>
                  <p><span className="text-gray-500">地点：</span><span className="text-gray-700">阳光社区活动中心</span></p>
                  <p><span className="text-gray-500">志愿者角色：</span><span className="text-gray-700">现场引导</span></p>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <h4 className="font-medium text-amber-800 mb-2">签到须知</h4>
                <ul className="text-sm text-amber-700 space-y-1">
                  <li>· 请在活动开始前30分钟完成签到</li>
                  <li>· 签到后请领取志愿者工作证</li>
                  <li>· 活动结束后需再次签到确认服务时长</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => {
                setShowCheckIn(false);
                setShowFieldRecord(true);
                showSuccess('签到成功！');
              }}
              className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors"
            >
              手动签到
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderFieldRecord = () => {
    if (!showFieldRecord) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">现场服务记录</h3>
            <button onClick={() => setShowFieldRecord(false)} className="p-1 hover:bg-gray-100 rounded">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-gray-800 mb-3">服务执行情况</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">服务时长</span>
                        <span className="text-teal-600 font-medium">3小时</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div><span className="text-gray-500">开始时间：</span><span className="text-gray-700">09:00</span></div>
                      <div><span className="text-gray-500">结束时间：</span><span className="text-gray-700">12:00</span></div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-800 mb-3">服务内容</h4>
                <div className="bg-blue-50 rounded-lg p-4">
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>· 现场引导和签到</li>
                    <li>· 资料发放和整理</li>
                    <li>· 协助讲座现场布置</li>
                    <li>· 活动结束后的场地清理</li>
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-800 mb-3">服务反馈</h4>
                <textarea
                  className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
                  rows={4}
                  placeholder="请输入本次服务的感受、遇到的问题或建议..."
                ></textarea>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => {
                setShowFieldRecord(false);
                showSuccess('服务记录提交成功！积分已发放到您的账户');
              }}
              className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors"
            >
              提交服务记录
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {renderModal()}
      {renderActivitySignup()}
      {renderCheckIn()}
      {renderFieldRecord()}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">活动支持</h1>
          <p className="text-gray-500 mt-1">在心理健康服务场景中承担现场支持性执行任务</p>
        </div>
        <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-sm">
          {activities.filter(a => a.status === '报名中').length}个活动可报名
        </span>
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
            <Handshake size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-lg">服务边界说明</h3>
            <p className="text-purple-100 text-sm">学生承担支持性执行任务，不接触专业诊疗判断和敏感个案信息</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Calendar, label: '活动前准备', items: ['查看分工安排', '下载所需物料', '了解活动流程', '熟悉边界提醒'] },
          { icon: CheckSquare, label: '活动中执行', items: ['签到与引导', '二维码发放', '流程协助', '秩序维护'] },
          { icon: FileText, label: '活动后整理', items: ['提交现场记录', '上传活动总结', '整理问题反馈'] }
        ].map((phase, idx) => (
          <div key={idx} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                <phase.icon size={16} className="text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-800">{phase.label}</h3>
            </div>
            <div className="space-y-2">
              {phase.items.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={14} className="text-green-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-semibold text-gray-800 mb-4">近期活动支持任务</h2>
        <div className="space-y-4">
          {[
            { id: 5, title: '心理热线接线员', type: '热线支持', date: '长期', location: '心理健康中心', slots: 10, registered: 3, status: '长期可报名', description: '担任心理热线接线员，接听来电，提供心理支持和初步心理疏导', requirements: ['完成心理热线培训', '具备良好倾听能力', '能够保守隐私', '有同理心和耐心'], workflow: ['培训学习', '接线服务', '案例记录', '定期督导'] },
            { id: 2, title: '压力管理团辅活动', type: '团辅活动', date: '2025-02-18', location: '心理健康中心', slots: 4, registered: 2, status: '报名中', description: '由学生主导开展的压力管理团体辅导活动，帮助参与者学习压力管理技巧', requirements: ['完成团辅培训', '具备团队协作能力', '有耐心和责任心', '具备基本心理知识'], workflow: ['活动策划', '活动开展', '活动总结', '反馈整理'] },
            { id: 1, title: '心理讲座现场支持', type: '讲座支持', date: '2025-02-15', location: '大学生活动中心', slots: 3, registered: 1, status: '报名中', description: '协助心理讲座现场工作，负责签到、引导、资料发放等', requirements: ['完成基础培训', '具备良好沟通能力', '能够按时参加活动'], workflow: ['活动前准备', '活动现场协助', '活动后整理'] },
            { id: 3, title: '社区义诊活动支持', type: '义诊支持', date: '2025-02-22', location: '社区服务中心', slots: 6, registered: 4, status: '报名中', description: '协助社区义诊活动，负责引导、登记、资料发放等', requirements: ['完成基础培训', '具备社区服务意识', '能够耐心解答问题'], workflow: ['活动前准备', '活动现场协助', '活动后整理'] },
            { id: 4, title: '家长课堂现场协助', type: '家长课堂', date: '2025-03-01', location: '校图书馆报告厅', slots: 5, registered: 0, status: '可参与', description: '协助家长课堂现场工作，负责签到、引导、设备操作等', requirements: ['完成基础培训', '具备良好沟通能力', '熟悉设备操作'], workflow: ['活动前准备', '活动现场协助', '活动后整理'] }
          ].map((activity) => (
            <div key={activity.id} className="p-5 rounded-xl border border-gray-200 hover:border-teal-200 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-gray-800">{activity.title}</h3>
                    <span className={`px-2 py-0.5 rounded text-xs ${activity.status === '报名中' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                      {activity.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                    <span className="flex items-center gap-1"><Calendar size={14} /> {activity.date}</span>
                    <span className="flex items-center gap-1"><MapPin size={14} /> {activity.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-purple-50 text-purple-600 rounded text-xs">{activity.type}</span>
                    <span className="text-xs text-gray-400">需 {activity.slots} 人 | 已报名 {activity.registered} 人</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedItem(activity);
                    setModalType('activity');
                    setShowModal(true);
                    showSuccess('活动详情已打开');
                  }}
                  className="ml-4 px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors"
                >
                  立即报名
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UniversityActivity;
