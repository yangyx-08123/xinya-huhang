import { useState } from 'react';
import { MapPin, Calendar, Users, ChevronDown, ChevronUp, X, Plus } from 'lucide-react';
import { homeVisitTasks } from '../../data/community';
import type { HomeVisitTask } from '../../data/community';

interface CommunityHomeVisitProps {
  showSuccess: (message: string) => void;
}

const statusBadge = (status: string) => {
  const map: Record<string, string> = {
    '待访': 'bg-yellow-100 text-yellow-800',
    '已安排': 'bg-blue-100 text-blue-800',
    '已完成': 'bg-green-100 text-green-800',
  };
  return map[status] || 'bg-gray-100 text-gray-800';
};

const CommunityHomeVisit = ({ showSuccess }: CommunityHomeVisitProps) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedVisitId, setSelectedVisitId] = useState<number | null>(null);
  const [visitRecord, setVisitRecord] = useState({ familyEnvironment: '', parentAttitude: '', parentChildRelation: '', mainDifficulties: '', recommendations: '', needsSupport: false, needsResources: false });
  const [localTasks, setLocalTasks] = useState<HomeVisitTask[]>(homeVisitTasks);

  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const openVisitModal = (id: number) => {
    setSelectedVisitId(id);
    setVisitRecord({ familyEnvironment: '', parentAttitude: '', parentChildRelation: '', mainDifficulties: '', recommendations: '', needsSupport: false, needsResources: false });
    setShowModal(true);
  };

  const submitVisitRecord = () => {
    setLocalTasks((prev) =>
      prev.map((t) => {
        if (t.id === selectedVisitId) {
          return {
            ...t,
            status: '已完成' as const,
            findings: {
              ...t.findings,
              familyEnvironment: visitRecord.familyEnvironment,
              parentAttitude: visitRecord.parentAttitude,
              parentChildRelation: visitRecord.parentChildRelation,
              mainDifficulties: visitRecord.mainDifficulties ? visitRecord.mainDifficulties.split('\n').filter(Boolean) : [],
              needsSupport: visitRecord.needsSupport,
              needsResources: visitRecord.needsResources,
            },
            recommendations: visitRecord.recommendations,
          };
        }
        return t;
      })
    );
    showSuccess('访视记录已添加！');
    setShowModal(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">家访任务管理</h1>
        <p className="text-gray-500 mt-1">管理家庭访视任务和访视记录</p>
      </div>

      <div className="grid gap-4">
        {localTasks.map((task) => (
          <div key={task.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{task.studentName}</h3>
                    <p className="text-sm text-gray-500">{task.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-500 flex items-center gap-1">
                    <Calendar size={14} />
                    指派: {task.assignedDate}
                  </span>
                  {task.visitDate && (
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Calendar size={14} />
                      访视: {task.visitDate}
                    </span>
                  )}
                  <span className={`px-2 py-0.5 rounded-full text-xs ${statusBadge(task.status)}`}>
                    {task.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Users size={14} />
                  参与人: {task.participants.length > 0 ? task.participants.join(', ') : '待定'}
                </span>
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => toggleExpand(task.id)}
                  className="text-sm text-teal-600 hover:text-teal-800 flex items-center gap-1"
                >
                  {expandedId === task.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  {expandedId === task.id ? '收起详情' : '展开详情'}
                </button>
                {task.status !== '已完成' && (
                  <button
                    onClick={() => openVisitModal(task.id)}
                    className="text-sm text-primary hover:text-green-800 flex items-center gap-1 ml-4"
                  >
                    <Plus size={16} />
                    添加访视记录
                  </button>
                )}
              </div>

              {expandedId === task.id && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg space-y-3">
                  <h4 className="font-medium text-gray-700">访视发现</h4>
                  {task.findings.familyEnvironment ? (
                    <>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-gray-500">家庭环境: </span>
                          <span className="text-gray-800">{task.findings.familyEnvironment}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">家长态度: </span>
                          <span className="text-gray-800">{task.findings.parentAttitude}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">亲子关系: </span>
                          <span className="text-gray-800">{task.findings.parentChildRelation}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">需要支持: </span>
                          <span className="text-gray-800">{task.findings.needsSupport ? '是' : '否'}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">需要资源: </span>
                          <span className="text-gray-800">{task.findings.needsResources ? '是' : '否'}</span>
                        </div>
                      </div>
                      {task.findings.mainDifficulties.length > 0 && (
                        <div>
                          <span className="text-gray-500 text-sm block mb-1">主要困难: </span>
                          <div className="flex flex-wrap gap-1">
                            {task.findings.mainDifficulties.map((d, i) => (
                              <span key={i} className="px-2 py-0.5 bg-red-50 text-red-700 rounded text-xs">{d}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-gray-400 text-sm">暂无访视发现</p>
                  )}
                  {task.recommendations && (
                    <div>
                      <span className="text-gray-500 text-sm block mb-1">建议: </span>
                      <p className="text-gray-800 text-sm">{task.recommendations}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">添加访视记录</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">家庭环境</label>
                <input
                  type="text"
                  value={visitRecord.familyEnvironment}
                  onChange={(e) => setVisitRecord({ ...visitRecord, familyEnvironment: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="描述家庭环境..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">家长态度</label>
                <input
                  type="text"
                  value={visitRecord.parentAttitude}
                  onChange={(e) => setVisitRecord({ ...visitRecord, parentAttitude: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="描述家长态度..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">亲子关系</label>
                <input
                  type="text"
                  value={visitRecord.parentChildRelation}
                  onChange={(e) => setVisitRecord({ ...visitRecord, parentChildRelation: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="描述亲子关系..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">主要困难（每行一条）</label>
                <textarea
                  value={visitRecord.mainDifficulties}
                  onChange={(e) => setVisitRecord({ ...visitRecord, mainDifficulties: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  rows={3}
                  placeholder="经济困难&#10;家庭关系紧张"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">建议</label>
                <textarea
                  value={visitRecord.recommendations}
                  onChange={(e) => setVisitRecord({ ...visitRecord, recommendations: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  rows={3}
                  placeholder="后续建议..."
                />
              </div>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={visitRecord.needsSupport}
                    onChange={(e) => setVisitRecord({ ...visitRecord, needsSupport: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm">需要支持</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={visitRecord.needsResources}
                    onChange={(e) => setVisitRecord({ ...visitRecord, needsResources: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm">需要资源</span>
                </label>
              </div>
            </div>
            <div className="mt-6 flex gap-2 justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-100"
              >
                取消
              </button>
              <button
                onClick={submitVisitRecord}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600"
              >
                提交访视记录
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityHomeVisit;
