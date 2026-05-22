import { useState } from 'react';

interface Employee {
  id: number;
  name: string;
  age: number;
  email: string;
}

interface EmployeeFormScreenProps {
  employee?: Employee;
  onBack: () => void;
}

export function EmployeeFormScreen({ employee, onBack }: EmployeeFormScreenProps) {
  const isEdit = !!employee;
  const [formData, setFormData] = useState({
    name: employee?.name || '',
    age: employee?.age?.toString() || '',
    email: employee?.email || '',
  });

  const [errors, setErrors] = useState({
    name: '',
    age: '',
    email: '',
  });

  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = { name: '', age: '', email: '' };

    if (!formData.name) {
      newErrors.name = '姓名不能为空';
    } else if (formData.name.length > 20) {
      newErrors.name = '姓名不能超过20个字符';
    }

    const age = parseInt(formData.age);
    if (!formData.age) {
      newErrors.age = '年龄不能为空';
    } else if (isNaN(age) || age < 18 || age > 60) {
      newErrors.age = '年龄必须在18-60之间';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = '邮箱不能为空';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = '邮箱格式不正确';
    }

    setErrors(newErrors);
    return !newErrors.name && !newErrors.age && !newErrors.email;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setSubmitting(true);
    const body = { name: formData.name, age: parseInt(formData.age), email: formData.email };

    if (isEdit) {
      await fetch(`/api/employees/${employee!.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    } else {
      await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    }

    setSubmitting(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      onBack();
    }, 1500);
  };

  return (
    <div className="h-full bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-3 shadow-sm flex items-center gap-3">
        <button onClick={onBack} className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-900">{isEdit ? '编辑员工' : '添加员工'}</h1>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5">
        {/* Name Field */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            姓名 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="请输入姓名（1-20字符）"
            className={`w-full h-12 px-4 bg-white border ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          />
          {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
          <p className="text-xs text-gray-500 mt-1">{formData.name.length}/20</p>
        </div>

        {/* Age Field */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            年龄 <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            placeholder="请输入年龄（18-60）"
            className={`w-full h-12 px-4 bg-white border ${
              errors.age ? 'border-red-500' : 'border-gray-300'
            } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          />
          {errors.age && <p className="text-sm text-red-500 mt-1">{errors.age}</p>}
          <p className="text-xs text-gray-500 mt-1">年龄范围：18-60岁</p>
        </div>

        {/* Email Field */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            邮箱 <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="请输入邮箱地址"
            className={`w-full h-12 px-4 bg-white border ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          />
          {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
          <p className="text-xs text-gray-500 mt-1">例如：example@company.com</p>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex gap-3">
            <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-blue-900 mb-1">数据校验说明</h4>
              <ul className="text-xs text-blue-700 space-y-1">
                <li>• 所有字段均为必填项</li>
                <li>• 姓名长度限制1-20个字符</li>
                <li>• 年龄必须在18-60之间</li>
                <li>• 邮箱格式需符合规范</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="bg-white border-t border-gray-200 px-4 py-4">
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-all active:scale-[0.98] disabled:opacity-60"
        >
          {submitting ? '提交中...' : isEdit ? '保存修改' : '添加员工'}
        </button>
      </div>

      {/* Success Toast */}
      {showSuccess && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-6 flex flex-col items-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-lg font-semibold text-gray-900">{isEdit ? '修改成功' : '添加成功'}</p>
          </div>
        </div>
      )}
    </div>
  );
}
