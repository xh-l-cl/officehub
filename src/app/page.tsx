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
    <div className="min-h-[100dvh] bg-gradient-to-br from-blue-50 to-indigo-100 md:flex md:items-center md:justify-center">
      <div className="w-full h-[100dvh] flex flex-col md:h-auto md:min-h-0 md:max-w-md md:mx-auto md:border-x md:shadow-2xl bg-white overflow-hidden">
        {/* Screen Content */}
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
  );
}
