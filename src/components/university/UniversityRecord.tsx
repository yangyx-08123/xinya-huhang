import React, { useState } from 'react';
import { Award, Book, FileText, CheckCircle, Users, Star, CheckSquare, X, Calendar, Clock } from 'lucide-react';

export type RecordTabType = 'dashboard' | 'recruit' | 'publicity' | 'activity' | 'review' | 'survey' | 'record' | 'profile';

interface UniversityRecordProps {
  onTabChange: (tab: RecordTabType) => void;
  showSuccess: (message: string) => void;
}

const UniversityRecord: React.FC<UniversityRecordProps> = ({ onTabChange, showSuccess }) => {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<string>('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);

  const renderModal = () => {
    if (!showModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">
              {modalType === 'trainingDetail' && '培训详情'}
              {modalType === 'contentDetail' && '内容产出详情'}
              {modalType === 'activityRecordDetail' && '活动参与详情'}
              {modalType === 'surveyRecordDetail' && '调研协助详情'}
              {modalType === 'pointsDetail' && '积分明细'}
              {modalType === 'badgesDetail' && '徽章详情'}
              {modalType === 'downloadPDF' && '文件下载'}
            </h3>
            <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {modalType === 'trainingDetail' && selectedItem && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">{selectedItem.course}</h2>
                <div className="flex items-center gap-2 mb-4">
                  <span className={`px-2 py-1 rounded text-xs ${selectedItem.status === '已完成' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                    {selectedItem.status}
                  </span>
                  {selectedItem.passed && (
                    <span className="px-2 py-1 bg-green-50 text-green-600 rounded text-xs">测试通过</span>
                  )}
                </div>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2"><Calendar size={14} className="text-gray-400" /> 学习时间：{selectedItem.date}</p>
                    <p className="flex items-center gap-2"><Award size={14} className="text-gray-400" /> 得分：{selectedItem.score}</p>
                  </div>
                </div>
                <div className="bg-teal-50 rounded-lg p-4 mb-4">
                  <h4 className="font-medium text-teal-800 mb-2">课程内容</h4>
                  <p className="text-sm text-teal-700">{selectedItem.course}课程涵盖了相关理论知识和实践技能，通过测试后获得相应学分。</p>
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

            {modalType === 'contentDetail' && selectedItem && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">{selectedItem.title}</h2>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-purple-50 text-purple-600 rounded text-xs">{selectedItem.type}</span>
                  <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs">{selectedItem.flow}</span>
                  <span className={`px-2 py-1 rounded text-xs ${selectedItem.status === '已通过' ? 'bg-green-50 text-green-600' : selectedItem.status === '审核中' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'}`}>
                    {selectedItem.status}
                  </span>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-medium text-gray-700 mb-2">内容简介</h4>
                  <p className="text-sm text-gray-600">{selectedItem.title}是一份关于心理健康的{selectedItem.type}内容，经过{selectedItem.flow}流程进行审核。</p>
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

            {modalType === 'activityRecordDetail' && selectedItem && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">{selectedItem.title}</h2>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-purple-50 text-purple-600 rounded text-xs">{selectedItem.type}</span>
                  <span className={`px-2 py-1 rounded text-xs ${selectedItem.status === '已完成' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                    {selectedItem.status}
                  </span>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2"><Calendar size={14} className="text-gray-400" /> 活动时间：{selectedItem.date}</p>
                    <p className="flex items-center gap-2"><Clock size={14} className="text-gray-400" /> 服务时长：{selectedItem.hours}小时</p>
                  </div>
                </div>
                <div className="bg-teal-50 rounded-lg p-4 mb-4">
                  <h4 className="font-medium text-teal-800 mb-2">活动内容</h4>
                  <p className="text-sm text-teal-700">{selectedItem.title}是一项{selectedItem.type}活动，通过参与此类活动，你为心理健康服务做出了贡献。</p>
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

            {modalType === 'surveyRecordDetail' && selectedItem && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">{selectedItem.title}</h2>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-teal-50 text-teal-600 rounded text-xs">{selectedItem.type}</span>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2"><Calendar size={14} className="text-gray-400" /> 完成时间：{selectedItem.date}</p>
                    <p className="flex items-center gap-2"><FileText size={14} className="text-gray-400" /> 完成数量：{selectedItem.count}份</p>
                  </div>
                </div>
                <div className="bg-teal-50 rounded-lg p-4 mb-4">
                  <h4 className="font-medium text-teal-800 mb-2">调研内容</h4>
                  <p className="text-sm text-teal-700">{selectedItem.title}是一项{selectedItem.type}工作，通过参与此类调研活动，你为心理健康服务提供了数据支持。</p>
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

            {modalType === 'pointsDetail' && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">积分明细</h2>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">当前积分</span>
                    <span className="text-xl font-bold text-amber-600">180</span>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { date: '2025-01-25', source: '活动参与', amount: '+30' },
                    { date: '2025-01-20', source: '内容产出', amount: '+25' },
                    { date: '2025-01-15', source: '培训完成', amount: '+20' },
                    { date: '2025-01-10', source: '调研协助', amount: '+15' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-gray-200">
                      <div>
                        <p className="font-medium text-gray-800 text-sm">{item.source}</p>
                        <p className="text-xs text-gray-500">{item.date}</p>
                      </div>
                      <span className="text-green-600 font-medium">{item.amount}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <button
                    onClick={() => setShowModal(false)}
                    className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
                  >
                    关闭
                  </button>
                </div>
              </div>
            )}

            {modalType === 'badgesDetail' && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">徽章详情</h2>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: '课程达人', description: '完成5门培训课程', icon: Book, color: 'purple' },
                    { name: '活动积极', description: '参与4次活动', icon: Users, color: 'blue' },
                    { name: '调研能手', description: '完成3次调研任务', icon: FileText, color: 'green' },
                    { name: '内容产出', description: '完成3项内容产出', icon: FileText, color: 'amber' }
                  ].map((badge, idx) => (
                    <div key={idx} className={`p-4 rounded-lg border border-${badge.color}-200 bg-${badge.color}-50`}>
                      <div className={`w-10 h-10 rounded-full bg-${badge.color}-100 flex items-center justify-center mb-3`}>
                        <badge.icon size={20} className={`text-${badge.color}-600`} />
                      </div>
                      <h4 className="font-medium text-gray-800">{badge.name}</h4>
                      <p className="text-xs text-gray-500 mt-1">{badge.description}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <button
                    onClick={() => setShowModal(false)}
                    className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
                  >
                    关闭
                  </button>
                </div>
              </div>
            )}

            {modalType === 'downloadPDF' && selectedItem && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">{selectedItem.label}</h2>
                <div className="bg-gray-50 rounded-lg p-6 mb-4 text-center">
                  <FileText size={48} className="text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">文件准备中，请稍候...</p>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-teal-600 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      showSuccess(`${selectedItem.label} 下载成功！`);
                      setShowModal(false);
                    }}
                    className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
                  >
                    下载文件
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

  const renderCertificateModal = () => {
    if (!showCertificateModal) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">生成实践证明</h3>
            <button onClick={() => setShowCertificateModal(false)} className="p-1 hover:bg-gray-100 rounded">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-800 mb-3">证明信息</h4>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-500">证明类型：</span><span className="text-gray-700">2024年秋季学期志愿服务实践证明</span></p>
                  <p><span className="text-gray-500">生成日期：</span><span className="text-gray-700">2025-01-20</span></p>
                  <p><span className="text-gray-500">有效期：</span><span className="text-gray-700">永久有效</span></p>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-medium text-blue-800 mb-3">服务统计</h4>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-blue-600">16.5</p>
                    <p className="text-xs text-blue-700">服务时长(小时)</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-600">12</p>
                    <p className="text-xs text-blue-700">完成任务数</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-600">245</p>
                    <p className="text-xs text-blue-700">获得积分</p>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-lg p-4">
                <h4 className="font-medium text-amber-800 mb-3">培训记录</h4>
                <ul className="text-sm text-amber-700 space-y-1">
                  <li>· 心理健康基础知识培训（2024-09-15）</li>
                  <li>· 志愿服务沟通技巧培训（2024-10-10）</li>
                  <li>· 应急处理与安全知识培训（2024-11-05）</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <h4 className="font-medium text-green-800 mb-3">参与活动</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>· 新生心理健康宣讲（2024-09-20）</li>
                  <li>· 校园心理健康月活动（2024-10-25）</li>
                  <li>· 心理健康知识竞赛（2024-11-30）</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-gray-200">
            <div className="space-y-3">
              <button
                onClick={() => showSuccess('证明已开始下载！')}
                className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors"
              >
                下载证明 PDF
              </button>
              <button
                onClick={() => setShowCertificateModal(false)}
                className="w-full py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {renderModal()}
      {renderCertificateModal()}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">成长档案</h1>
          <p className="text-gray-500 mt-1">记录您在高校心理健康服务体系中的成长轨迹</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
            <Award size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-lg">成长记录</h3>
            <p className="text-amber-100 text-sm">记录培训、内容产出、审核通过、活动参与、调研协助等全过程</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '累计培训课程', value: '5门', icon: Book, color: 'bg-purple-50 text-purple-600' },
          { label: '内容产出', value: '3项', icon: FileText, color: 'bg-blue-50 text-blue-600' },
          { label: '审核通过', value: '2项', icon: CheckCircle, color: 'bg-green-50 text-green-600' },
          { label: '活动参与', value: '4次', icon: Users, color: 'bg-amber-50 text-amber-600' }
        ].map((stat, idx) => (
          <div key={idx} onClick={() => {
            if (stat.label === '累计培训课程') {
              onTabChange('recruit');
              showSuccess('已切换至培训学习模块');
            } else if (stat.label === '内容产出') {
              onTabChange('publicity');
              showSuccess('已切换至宣讲支持模块');
            } else if (stat.label === '审核通过') {
              onTabChange('review');
              showSuccess('已切换至专业审核模块');
            } else if (stat.label === '活动参与') {
              onTabChange('activity');
              showSuccess('已切换至活动支持模块');
            }
          }} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow">
            <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
              <stat.icon size={20} />
            </div>
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="text-xl font-bold text-gray-800 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-800 mb-4">培训记录</h2>
          <div className="space-y-3">
            {[
              { course: '基础心理健康知识', status: '已完成', date: '2025-01-05', score: '100分', passed: true },
              { course: '沟通规范与伦理要求', status: '已完成', date: '2025-01-08', score: '95分', passed: true },
              { course: '活动协助流程与规范', status: '已完成', date: '2025-01-10', score: '90分', passed: true },
              { course: '微课程制作基础', status: '学习中', date: '-', score: '60%', passed: false }
            ].map((record, idx) => (
              <div key={idx} onClick={() => {
                setSelectedItem(record);
                setModalType('trainingDetail');
                setShowModal(true);
                showSuccess('培训详情已打开');
              }} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">{record.course}</h4>
                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                    <span>学习时间：{record.date}</span>
                    {record.passed && (
                      <span className="px-2 py-0.5 bg-green-50 text-green-600 rounded">测试通过</span>
                    )}
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${record.status === '已完成' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                  {record.score}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-800 mb-4">内容产出记录</h2>
          <div className="space-y-3">
            {[
              { title: '青少年心理健康科普推文', type: '推文', flow: '医院审核', status: '已通过' },
              { title: '家长沟通技巧微课程', type: '微课程', flow: '老师审核', status: '审核中' },
              { title: '525活动海报文案', type: '海报', flow: '医院审核', status: '已通过' },
              { title: '抑郁症认识讲座提纲', type: '讲座提纲', flow: '老师审核', status: '退回修改' }
            ].map((record, idx) => (
              <div key={idx} onClick={() => {
                setSelectedItem(record);
                setModalType('contentDetail');
                setShowModal(true);
                showSuccess('内容产出详情已打开');
              }} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">{record.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{record.type}</span>
                    <span className="text-xs text-gray-400">·</span>
                    <span className="text-xs text-gray-500">{record.flow}</span>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${record.status === '已通过' ? 'bg-green-50 text-green-600' : record.status === '审核中' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'}`}>
                  {record.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-800 mb-4">活动参与记录</h2>
          <div className="space-y-3">
            {[
              { title: '校园心理健康讲座现场支持', date: '2025-01-15', hours: 4, type: '心理讲座', status: '已完成' },
              { title: '社区心理健康宣传日协助', date: '2025-01-20', hours: 6, type: '社区宣传', status: '已完成' },
              { title: '家长课堂现场支持', date: '2025-01-25', hours: 3, type: '家长课堂', status: '已完成' },
              { title: '校园心理健康月活动', date: '2025-02-01', hours: 8, type: '校园活动', status: '待参与' }
            ].map((record, idx) => (
              <div key={idx} onClick={() => {
                setSelectedItem(record);
                setModalType('activityRecordDetail');
                setShowModal(true);
                showSuccess('活动参与详情已打开');
              }} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">{record.title}</h4>
                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                    <span>{record.date}</span>
                    <span>·</span>
                    <span className="px-2 py-0.5 bg-purple-50 text-purple-600 rounded">{record.type}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm text-amber-600 font-medium">{record.hours}小时</span>
                  <span className={`inline-block px-2 py-1 rounded text-xs mt-1 ${record.status === '已完成' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                    {record.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-800 mb-4">调研协助记录</h2>
          <div className="space-y-3">
            {[
              { title: '青少年心理健康调研问卷发放', date: '2025-01-22', count: 50, type: '问卷发放' },
              { title: '活动满意度调查反馈整理', date: '2025-01-25', count: 30, type: '反馈整理' },
              { title: '社区居民心理健康需求调研', date: '2025-01-28', count: 45, type: '问卷发放' },
              { title: '常见问题整理与归类', date: '2025-02-02', count: 60, type: '资料整理' }
            ].map((record, idx) => (
              <div key={idx} onClick={() => {
                setSelectedItem(record);
                setModalType('surveyRecordDetail');
                setShowModal(true);
                showSuccess('调研协助详情已打开');
              }} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">{record.title}</h4>
                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                    <span>{record.date}</span>
                    <span>·</span>
                    <span className="px-2 py-0.5 bg-teal-50 text-teal-600 rounded">{record.type}</span>
                  </div>
                </div>
                <span className="text-sm text-green-600 font-medium">{record.count}份</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-semibold text-gray-800 mb-4">成长激励</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-amber-50 rounded-lg p-4 text-center cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
            setModalType('pointsDetail');
            setShowModal(true);
            showSuccess('积分明细已打开');
          }}>
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Star size={24} className="text-amber-600" />
            </div>
            <p className="text-sm text-gray-500">当前积分</p>
            <p className="text-2xl font-bold text-amber-600">180</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setModalType('pointsDetail');
                setShowModal(true);
                showSuccess('积分明细已打开');
              }}
              className="mt-2 text-xs text-amber-600 hover:underline"
            >
              查看明细
            </button>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 text-center cursor-pointer hover:shadow-md transition-shadow" onClick={() => {
            setModalType('badgesDetail');
            setShowModal(true);
            showSuccess('徽章详情已打开');
          }}>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Award size={24} className="text-purple-600" />
            </div>
            <p className="text-sm text-gray-500">徽章/等级</p>
            <p className="text-2xl font-bold text-purple-600">4/2</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setModalType('badgesDetail');
                setShowModal(true);
                showSuccess('徽章详情已打开');
              }}
              className="mt-2 text-xs text-purple-600 hover:underline"
            >
              查看徽章
            </button>
          </div>
          <div className="bg-teal-50 rounded-lg p-4 text-center">
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <CheckSquare size={24} className="text-teal-600" />
            </div>
            <p className="text-sm text-gray-500">成长标签</p>
            <div className="flex flex-wrap justify-center gap-1 mt-2">
              <span className="px-2 py-1 bg-teal-100 text-teal-600 rounded text-xs">课程达人</span>
              <span className="px-2 py-1 bg-teal-100 text-teal-600 rounded text-xs">活动积极</span>
              <span className="px-2 py-1 bg-teal-100 text-teal-600 rounded text-xs">调研能手</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-semibold text-gray-800 mb-4">下载与导出</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: '个人成长档案 PDF', icon: FileText, color: 'bg-blue-50 text-blue-600' },
            { label: '服务证明 PDF', icon: CheckCircle, color: 'bg-green-50 text-green-600' },
            { label: '培训完成证明 PDF', icon: Book, color: 'bg-purple-50 text-purple-600' },
            { label: '志愿服务记录 PDF', icon: Users, color: 'bg-amber-50 text-amber-600' }
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedItem(item);
                setModalType('downloadPDF');
                setShowModal(true);
                showSuccess(`${item.label} 下载已开始！`);
              }}
              className="bg-white rounded-lg p-4 border border-gray-200 hover:border-teal-200 hover:bg-gray-50 transition-colors flex flex-col items-center"
            >
              <div className={`w-10 h-10 rounded-lg ${item.color} flex items-center justify-center mb-3`}>
                <item.icon size={20} />
              </div>
              <p className="text-sm text-gray-700 text-center">{item.label}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-semibold text-gray-800 mb-4">激励衔接</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium text-gray-700 mb-3">实践证明</h3>
            <p className="text-sm text-gray-600 mb-3">可作为校内实践学分认定、志愿服务时长证明</p>
            <button
              onClick={() => setShowCertificateModal(true)}
              className="px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700"
            >
              生成实践证明
            </button>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium text-gray-700 mb-3">校内评优推荐</h3>
            <p className="text-sm text-gray-600 mb-3">优秀志愿者可获得校内评优推荐资格</p>
            <button
              onClick={() => showSuccess('评优推荐申请已提交')}
              className="px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700"
            >
              申请推荐
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniversityRecord;
