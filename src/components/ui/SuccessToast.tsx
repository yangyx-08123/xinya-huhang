import { CheckCircle, X } from 'lucide-react';

interface SuccessToastProps {
  message: string;
  onClose: () => void;
}

const SuccessToast = ({ message, onClose }: SuccessToastProps) => (
  <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg flex items-center space-x-2 z-50">
    <CheckCircle size={16} />
    <span>{message}</span>
    <button onClick={onClose} className="ml-2 text-white hover:opacity-80">
      <X size={16} />
    </button>
  </div>
);

export default SuccessToast;
