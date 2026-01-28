import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  User, 
  Users, 
  Shield, 
  Plus, 
  LogOut, 
  Settings,
  CreditCard,
  FileText
} from 'lucide-react';
import { TravelRequestWizard } from './TravelRequestWizard';
import { EmployeeDashboard } from './EmployeeDashboard';
import { ManagerDashboard } from './ManagerDashboard';
import { AdminDashboard } from './AdminDashboard';
import { FinanceDashboard } from './FinanceDashboard';
import { mockTravelRequests } from './mockData';

type UserRole = 'employee' | 'manager' | 'admin' | 'finance';

interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  avatar?: string;
}

const mockUsers: Record<UserRole, MockUser> = {
  employee: {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    role: 'employee',
    department: 'Marketing'
  },
  manager: {
    id: 'mgr_001', 
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    role: 'manager',
    department: 'Engineering'
  },
  admin: {
    id: 'adm_001',
    name: 'Jessica Rodriguez',
    email: 'jessica.rodriguez@company.com', 
    role: 'admin',
    department: 'Travel Management'
  },
  finance: {
    id: 'fin_001',
    name: 'David Kumar',
    email: 'david.kumar@company.com',
    role: 'finance', 
    department: 'Finance'
  }
};

export function Dashboard() {
  const [currentUser, setCurrentUser] = useState<MockUser>(mockUsers.employee);
  const [showNewRequest, setShowNewRequest] = useState(false);

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'manager':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'finance':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return <Shield className="w-4 h-4" />;
      case 'manager':
        return <Users className="w-4 h-4" />;
      case 'finance':
        return <CreditCard className="w-4 h-4" />;
      default:
        return <User className="w-4 h-4" />;
    }
  };

  const getRoleDisplayName = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return 'Admin/FM';
      case 'manager':
        return 'Manager';
      case 'finance':
        return 'Finance';
      default:
        return 'Employee';
    }
  };

  const userRequests = mockTravelRequests.filter(req => 
    req.employeeName.toLowerCase().includes(currentUser.name.toLowerCase())
  );

  const getQuickStats = () => {
    switch (currentUser.role) {
      case 'manager':
        return {
          primary: mockTravelRequests.filter(req => req.status === 'pending-manager').length,
          primaryLabel: 'Pending Approval'
        };
      case 'admin':
        return {
          primary: mockTravelRequests.filter(req => req.status === 'approved').length,
          primaryLabel: 'Ready for Booking'
        };
      case 'finance':
        return {
          primary: mockTravelRequests.filter(req => req.travelType === 'international').length,
          primaryLabel: 'International Requests'
        };
      default:
        return {
          primary: userRequests.length,
          primaryLabel: 'My Requests'
        };
    }
  };

  const stats = getQuickStats();

  if (showNewRequest) {
    return (
      <TravelRequestWizard 
        onComplete={() => setShowNewRequest(false)}
        onCancel={() => setShowNewRequest(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#003366] rounded-full flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-[#003366]">Travel Request System</h1>
                <p className="text-sm text-gray-600">Corporate Travel Management</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Role Switcher */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">View as:</span>
              {Object.entries(mockUsers).map(([role, user]) => (
                <Button
                  key={role}
                  variant={currentUser.role === role ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCurrentUser(user)}
                  className={
                    currentUser.role === role 
                      ? 'bg-[#003366] hover:bg-[#004080]' 
                      : 'border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white'
                  }
                >
                  {getRoleIcon(role as UserRole)}
                  <span className="ml-1">{getRoleDisplayName(role as UserRole)}</span>
                </Button>
              ))}
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3 pl-4 border-l">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                <Badge className={`text-xs ${getRoleBadgeColor(currentUser.role)}`}>
                  {getRoleIcon(currentUser.role)}
                  <span className="ml-1">{getRoleDisplayName(currentUser.role)}</span>
                </Badge>
              </div>
              <div className="w-8 h-8 bg-[#007BFF] rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {currentUser.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        {/* Quick Stats */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-[#003366] mb-1">
              Welcome back, {currentUser.name.split(' ')[0]}!
            </h2>
            <p className="text-gray-600">
              {currentUser.department} • {currentUser.email}
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#003366]">{stats.primary}</div>
              <div className="text-sm text-gray-600">{stats.primaryLabel}</div>
            </div>
            
            {currentUser.role === 'employee' && (
              <Button 
                onClick={() => setShowNewRequest(true)}
                className="bg-[#007BFF] hover:bg-blue-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Travel Request
              </Button>
            )}
          </div>
        </div>

        {/* Role-based Dashboard Content */}
        {currentUser.role === 'employee' && <EmployeeDashboard currentUser={currentUser} />}
        {currentUser.role === 'manager' && <ManagerDashboard currentUser={currentUser} />}
        {currentUser.role === 'admin' && <AdminDashboard currentUser={currentUser} />}
        {currentUser.role === 'finance' && <FinanceDashboard />}
      </div>
    </div>
  );
}