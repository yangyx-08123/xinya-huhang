import { useState } from 'react';
import { Phone, X, Plus } from 'lucide-react';
import { familyContactRecords } from '../../data/community';
import type { FamilyContactRecord } from '../../data/community';

interface CommunityFamilyContactProps {
  showSuccess: (message: string) => void;
}

const CommunityFamilyContact = ({ showSuccess }: CommunityFamilyContactProps) => {
  const [selectedRecord, setSelectedRecord] = useState<FamilyContactRecord | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    studentName: '',
    contactMethod: '电话' as '电话' | '线上' | '社区面谈',
    parentMainConcern: '',
    parentWillingness: '',
    familyStress: '',
    nextContactDate: '',
  });

  const openCreateModal = () => {
    setForm({ studentName: '', contactMethod: '电话', parentMainConcern: '', parentWillingness: '', familyStress: '', nextContactDate: '' });
    setShowModal(true);
  };

  const submitRecord = () => {
    showSuccess(`联系记录已创建: ${form.studentName}`);
    setShowModal(false);
  };

  const contactMethodLabel = (method: string) => {
    const map: Record<string, string> = { '电话': '电话', '线上': '线上', '社区面谈': '社区面谈' };
    return map[method] || method;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">家庭联系与支持</h1>
          <p className="text-gray-500 mt-1">管理家庭联系记录，提供持续支持</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600"
        >
          <Plus size={16} />
          新建联系记录
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left text-gray-500">
              <th className="px-4 py-3">学生姓名</th>
              <th className="px-4 py-3">联系日期</th>
              <th className="px-4 py-3">方式</th>
              <th className="px-4 py-3">是否联系成功</th>
              <th className="px-4 py-3">家长主要困惑</th>
              <th className="px-4 py-3">家长意愿</th>
              <th className="px-4 py-3">下次联系日期</th>
            </tr>
          </thead>
          <tbody>
            {familyContactRecords.map((record) => (
              <tr
                key={record.id}
                className="border-b hover:bg-gray-50 cursor-pointer"
                onClick={() => setSelectedRecord(record)}
              >
                <td className="px-4 py-3 font-medium">{record.studentName}</td>
                <td className="px-4 py-3">{record.contactDate}</td>
                <td className="px-4 py-3">{contactMethodLabel(record.contactMethod)}</td>
                <td className="px-4 py-3">
                  {record.contacted ? (
                    <span className="px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-800">是</span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full text-xs bg-red-100 text-red-800">否</span>
                  )}
                </td>
                <td className="px-4 py-3 max-w-[200px] truncate">{record.parentMainConcern || '-'}</td>
                <td className="px-4 py-3 max-w-[200px] truncate">{record.parentWillingness || '-'}</td>
                <td className="px-4 py-3">{record.nextContactDate || '-'}</td>
              </tr>
            ))}
            {familyContactRecords.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-400">
                  暂无家庭联系记录
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedRecord && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <Phone size={18} className="text-primary" />
                {selectedRecord.studentName} - 联系详情
              </h3>
              <button onClick={() => setSelectedRecord(null)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-gray-500">联系日期: </span>
                  <span className="text-gray-800">{selectedRecord.contactDate}</span>
                </div>
                <div>
                  <span className="text-gray-500">联系方式: </span>
                  <span className="text-gray-800">{contactMethodLabel(selectedRecord.contactMethod)}</span>
                </div>
                <div>
                  <span className="text-gray-500">是否联系成功: </span>
                  <span className="text-gray-800">{selectedRecord.contacted ? '是' : '否'}</span>
                </div>
                <div>
                  <span className="text-gray-500">下次联系: </span>
                  <span className="text-gray-800">{selectedRecord.nextContactDate || '待定'}</span>
                </div>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">家长主要困惑: </span>
                <p className="text-gray-800 bg-gray-50 p-3 rounded">{selectedRecord.parentMainConcern || '暂无'}</p>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">家长意愿: </span>
                <p className="text-gray-800 bg-gray-50 p-3 rounded">{selectedRecord.parentWillingness || '暂无'}</p>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">家庭压力: </span>
                <p className="text-gray-800 bg-gray-50 p-3 rounded">{selectedRecord.familyStress || '暂无'}</p>
              </div>
              <div className="flex gap-4">
                <div>
                  <span className="text-gray-500">需要家长课程: </span>
                  <span className="text-gray-800">{selectedRecord.needsParentingCourse ? '是' : '否'}</span>
                </div>
                <div>
                  <span className="text-gray-500">需要活动资源: </span>
                  <span className="text-gray-800">{selectedRecord.needsActivityResource ? '是' : '否'}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-100"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <Plus size={18} className="text-primary" />
                新建联系记录
              </h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">学生姓名</label>
                <input
                  type="text"
                  value={form.studentName}
                  onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="输入学生姓名"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">联系方式</label>
                <select
                  value={form.contactMethod}
                  onChange={(e) => setForm({ ...form, contactMethod: e.target.value as '电话' | '线上' | '社区面谈' })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                >
                  <option value="电话">电话</option>
                  <option value="线上">线上</option>
                  <option value="社区面谈">社区面谈</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">家长主要困惑</label>
                <textarea
                  value={form.parentMainConcern}
                  onChange={(e) => setForm({ ...form, parentMainConcern: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  rows={2}
                  placeholder="家长的困惑..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">家长意愿</label>
                <textarea
                  value={form.parentWillingness}
                  onChange={(e) => setForm({ ...form, parentWillingness: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  rows={2}
                  placeholder="家长配合意愿..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">家庭压力</label>
                <input
                  type="text"
                  value={form.familyStress}
                  onChange={(e) => setForm({ ...form, familyStress: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="家庭压力情况..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">下次联系日期</label>
                <input
                  type="date"
                  value={form.nextContactDate}
                  onChange={(e) => setForm({ ...form, nextContactDate: e.target.value })}
                  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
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
                onClick={submitRecord}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-green-600"
              >
                提交记录
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityFamilyContact;
