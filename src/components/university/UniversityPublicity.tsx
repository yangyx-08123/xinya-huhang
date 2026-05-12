import React, { useState } from 'react';
import { Megaphone, Book, FileText, Users, Home, MapPin, Heart, FileCheck, Star, X, Calendar } from 'lucide-react';
import type { PublicityTask } from '../../types';

export type PublicityTabType = 'dashboard' | 'recruit' | 'publicity' | 'activity' | 'review' | 'survey' | 'record' | 'profile';

interface UniversityPublicityProps {
  publicityTasks: PublicityTask[];
  onTabChange: (tab: PublicityTabType) => void;
  showSuccess: (message: string) => void;
}

const UniversityPublicity: React.FC<UniversityPublicityProps> = ({ publicityTasks, onTabChange, showSuccess }) => {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<string>('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleItemClick = (type: string, item: any) => {
    setSelectedItem(item);
    setModalType(type);
    setShowModal(true);
  };

  const renderModal = () => {
    if (!showModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">
              {modalType === 'publicity' && '宣讲支持'}
              {modalType === 'content' && '内容详情'}
              {modalType === 'publicityTask' && '任务详情'}
              {modalType === 'contentSubmit' && '内容提交'}
            </h3>
            <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {modalType === 'publicity' && selectedItem && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">{selectedItem.label}</h2>
                <p className="text-gray-600 mb-4">{selectedItem.desc}</p>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h3 className="font-medium text-gray-700 mb-3">任务类型</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedItem.label === '内容制作入口' ? (
                      [
                        { title: '推文制作', desc: '制作心理健康科普推文' },
                        { title: '微课程制作', desc: '协助制作心理健康微课程' },
                        { title: '海报设计', desc: '设计心理宣传海报' },
                        { title: '讲座提纲整理', desc: '整理讲座提纲和资料' }
                      ].map((task, idx) => (
                        <div key={idx} onClick={() => {
                          setSelectedItem({ ...task, type: '内容制作' });
                          setModalType('contentSubmit');
                          showSuccess('进入内容制作页面');
                        }} className="p-3 rounded-lg border border-gray-200 hover:border-teal-200 cursor-pointer transition-colors">
                          <h4 className="font-medium text-gray-800">{task.title}</h4>
                          <p className="text-sm text-gray-500 mt-1">{task.desc}</p>
                        </div>
                      ))
                    ) : selectedItem.label === '系列课程支持' ? (
                      [
                        { title: '老年人心理健康课程', desc: '针对老年人的心理健康知识和应对策略' },
                        { title: '儿童青少年心理健康课程', desc: '针对儿童青少年的心理健康教育' },
                        { title: '焦虑抑郁应对课程', desc: '帮助了解和应对焦虑抑郁情绪' },
                        { title: '压力管理课程', desc: '教授有效的压力管理技巧' }
                      ].map((task, idx) => (
                        <div key={idx} onClick={() => {
                          setSelectedItem({ ...task, type: '系列课程' });
                          setModalType('publicityTask');
                          showSuccess('课程详情已打开');
                        }} className="p-3 rounded-lg border border-gray-200 hover:border-teal-200 cursor-pointer transition-colors">
                          <h4 className="font-medium text-gray-800">{task.title}</h4>
                          <p className="text-sm text-gray-500 mt-1">{task.desc}</p>
                        </div>
                      ))
                    ) : (
                      [
                        { title: '心理讲座支持', desc: '协助心理讲座现场工作' },
                        { title: '团辅活动协助', desc: '协助团体辅导活动' },
                        { title: '社区宣传支持', desc: '协助社区心理健康宣传' },
                        { title: '校园活动支持', desc: '协助校园心理健康活动' }
                      ].map((task, idx) => (
                        <div key={idx} onClick={() => {
                          setSelectedItem(task);
                          setModalType('publicityTask');
                          showSuccess('任务详情已打开');
                        }} className="p-3 rounded-lg border border-gray-200 hover:border-teal-200 cursor-pointer transition-colors">
                          <h4 className="font-medium text-gray-800">{task.title}</h4>
                          <p className="text-sm text-gray-500 mt-1">{task.desc}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700"
                  >
                    关闭
                  </button>
                </div>
              </div>
            )}

            {modalType === 'content' && selectedItem && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">{selectedItem.title}</h2>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-teal-50 text-teal-600 rounded text-xs">{selectedItem.type}</span>
                  <span className="px-2 py-1 bg-gray-50 text-gray-600 rounded text-xs">{selectedItem.author}</span>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2"><Calendar size={14} className="text-gray-400" /> 审核日期：{selectedItem.date}</p>
                    <p className="flex items-center gap-2"><MapPin size={14} className="text-gray-400" /> 使用场景：{selectedItem.usage}</p>
                  </div>
                </div>
                <div className="bg-teal-50 rounded-lg p-4 mb-4">
                  <h4 className="font-medium text-teal-800 mb-2">内容说明</h4>
                  <p className="text-sm text-teal-700">该内容已经通过专业审核，可以在相应的活动中使用。</p>
                </div>
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      showSuccess('内容已复制到剪贴板！');
                      setShowModal(false);
                    }}
                    className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
                  >
                    复制内容链接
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

            {modalType === 'publicityTask' && selectedItem && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">{selectedItem.title}</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-700 mb-2">任务描述</h3>
                    <p className="text-gray-600 text-sm">{selectedItem.description || '该任务需要您协助开展相关心理健康宣传工作'}</p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700 mb-2">任务要求</h3>
                    <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                      {selectedItem.requirements ? selectedItem.requirements.map((req: string, idx: number) => (
                        <li key={idx}>{req}</li>
                      )) : (
                        <>
                          <li>完成基础培训</li>
                          <li>具备良好沟通能力</li>
                          <li>能够按时参加活动</li>
                        </>
                      )}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700 mb-2">所需材料</h3>
                    <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                      {selectedItem.materials ? selectedItem.materials.map((mat: string, idx: number) => (
                        <li key={idx}>{mat}</li>
                      )) : (
                        <>
                          <li>宣传资料</li>
                          <li>签到表</li>
                          <li>活动物资</li>
                        </>
                      )}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700 mb-2">工作流程</h3>
                    <ol className="list-decimal list-inside text-gray-600 text-sm space-y-1">
                      {selectedItem.workflow ? selectedItem.workflow.map((step: string, idx: number) => (
                        <li key={idx}>{step}</li>
                      )) : (
                        <>
                          <li>活动前准备</li>
                          <li>活动现场协助</li>
                          <li>活动后整理</li>
                        </>
                      )}
                    </ol>
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <button
                      onClick={() => {
                        if (selectedItem.type === '内容制作') {
                          setModalType('contentSubmit');
                          showSuccess('进入内容提交页面');
                        } else {
                          setShowModal(false);
                          showSuccess('报名成功！');
                        }
                      }}
                      className="px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700"
                    >
                      {selectedItem.type === '内容制作' ? '开始制作' : '立即报名'}
                    </button>
                    <button
                      onClick={() => setShowModal(false)}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300"
                    >
                      取消
                    </button>
                  </div>
                </div>
              </div>
            )}

            {modalType === 'contentSubmit' && selectedItem && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">内容提交</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">内容标题</label>
                    <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="请输入内容标题" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">内容描述</label>
                    <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" rows={4} placeholder="请输入内容描述"></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">上传文件</label>
                    <input type="file" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">审核流向</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500">
                      <option value="teacher">交给老师审核</option>
                      <option value="hospital">交给医院审核</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <button
                      onClick={() => {
                        setShowModal(false);
                        onTabChange('review');
                        showSuccess('内容提交成功！');
                      }}
                      className="px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700"
                    >
                      提交审核
                    </button>
                    <button
                      onClick={() => setShowModal(false)}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300"
                    >
                      取消
                    </button>
                  </div>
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">宣讲支持</h1>
          <p className="text-gray-500 mt-1">协助高校心理教师开展心理健康宣传与教育工作</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
            <Megaphone size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-lg">高校赋能特色</h3>
            <p className="text-teal-100 text-sm">学生可参与课程协助、微课制作、讲座支持、活动组织等宣传教育工作</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Book, label: '系列课程支持', desc: '协助开设心理健康课程', color: 'bg-purple-50 text-purple-600' },
          { icon: FileText, label: '心理讲座支持', desc: '协助组织专题讲座', color: 'bg-blue-50 text-blue-600' },
          { icon: Users, label: '团辅活动支持', desc: '协助团体辅导活动', color: 'bg-green-50 text-green-600' },
          { icon: Home, label: '家长课堂支持', desc: '协助家长心理健康教育', color: 'bg-amber-50 text-amber-600' },
          { icon: MapPin, label: '社区宣传支持', desc: '协助社区心理健康宣传', color: 'bg-cyan-50 text-cyan-600' },
          { icon: Heart, label: '校园活动支持', desc: '协助校园心理健康活动', color: 'bg-rose-50 text-rose-600' },
          { icon: FileCheck, label: '内容制作入口', desc: '推文/微课程/海报/提纲', color: 'bg-indigo-50 text-indigo-600' },
          { icon: Star, label: '已审核素材库', desc: '可使用的审核通过内容', color: 'bg-teal-50 text-teal-600' }
        ].map((item, idx) => (
          <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-teal-200 transition-all cursor-pointer" onClick={() => {
            handleItemClick('publicity', item);
            showSuccess(`${item.label}已打开`);
          }}>
            <div className={`w-10 h-10 rounded-lg ${item.color} flex items-center justify-center mb-3`}>
              <item.icon size={20} />
            </div>
            <h3 className="font-medium text-gray-800 text-sm">{item.label}</h3>
            <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-semibold text-gray-800 mb-4">已审核可使用内容</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: '青少年心理健康科普推文', type: '推文', author: '医院审核', date: '2025-01-15', usage: '线上转发/校园宣传' },
            { title: '抑郁症认识讲座PPT', type: '讲座材料', author: '医院审核', date: '2025-01-12', usage: '讲座支持' },
            { title: '525心理健康日海报', type: '海报', author: '医院审核', date: '2025-01-10', usage: '校园张贴/活动宣传' },
            { title: '家长沟通技巧微课程', type: '微课程', author: '老师审核', date: '2025-01-08', usage: '课程协助' }
          ].map((item, idx) => (
            <div key={idx} onClick={() => {
              handleItemClick('content', item);
              showSuccess('内容详情已打开');
            }} className="p-4 rounded-lg border border-gray-200 hover:border-teal-200 transition-colors cursor-pointer">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-teal-50 text-teal-600 rounded text-xs">{item.type}</span>
                <span className="text-xs text-gray-400">{item.author}</span>
              </div>
              <h4 className="font-medium text-gray-800 text-sm mb-2">{item.title}</h4>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{item.date}</span>
                <span className="text-teal-600">{item.usage}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-semibold text-gray-800 mb-4">宣讲任务列表</h2>
        <div className="space-y-3">
          {publicityTasks.map((task) => (
            <div key={task.id} className="p-4 rounded-lg border border-gray-200 hover:border-teal-200 transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-800">{task.title}</h4>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded">{task.type}</span>
                    <span>截止：{task.deadline}</span>
                    <span>已报名 {task.participants}/{task.max}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedItem(task);
                    setModalType('publicityTask');
                    setShowModal(true);
                    showSuccess('任务详情已打开');
                  }}
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700"
                >
                  查看详情
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UniversityPublicity;
