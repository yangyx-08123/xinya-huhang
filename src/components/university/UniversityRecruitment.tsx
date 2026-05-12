import React, { useState } from 'react';
import { CheckCircle, X, FileCheck } from 'lucide-react';

interface UniversityRecruitmentProps {
  showSuccess: (message: string) => void;
  onEnrollmentComplete: () => void;
  onTestPass: () => void;
}

const UniversityRecruitment: React.FC<UniversityRecruitmentProps> = ({ showSuccess, onEnrollmentComplete, onTestPass }) => {
  const [showSignupForm, setShowSignupForm] = useState(false);
  const [signupStep, setSignupStep] = useState(0);
  const [showTest, setShowTest] = useState(false);
  const [testAnswers, setTestAnswers] = useState<number[]>([]);
  const [showClaimTask, setShowClaimTask] = useState(false);
  const [showUploadResult, setShowUploadResult] = useState(false);

  const renderSignupForm = () => {
    if (!showSignupForm) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">志愿者报名</h3>
            <button onClick={() => setShowSignupForm(false)} className="p-1 hover:bg-gray-100 rounded">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {signupStep === 0 && (
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">一、报名须知</h2>
                <div className="bg-gray-50 rounded-lg p-4 mb-4 text-sm text-gray-600 space-y-2">
                  <p>1. 本平台仅提供辅助性志愿服务，不涉及任何诊疗活动</p>
                  <p>2. 志愿者需严格遵守保密协议，不得泄露服务对象隐私</p>
                  <p>3. 参与活动需按时签到，认真完成分配的任务</p>
                  <p>4. 积极参加培训学习，提升专业服务能力</p>
                  <p>5. 服务过程中遇到问题及时向负责人员反馈</p>
                </div>
                <label className="flex items-center gap-2 mb-4">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-sm text-gray-700">我已阅读并同意以上须知</span>
                </label>
                <button
                  onClick={() => setSignupStep(1)}
                  className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
                >
                  下一步
                </button>
              </div>
            )}
            {signupStep === 1 && (
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">二、伦理与保密承诺</h2>
                <div className="bg-red-50 rounded-lg p-4 mb-4 text-sm text-red-700 space-y-2">
                  <p className="font-medium">保密义务：</p>
                  <p>1. 不得记录、传播服务对象的个人隐私信息</p>
                  <p>2. 不得对服务对象进行录音、录像、拍照</p>
                  <p>3. 不得在非工作场合讨论服务对象情况</p>
                  <p>4. 不得将工作资料带离工作场所</p>
                </div>
                <label className="flex items-center gap-2 mb-4">
                  <input type="checkbox" className="w-4 h-4 text-teal-600 rounded" />
                  <span className="text-sm text-gray-700">我承诺遵守伦理规范和保密要求</span>
                </label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setSignupStep(0)}
                    className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                  >
                    上一步
                  </button>
                  <button
                    onClick={() => { setShowSignupForm(false); onEnrollmentComplete(); showSuccess('报名成功！请开始培训课程'); }}
                    className="flex-1 py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
                  >
                    完成报名
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderTest = () => {
    if (!showTest) return null;
    const questions = [
      { id: 1, question: '志愿者的主要职责是什么？', options: ['诊疗服务', '辅助支持', '独立决策', '心理评估'], correct: 1 },
      { id: 2, question: '遇到危机情况应如何处理？', options: ['自行处理', '立即上报', '忽略继续', '离开现场'], correct: 1 },
      { id: 3, question: '以下哪项是允许的行为？', options: ['记录隐私', '转发科普', '传播信息', '拍照记录'], correct: 1 }
    ];
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-800">入门测试</h3>
            <p className="text-sm text-gray-500 mt-1">共{questions.length}题，60分及格</p>
          </div>
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {questions.map((q, qIdx) => (
              <div key={q.id} className="mb-6">
                <p className="font-medium text-gray-800 mb-3">{qIdx + 1}. {q.question}</p>
                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => (
                    <label key={oIdx} className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 cursor-pointer">
                      <input
                        type="radio"
                        name={`q${q.id}`}
                        checked={testAnswers[qIdx] === oIdx}
                        onChange={() => { const newAnswers = [...testAnswers]; newAnswers[qIdx] = oIdx; setTestAnswers(newAnswers); }}
                        className="w-4 h-4 text-teal-600"
                      />
                      <span className="text-sm text-gray-700">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => { setShowTest(false); onTestPass(); showSuccess('恭喜！测试通过，获得任务参与资格！'); }}
              className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700"
            >
              提交测试
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderClaimTask = () => {
    if (!showClaimTask) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-lg p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-teal-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">任务领取成功</h3>
            <p className="text-gray-500">您已成功领取科普宣讲任务，现在可以开始执行</p>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => {
                setShowClaimTask(false);
                setShowUploadResult(true);
              }}
              className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors"
            >
              开始执行任务
            </button>
            <button
              onClick={() => setShowClaimTask(false)}
              className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              稍后执行
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderUploadResult = () => {
    if (!showUploadResult) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl w-full max-w-lg max-h-[80vh] overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">任务执行与提交</h3>
            <button onClick={() => setShowUploadResult(false)} className="p-1 hover:bg-gray-100 rounded">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-gray-800 mb-3">任务执行情况</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">任务进度</span>
                        <span className="text-teal-600 font-medium">100%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div><span className="text-gray-500">执行时长：</span><span className="text-gray-700">4小时</span></div>
                      <div><span className="text-gray-500">完成时间：</span><span className="text-gray-700">2025-01-20</span></div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-800 mb-3">提交任务成果</h4>
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm text-blue-700 mb-3">请上传任务执行的相关证明材料，如照片、记录等</p>
                  <div className="border-2 border-dashed border-blue-200 rounded-lg p-6 text-center">
                    <FileCheck size={40} className="text-blue-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500 mb-2">点击或拖拽文件到此处上传</p>
                    <p className="text-xs text-gray-400">支持 JPG、PNG、PDF 格式，最大 10MB</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-800 mb-3">任务反馈</h4>
                <textarea
                  className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
                  rows={4}
                  placeholder="请输入任务执行过程中的感受、遇到的问题或建议..."
                ></textarea>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => {
                setShowUploadResult(false);
                showSuccess('任务提交成功！积分已发放到您的账户');
              }}
              className="w-full py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors"
            >
              提交任务
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {renderSignupForm()}
      {renderTest()}
      {renderClaimTask()}
      {renderUploadResult()}
    </>
  );
};

export type { UniversityRecruitmentProps };
export default UniversityRecruitment;
