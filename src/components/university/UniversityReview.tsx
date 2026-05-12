import React, { useState } from 'react';
import type { ReviewItem } from '../../types';
import { ChevronRight, X, Book, FileText } from 'lucide-react';

export type ReviewTabType = 'dashboard' | 'recruit' | 'publicity' | 'activity' | 'review' | 'survey' | 'record' | 'profile';

interface UniversityReviewProps {
  showSuccess: (message: string) => void;
}

const UniversityReview: React.FC<UniversityReviewProps> = ({ showSuccess }) => {
  const [reviewTab, setReviewTab] = useState<'pending' | 'teacher' | 'hospital' | 'approved' | 'rejected'>('pending');
  const [showReviewSubmit, setShowReviewSubmit] = useState(false);
  const [showReviewDetail, setShowReviewDetail] = useState(false);
  const [showReviewFlow, setShowReviewFlow] = useState(false);
  const [selectedReviewItem, setSelectedReviewItem] = useState<ReviewItem | null>(null);
  const [reviewSubmitStep, setReviewSubmitStep] = useState(0);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedReviewType, setSelectedReviewType] = useState<any>(null);
  const [reviewFormData, setReviewFormData] = useState({ title: '', content: '', notes: '' });

  const reviewItems: ReviewItem[] = [
    { id: 1, title: '青少年心理健康科普推文', type: '推文草稿', flow: 'hospital', status: '待审核', submitter: '张三', team: '科普创作组', submitTime: '2025-01-18', preview: '青少年心理健康指南：如何识别孩子的情绪问题...' },
    { id: 2, title: '老年抑郁预防微课程', type: '微课程草稿', flow: 'teacher', status: '审核中', submitter: '李四', team: '内容制作组', submitTime: '2025-01-17', preview: '第一章：认识老年抑郁的表现...' },
    { id: 3, title: '525心理健康日海报', type: '海报文案', flow: 'hospital', status: '已通过', submitter: '王五', team: '设计组', submitTime: '2025-01-15', preview: '525心理健康日 | 关爱心灵，从心开始...' },
    { id: 4, title: '校园心理剧脚本', type: '短视频脚本', flow: 'teacher', status: '已退回', submitter: '赵六', team: '内容制作组', submitTime: '2025-01-14', preview: '《心的距离》：描述大学生人际交往困惑...' },
    { id: 5, title: '抑郁症认识讲座提纲', type: '讲座提纲', flow: 'hospital', status: '待补充', submitter: '钱七', team: '讲师组', submitTime: '2025-01-13', preview: '一、什么是抑郁症；二、抑郁症的识别...' },
    { id: 6, title: '志愿者培训手册', type: '培训材料', flow: 'teacher', status: '待审核', submitter: '孙八', team: '培训组', submitTime: '2025-01-19', preview: '第一章：志愿者服务规范与伦理...' }
  ];

  const reviewContentTypes = [
    { id: 'article', name: '推文草稿', desc: '心理健康科普图文', flow: 'hospital' },
    { id: 'microcourse', name: '微课程草稿', desc: '短视频或系列课程', flow: 'teacher' },
    { id: 'poster', name: '海报文案', desc: '活动宣传海报文字', flow: 'hospital' },
    { id: 'script', name: '短视频脚本', desc: '科普短视频剧本', flow: 'hospital' },
    { id: 'lecture', name: '讲座提纲', desc: '讲座或宣讲大纲', flow: 'both' },
    { id: 'activity', name: '活动方案', desc: '校园或社区活动策划', flow: 'both' },
    { id: 'training', name: '培训材料', desc: '志愿者或内部培训资料', flow: 'teacher' },
    { id: 'publicity', name: '宣传材料', desc: '对外宣传文字材料', flow: 'hospital' }
  ];

  const renderReviewSubmitModal = () => {
    if (!showReviewSubmit) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">新增内容提交</h3>
            <button onClick={() => { setShowReviewSubmit(false); setReviewSubmitStep(0); }} className="p-1 hover:bg-gray-100 rounded">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[75vh]">
            {reviewSubmitStep === 0 && (
              <div className="space-y-4">
                <h4 className="font-medium text-gray-800">选择内容类型</h4>
                <div className="grid grid-cols-2 gap-3">
                  {reviewContentTypes.map(type => (
                    <div
                      key={type.id}
                      onClick={() => setSelectedReviewType(type)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                        selectedReviewType?.id === type.id ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <p className="font-medium text-gray-800">{type.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{type.desc}</p>
                      <p className={`text-xs mt-2 ${
                        type.flow === 'teacher' ? 'text-purple-600' :
                        type.flow === 'hospital' ? 'text-blue-600' :
                        'text-indigo-600'
                      }`}>
                        {type.flow === 'teacher' ? '→ 交老师审核' :
                         type.flow === 'hospital' ? '→ 交医院审核' :
                         '→ 老师或医院审核'}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={() => setReviewSubmitStep(1)}
                    disabled={!selectedReviewType}
                    className={`px-6 py-2 rounded-lg font-medium ${
                      selectedReviewType ? 'bg-teal-600 text-white hover:bg-teal-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    下一步
                  </button>
                </div>
              </div>
            )}

            {reviewSubmitStep === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">内容标题</label>
                  <input
                    type="text"
                    value={reviewFormData.title}
                    onChange={(e) => setReviewFormData({ ...reviewFormData, title: e.target.value })}
                    placeholder="请输入内容标题"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">内容预览</label>
                  <textarea
                    value={reviewFormData.content}
                    onChange={(e) => setReviewFormData({ ...reviewFormData, content: e.target.value })}
                    placeholder="请输入内容预览或摘要"
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">补充说明（可选）</label>
                  <textarea
                    value={reviewFormData.notes}
                    onChange={(e) => setReviewFormData({ ...reviewFormData, notes: e.target.value })}
                    placeholder="如有其他说明请填写"
                    rows={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div className="flex justify-between">
                  <button
                    onClick={() => setReviewSubmitStep(0)}
                    className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200"
                  >
                    上一步
                  </button>
                  <button
                    onClick={() => setShowReviewFlow(true)}
                    disabled={!reviewFormData.title || !reviewFormData.content}
                    className={`px-6 py-2 rounded-lg font-medium ${
                      reviewFormData.title && reviewFormData.content ? 'bg-teal-600 text-white hover:bg-teal-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    选择审核流向
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderReviewFlowModal = () => {
    if (!showReviewFlow) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-md overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">选择审核流向</h3>
            <button onClick={() => setShowReviewFlow(false)} className="p-1 hover:bg-gray-100 rounded">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Book size={20} className="text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium text-purple-800">交给老师审核</h4>
                  <p className="text-xs text-purple-600">适合专业性内容</p>
                </div>
              </div>
              <p className="text-sm text-purple-700 mb-3">适用：微课程草稿、讲座提纲、培训材料、活动方案</p>
              <button
                onClick={() => {
                  setShowReviewFlow(false);
                  setShowReviewSubmit(false);
                  showSuccess('内容已提交，正在等待老师审核');
                  setReviewSubmitStep(0);
                  setSelectedReviewType(null);
                  setReviewFormData({ title: '', content: '', notes: '' });
                }}
                className="w-full py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700"
              >
                确认提交
              </button>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <FileText size={20} className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-blue-800">交给医院审核</h4>
                  <p className="text-xs text-blue-600">适合对外发布内容</p>
                </div>
              </div>
              <p className="text-sm text-blue-700 mb-3">适用：推文草稿、海报文案、短视频脚本、宣传材料</p>
              <button
                onClick={() => {
                  setShowReviewFlow(false);
                  setShowReviewSubmit(false);
                  showSuccess('内容已提交，正在等待医院审核');
                  setReviewSubmitStep(0);
                  setSelectedReviewType(null);
                  setReviewFormData({ title: '', content: '', notes: '' });
                }}
                className="w-full py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
              >
                确认提交
              </button>
            </div>

            <button
              onClick={() => setShowReviewFlow(false)}
              className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200"
            >
              取消
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderReviewDetailModal = () => {
    if (!showReviewDetail || !selectedReviewItem) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">审核详情</h3>
            <button onClick={() => { setShowReviewDetail(false); }} className="p-1 hover:bg-gray-100 rounded">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[75vh]">
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold text-gray-800">{selectedReviewItem.title}</h2>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`px-2 py-0.5 rounded text-xs ${
                    selectedReviewItem.flow === 'teacher' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {selectedReviewItem.flow === 'teacher' ? '交老师审核' : '交医院审核'}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-xs ${
                    selectedReviewItem.status === '已通过' ? 'bg-green-50 text-green-600' :
                    selectedReviewItem.status === '已退回' ? 'bg-red-50 text-red-600' :
                    selectedReviewItem.status === '待补充' ? 'bg-amber-50 text-amber-600' :
                    'bg-gray-50 text-gray-600'
                  }`}>
                    {selectedReviewItem.status}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><span className="text-gray-500">内容类型：</span><span className="text-gray-700">{selectedReviewItem.type}</span></div>
                  <div><span className="text-gray-500">提交团队：</span><span className="text-gray-700">{selectedReviewItem.team}</span></div>
                  <div><span className="text-gray-500">提交人：</span><span className="text-gray-700">{selectedReviewItem.submitter}</span></div>
                  <div><span className="text-gray-500">提交时间：</span><span className="text-gray-700">{selectedReviewItem.submitTime}</span></div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-700 mb-2">内容预览</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 whitespace-pre-wrap">{selectedReviewItem.preview}</p>
                </div>
              </div>

              {selectedReviewItem.status === '已退回' && (
                <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                  <h4 className="font-medium text-red-800 mb-2">审核意见</h4>
                  <p className="text-sm text-red-700">内容专业性不足，需要进一步修改...</p>
                </div>
              )}

              {selectedReviewItem.status === '待补充' && (
                <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                  <h4 className="font-medium text-amber-800 mb-2">补充说明</h4>
                  <p className="text-sm text-amber-700">请补充具体的案例说明和数据支持...</p>
                </div>
              )}

              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <h4 className="font-medium text-blue-800 mb-2">审核流程状态</h4>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${selectedReviewItem.status !== '已退回' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <span className="text-blue-700">提交</span>
                  </div>
                  <div className="flex-1 h-0.5 bg-blue-200"></div>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${
                      ['审核中', '已通过'].includes(selectedReviewItem.status) ? 'bg-green-500' : 'bg-gray-300'
                    }`}></div>
                    <span className="text-blue-700">审核中</span>
                  </div>
                  <div className="flex-1 h-0.5 bg-blue-200"></div>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${selectedReviewItem.status === '已通过' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <span className="text-blue-700">完成</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => { setShowReviewDetail(false); showSuccess('可前往宣讲支持模块查看已通过内容'); }}
                  className="flex-1 py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
                >
                  查看宣讲支持
                </button>
                <button
                  onClick={() => setShowReviewDetail(false)}
                  className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200"
                >
                  返回列表
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {renderReviewSubmitModal()}
      {renderReviewFlowModal()}
      {renderReviewDetailModal()}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">专业审核</h1>
          <p className="text-gray-500 mt-1">内容提交后进入专业审核流程，审核通过后方可使用</p>
        </div>
        <button
          onClick={() => setShowReviewSubmit(true)}
          className="px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors"
        >
          新增提交
        </button>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex gap-2 mb-4">
          {[
            { key: 'pending' as const, label: '全部待审', count: reviewItems.filter(i => ['待审核', '审核中', '待补充'].includes(i.status)).length },
            { key: 'teacher' as const, label: '交老师审核', count: reviewItems.filter(i => i.flow === 'teacher').length },
            { key: 'hospital' as const, label: '交医院审核', count: reviewItems.filter(i => i.flow === 'hospital').length },
            { key: 'approved' as const, label: '已通过', count: reviewItems.filter(i => i.status === '已通过').length },
            { key: 'rejected' as const, label: '已退回', count: reviewItems.filter(i => ['已退回'].includes(i.status)).length }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setReviewTab(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                reviewTab === tab.key ? 'bg-teal-100 text-teal-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-semibold text-gray-800 mb-4">审核工作台</h2>
        <div className="space-y-4">
          {reviewItems
            .filter(item => {
              if (reviewTab === 'pending') return ['待审核', '审核中', '待补充'].includes(item.status);
              if (reviewTab === 'teacher') return item.flow === 'teacher';
              if (reviewTab === 'hospital') return item.flow === 'hospital';
              if (reviewTab === 'approved') return item.status === '已通过';
              if (reviewTab === 'rejected') return item.status === '已退回';
              return true;
            })
            .map(item => (
              <div
                key={item.id}
                onClick={() => { setSelectedReviewItem(item); setShowReviewDetail(true); }}
                className="p-4 rounded-xl border border-gray-200 hover:border-teal-200 hover:bg-teal-50 cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-800">{item.title}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        item.flow === 'teacher' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {item.flow === 'teacher' ? '交老师审核' : '交医院审核'}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        item.status === '已通过' ? 'bg-green-50 text-green-600' :
                        item.status === '已退回' ? 'bg-red-50 text-red-600' :
                        item.status === '待补充' ? 'bg-amber-50 text-amber-600' :
                        'bg-gray-50 text-gray-600'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">{item.type} · {item.team} · {item.submitter} · {item.submitTime}</p>
                    <p className="text-sm text-gray-400 mt-1 truncate">{item.preview}</p>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
        <h3 className="font-semibold text-blue-800 mb-2">审核流程说明</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium text-blue-700 mb-1">交老师审核：</p>
            <p className="text-blue-600">微课程草稿、讲座提纲、培训材料、活动方案</p>
          </div>
          <div>
            <p className="font-medium text-blue-700 mb-1">交医院审核：</p>
            <p className="text-blue-600">推文草稿、海报文案、短视频脚本、宣传材料</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniversityReview;
