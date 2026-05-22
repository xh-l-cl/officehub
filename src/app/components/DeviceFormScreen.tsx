import { useState, useEffect } from 'react';

interface Category {
  id: number;
  name: string;
  icon: string;
}

interface DeviceFormScreenProps {
  onBack: () => void;
}

export function DeviceFormScreen({ onBack }: DeviceFormScreenProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    model: '',
    categoryId: '',
  });

  const [errors, setErrors] = useState({
    name: '',
    categoryId: '',
  });

  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  const selectedCategory = categories.find(cat => cat.id.toString() === formData.categoryId);

  const validateForm = () => {
    const newErrors = { name: '', categoryId: '' };

    if (!formData.name) {
      newErrors.name = '设备名称不能为空';
    }

    if (!formData.categoryId) {
      newErrors.categoryId = '请选择所属分类';
    }

    setErrors(newErrors);
    return !newErrors.name && !newErrors.categoryId;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setSubmitting(true);
    await fetch('/api/devices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.name,
        model: formData.model,
        categoryId: parseInt(formData.categoryId),
      }),
    });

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
        <h1 className="text-xl font-bold text-gray-900">添加设备</h1>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5">
        {/* Device Name Field */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            设备名称 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="请输入设备名称"
            className={`w-full h-12 px-4 bg-white border ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          />
          {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
        </div>

        {/* Model Field */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            设备型号 <span className="text-gray-400 text-xs">(可选)</span>
          </label>
          <input
            type="text"
            value={formData.model}
            onChange={(e) => setFormData({ ...formData, model: e.target.value })}
            placeholder="请输入设备型号"
            className="w-full h-12 px-4 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-1">例如：ThinkPad X1 Carbon Gen 10</p>
        </div>

        {/* Category Picker */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">
            所属分类 <span className="text-red-500">*</span>
          </label>
          <button
            onClick={() => setShowCategoryPicker(true)}
            className={`w-full h-12 px-4 bg-white border ${
              errors.categoryId ? 'border-red-500' : 'border-gray-300'
            } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left flex items-center justify-between`}
          >
            {selectedCategory ? (
              <span className="flex items-center gap-2 text-gray-900">
                <span>{selectedCategory.icon}</span>
                <span>{selectedCategory.name}</span>
              </span>
            ) : (
              <span className="text-gray-400">请选择所属分类</span>
            )}
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {errors.categoryId && <p className="text-sm text-red-500 mt-1">{errors.categoryId}</p>}
        </div>

        {/* Example Card */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4">
          <h4 className="text-sm font-semibold text-blue-900 mb-3 flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            填写示例
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <span className="text-blue-600 font-medium min-w-[70px]">设备名称:</span>
              <span className="text-gray-700">ThinkPad X1 Carbon</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-600 font-medium min-w-[70px]">设备型号:</span>
              <span className="text-gray-700">Gen 10</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-600 font-medium min-w-[70px]">所属分类:</span>
              <span className="text-gray-700">💻 IT设备</span>
            </div>
          </div>
        </div>

        {/* Info Note */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex gap-3">
            <svg className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <p className="text-sm text-yellow-800 font-medium mb-1">重要提示</p>
              <p className="text-xs text-yellow-700">添加设备前，请确保所选分类已存在。如需新增分类，请先在分类管理中创建。</p>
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
          {submitting ? '提交中...' : '添加设备'}
        </button>
      </div>

      {/* Category Picker Modal */}
      {showCategoryPicker && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end z-50">
          <div className="bg-white rounded-t-3xl w-full p-6 max-h-[70%] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">选择分类</h3>
              <button
                onClick={() => setShowCategoryPicker(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setFormData({ ...formData, categoryId: cat.id.toString() });
                    setShowCategoryPicker(false);
                    setErrors({ ...errors, categoryId: '' });
                  }}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                    formData.categoryId === cat.id.toString()
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{cat.icon}</span>
                    <span className="text-base font-semibold text-gray-900">{cat.name}</span>
                    {formData.categoryId === cat.id.toString() && (
                      <svg className="w-5 h-5 text-blue-600 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccess && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-6 flex flex-col items-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-lg font-semibold text-gray-900">添加成功</p>
          </div>
        </div>
      )}
    </div>
  );
}
