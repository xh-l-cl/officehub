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
    </div>
  );
}
