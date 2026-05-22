"use client";

import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { EmployeeListScreen } from './components/EmployeeListScreen';
import { EmployeeFormScreen } from './components/EmployeeFormScreen';
import { CategoryListScreen } from './components/CategoryListScreen';
import { DeviceListScreen } from './components/DeviceListScreen';
import { DeviceFormScreen } from './components/DeviceFormScreen';

interface Employee {
  id: number;
  name: string;
  age: number;
  email: string;
}

interface Category {
  id: number;
  name: string;
  icon: string;
  color: string;
}

type Screen = 'login' | 'employeeList' | 'employeeForm' | 'categoryList' | 'deviceList' | 'deviceForm';

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [editEmployee, setEditEmployee] = useState<Employee | undefined>(undefined);
  const [selectedCategory, setSelectedCategory] = useState<Category | undefined>(undefined);

  const navigate = (screen: string) => setCurrentScreen(screen as Screen);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
      <div className="flex gap-8">
        {/* Phone Frame */}
        <div className="relative">
          <div className="w-[375px] h-[812px] bg-black rounded-[3rem] p-3 shadow-2xl">
            <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
              {/* Status Bar */}
              <div className="absolute top-0 left-0 right-0 h-11 bg-white z-50 flex items-center justify-between px-6">
                <span className="text-sm font-semibold">9:41</span>
                <div className="flex gap-1 items-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                  </svg>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M17.778 8.222c-4.296-4.296-11.26-4.296-15.556 0A1 1 0 01.808 6.808c5.076-5.077 13.308-5.077 18.384 0a1 1 0 01-1.414 1.414zM14.95 11.05a7 7 0 00-9.9 0 1 1 0 01-1.414-1.414 9 9 0 0112.728 0 1 1 0 01-1.414 1.414zM12.12 13.88a3 3 0 00-4.242 0 1 1 0 01-1.415-1.415 5 5 0 017.072 0 1 1 0 01-1.415 1.415zM9 16a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                  <svg className="w-4 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 2a2 2 0 00-2 2v14l3.5-2 3.5 2 3.5-2 3.5 2V4a2 2 0 00-2-2H5z" />
                  </svg>
                </div>
              </div>

              {/* Screen Content */}
              <div className="h-full pt-11 pb-8">
                {currentScreen === 'login' && <LoginScreen onLogin={() => setCurrentScreen('employeeList')} />}
                {currentScreen === 'employeeList' && (
                  <EmployeeListScreen
                    onAdd={() => { setEditEmployee(undefined); setCurrentScreen('employeeForm'); }}
                    onEdit={(emp) => { setEditEmployee(emp); setCurrentScreen('employeeForm'); }}
                    onNavigate={navigate}
                  />
                )}
                {currentScreen === 'employeeForm' && (
                  <EmployeeFormScreen
                    employee={editEmployee}
                    onBack={() => setCurrentScreen('employeeList')}
                  />
                )}
                {currentScreen === 'categoryList' && (
                  <CategoryListScreen
                    onViewDevices={(cat) => { setSelectedCategory(cat); setCurrentScreen('deviceList'); }}
                    onNavigate={navigate}
                  />
                )}
                {currentScreen === 'deviceList' && selectedCategory && (
                  <DeviceListScreen
                    category={selectedCategory}
                    onAdd={() => setCurrentScreen('deviceForm')}
                    onBack={() => setCurrentScreen('categoryList')}
                  />
                )}
                {currentScreen === 'deviceForm' && (
                  <DeviceFormScreen
                    onBack={() => setCurrentScreen('deviceList')}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Controls Panel */}
        <div className="w-80 bg-white rounded-2xl p-6 shadow-xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">移动办公助手</h2>

          <div className="space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-gray-600 mb-2">身份验证</h3>
              <button
                onClick={() => setCurrentScreen('login')}
                className={`w-full px-4 py-3 rounded-lg text-left transition-all ${
                  currentScreen === 'login'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                登录界面
              </button>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600 mb-2">用户管理</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setCurrentScreen('employeeList')}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-all ${
                    currentScreen === 'employeeList'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  员工列表
                </button>
                <button
                  onClick={() => { setEditEmployee(undefined); setCurrentScreen('employeeForm'); }}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-all ${
                    currentScreen === 'employeeForm' && !editEmployee
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  添加员工
                </button>
                <button
                  onClick={() => {
                    setEditEmployee({ id: 0, name: '示例用户', age: 25, email: 'user@example.com' });
                    setCurrentScreen('employeeForm');
                  }}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-all ${
                    currentScreen === 'employeeForm' && editEmployee
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  编辑员工
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600 mb-2">设备管理</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setCurrentScreen('categoryList')}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-all ${
                    currentScreen === 'categoryList'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  设备分类
                </button>
                <button
                  onClick={() => {
                    setSelectedCategory({ id: 1, name: 'IT设备', icon: '💻', color: 'from-blue-400 to-blue-600' });
                    setCurrentScreen('deviceList');
                  }}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-all ${
                    currentScreen === 'deviceList'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  设备列表
                </button>
                <button
                  onClick={() => setCurrentScreen('deviceForm')}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-all ${
                    currentScreen === 'deviceForm'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  添加设备
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-600 mb-3">设计说明</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>企业级专业设计风格</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>清晰的信息层级结构</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>完整的CRUD操作流程</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>移动端优化的交互设计</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
