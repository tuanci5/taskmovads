/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Users,
  Target,
  MessageSquare,
  TrendingUp,
  CheckCircle2,
  BarChart3,
  ShieldCheck,
  Zap,
  Search,
  Megaphone,
  ChevronDown,
  Info,
  HeartHandshake,
  Wifi,
  ShoppingCart,
  RefreshCcw,
  Clock,
  Smartphone,
  Headphones,
  LayoutDashboard,
  UserCog,
  Wallet,
  Menu,
  X,
  FileText,
  Briefcase,
  Award,
  DollarSign,
  PieChart,
  AlertCircle,
  Cpu,
  GraduationCap,
  ShieldAlert,
  BookOpen,
  Star,
  Sparkles,
  Calendar,
  Rocket,
  ArrowLeft,
  ArrowUp,
  Filter,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { JobDescription, Role, ProcessStep } from './types';
import { JD_DATA, ROLES } from './data/hrData';
import { PROCESS_STEPS, DEPARTMENTS } from './data/modelData';
import LoginPage from './components/LoginPage';
import { InterviewTab } from './components/InterviewTab';
import { ProductsTab } from './components/ProductsTab';
import { RecruitmentPlanTab } from './components/RecruitmentPlanTab';
import { UserManagementTab } from './components/UserManagementTab';
import { TaskManagementTab } from './components/TaskManagementTab';
import { AccountManagementTab } from './components/AccountManagementTab';



const GOOGLE_CLIENT_ID = '637002508826-b7jmlrenhbagrh6rjp4m4uq8n210fq9a.apps.googleusercontent.com';

const ModelTab = () => {
  const [activeRole, setActiveRole] = useState('head');
  const selectedRoleData = ROLES.find(r => r.id === activeRole) || ROLES[0];

  return (
    <div className="max-w-6xl mx-auto">
      <Header />
      <OrgChart activeRole={activeRole} setActiveRole={setActiveRole} />
      <AnimatePresence mode="wait">
        <RoleDetailPanel role={selectedRoleData} />
      </AnimatePresence>
      <WhySection />
      <ProcessSection />
      <ValueSection />
    </div>
  );
};

// --- Main App ---

type TabType = 'model' | 'hr' | 'products' | 'users' | 'tasks' | 'accounts';

// --- Components ---

const Header = () => (
  <header className="mb-12 text-center">
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-center gap-2 mb-4">
        <Wifi className="w-6 h-6 text-blue-600" />
        <span className="px-3 py-1 text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-100 rounded-full">
          Dịch vụ Viễn thông tại Nhật
        </span>
      </div>
      <h1 id="main-title" className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        Phòng Kinh doanh – Marketing – CSKH
      </h1>
      <p className="max-w-3xl mx-auto mt-4 text-lg text-slate-600">
        Mô hình quản trị vòng đời khách hàng chuyên biệt cho <span className="font-bold text-blue-600">SIM Data & Pocket WiFi</span>.
        Tối ưu hóa từ lúc tìm khách đến khi gia hạn và giới thiệu.
      </p>
    </motion.div>
  </header>
);

const OrgChart = ({ activeRole, setActiveRole }: { activeRole: string, setActiveRole: (id: string) => void }) => (
  <section className="relative py-12 mb-16 overflow-hidden bg-white border rounded-3xl border-slate-200 shadow-sm">
    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', size: '20px 20px' }} />

    <div className="relative z-10 flex flex-col items-center">
      {/* Head of Dept */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setActiveRole('head')}
        className={`relative p-6 text-white rounded-2xl shadow-xl transition-all duration-300 ${activeRole === 'head' ? 'ring-4 ring-blue-200' : ''} ${ROLES[0].color}`}
      >
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-8 h-8" />
          <div className="text-left">
            <p className="text-xs font-medium opacity-80">Quản trị Doanh thu & Vòng đời</p>
            <h3 className="text-lg font-bold">Trưởng phòng Kinh doanh – Marketing – CSKH</h3>
          </div>
        </div>
      </motion.button>

      {/* Vertical Line */}
      <div className="w-px h-12 bg-slate-200" />

      {/* Horizontal Connector */}
      <div className="relative w-full max-w-5xl px-4">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] h-px bg-slate-200" />

        <div className="grid grid-cols-1 gap-6 pt-12 md:grid-cols-3">
          {ROLES.slice(1).map((role, idx) => (
            <div key={role.id} className="relative flex flex-col items-center">
              {/* Vertical Connector to Horizontal Line */}
              <div className="absolute top-[-48px] w-px h-12 bg-slate-200" />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveRole(role.id)}
                className={`w-full p-5 rounded-2xl border-2 transition-all duration-300 text-left group ${activeRole === role.id
                  ? `border-transparent text-white shadow-lg ${role.color}`
                  : 'border-slate-100 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2 rounded-lg ${activeRole === role.id ? 'bg-white/20' : 'bg-white shadow-sm'}`}>
                    {React.cloneElement(role.icon as React.ReactElement, {
                      className: `w-5 h-5 ${activeRole === role.id ? 'text-white' : 'text-slate-600'}`
                    })}
                  </div>
                  <h4 className="font-bold leading-tight">{role.title}</h4>
                </div>
                <p className={`text-xs line-clamp-2 ${activeRole === role.id ? 'text-white/80' : 'text-slate-500'}`}>
                  {role.description}
                </p>
              </motion.button>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const RoleDetailPanel = ({ role }: { role: Role }) => (
  <motion.div
    key={role.id}
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    className="grid grid-cols-1 gap-8 lg:grid-cols-2 mb-16"
  >
    <div className="p-8 bg-white border rounded-3xl border-slate-200 shadow-sm">
      <div className="flex items-center gap-4 mb-6">
        <div className={`p-3 text-white rounded-xl ${role.color}`}>
          {role.icon}
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">{role.title}</h3>
          <p className="text-slate-500">{role.description}</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="flex items-center gap-2 mb-3 font-semibold text-slate-800">
            <Zap className="w-4 h-4 text-amber-500" />
            Nhiệm vụ trọng tâm
          </h4>
          <ul className="space-y-2">
            {role.tasks.map((task, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-600">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>

        {role.focusArea && (
          <div className="pt-4 border-t border-slate-100">
            <h4 className="flex items-center gap-2 mb-2 font-semibold text-slate-800">
              <Target className="w-4 h-4 text-blue-500" />
              Trọng tâm:
            </h4>
            <p className="text-slate-600 text-sm italic">{role.focusArea}</p>
          </div>
        )}
      </div>
    </div>

    <div className="p-8 bg-slate-900 rounded-3xl shadow-xl text-white">
      <h4 className="flex items-center gap-2 mb-6 text-lg font-bold">
        <BarChart3 className="w-5 h-5 text-blue-400" />
        Chỉ số đo lường (KPIs)
      </h4>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {role.kpis.map((kpi, i) => (
          <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-sm text-slate-400">{kpi.label}</p>
            <p className="text-xl font-bold text-blue-400">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20">
        <div className="flex gap-3">
          <Info className="w-5 h-5 text-blue-400 shrink-0" />
          <div>
            <p className="font-bold text-blue-100 mb-1">Tư duy ngành Viễn thông</p>
            <p className="text-sm text-blue-200/80 italic">
              "Bán SIM/WiFi không chỉ là bán sản phẩm, mà là bán giải pháp kết nối và sự hỗ trợ kịp thời cho người xa xứ."
            </p>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const WhySection = () => (
  <section className="py-16">
    <div className="flex flex-col items-center mb-12 text-center">
      <h2 className="text-3xl font-bold text-slate-900">Tại sao mô hình này phù hợp?</h2>
      <p className="mt-2 text-slate-600">Đặc thù kinh doanh SIM/WiFi tại Nhật đòi hỏi sự liên kết chặt chẽ.</p>
    </div>

    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      {[
        {
          title: 'Sản phẩm cần tư vấn sâu',
          desc: 'Khách không chỉ mua giá, họ mua sự phù hợp (SIM vs WiFi, gói tháng vs năm).',
          icon: <Headphones className="w-6 h-6" />,
          color: 'bg-emerald-100 text-emerald-600'
        },
        {
          title: 'Khách hàng cần phản hồi nhanh',
          desc: 'Người mới sang Nhật cần internet ngay để liên lạc, tra cứu. Chậm 5 phút là mất khách.',
          icon: <Clock className="w-6 h-6" />,
          color: 'bg-blue-100 text-blue-600'
        },
        {
          title: 'Hỗ trợ liên tục sau bán',
          desc: 'Cài đặt APN, lỗi mạng, gia hạn hàng tháng là mắt xích giữ chân khách lâu dài.',
          icon: <RefreshCcw className="w-6 h-6" />,
          color: 'bg-rose-100 text-rose-600'
        }
      ].map((item, i) => (
        <div key={i} className="p-8 bg-white border rounded-3xl border-slate-200 shadow-sm">
          <div className={`p-3 rounded-2xl w-fit mb-6 ${item.color}`}>
            {item.icon}
          </div>
          <h3 className="text-xl font-bold mb-3">{item.title}</h3>
          <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

const ProcessSection = () => (
  <section className="py-16">
    <div className="flex flex-col items-center mb-12 text-center">
      <h2 className="text-3xl font-bold text-slate-900">Quy trình vận hành chuẩn</h2>
      <p className="mt-2 text-slate-600">Chuỗi giá trị: Tạo khách – Chốt khách – Giữ khách – Tăng doanh thu.</p>
    </div>

    <div className="relative">
      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 hidden lg:block" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {PROCESS_STEPS.map((step, idx) => (
          <motion.div
            key={step.id}
            whileHover={{ y: -5 }}
            className="relative z-10 p-6 bg-white border rounded-2xl border-slate-200 shadow-sm text-center group"
          >
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 text-blue-600 bg-blue-50 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
              {step.icon}
            </div>
            <div className="absolute top-4 right-4 text-xs font-bold text-slate-200">0{step.id}</div>
            <h4 className="mb-2 font-bold text-slate-900">{step.title}</h4>
            <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>

            {idx < PROCESS_STEPS.length - 1 && (
              <div className="flex justify-center mt-4 lg:hidden">
                <ChevronDown className="w-5 h-5 text-slate-300" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ValueSection = () => (
  <section className="grid grid-cols-1 gap-8 py-16 lg:grid-cols-2">
    <div className="p-8 bg-emerald-50 rounded-3xl border border-emerald-100">
      <h3 className="flex items-center gap-2 mb-6 text-xl font-bold text-emerald-900">
        <TrendingUp className="w-6 h-6" />
        Ưu điểm cho Doanh nghiệp
      </h3>
      <ul className="space-y-4">
        {[
          { title: 'Đồng bộ toàn bộ quá trình', desc: 'Giảm đứt gãy thông tin từ lúc khách thấy Ads đến khi dùng mạng.' },
          { title: 'Tăng tỷ lệ chốt đơn', desc: 'Khách được tư vấn theo nhu cầu thực tế thay vì chỉ nhận bảng giá.' },
          { title: 'Tăng tỷ lệ gia hạn', desc: 'CSKH theo sát giúp duy trì khách cũ và tạo doanh thu dài hạn ổn định.' },
          { title: 'Lan truyền qua giới thiệu', desc: 'Khách hài lòng sẽ giới thiệu cho bạn cùng phòng, đồng nghiệp.' }
        ].map((item, i) => (
          <li key={i} className="flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-emerald-900">{item.title}</p>
              <p className="text-sm text-emerald-700">{item.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>

    <div className="p-8 bg-blue-50 rounded-3xl border border-blue-100">
      <h3 className="flex items-center gap-2 mb-6 text-xl font-bold text-blue-900">
        <Target className="w-6 h-6" />
        Mục tiêu vận hành cốt lõi
      </h3>
      <ul className="space-y-4">
        {[
          { title: 'Phản hồi siêu tốc', desc: 'Thiết lập ca trực chat/inbox để không bỏ sót khách hàng cần gấp.' },
          { title: 'Kịch bản tư vấn chuẩn', desc: 'Mẫu hỏi nhu cầu và tư vấn theo từng trường hợp (Mới sang, ở KTX...).' },
          { title: 'Bảng giá & Ưu đãi rõ ràng', desc: 'Tránh gây nhầm lẫn về điều kiện áp dụng hoặc thời gian tặng cước.' },
          { title: 'Hệ thống theo dõi khách', desc: 'Lưu trữ lịch sử gia hạn và chăm sóc để tái khai thác hiệu quả.' }
        ].map((item, i) => (
          <li key={i} className="flex gap-3">
            <div className="w-5 h-5 rounded-full bg-blue-200 flex items-center justify-center shrink-0 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            </div>
            <div>
              <p className="font-bold text-blue-900">{item.title}</p>
              <p className="text-sm text-blue-700">{item.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);



const TAB_TO_PATH: Record<TabType, string> = {
  model: '/model',
  hr: '/hr',
  products: '/products',
  users: '/users',
  tasks: '/tasks',
  accounts: '/accounts',
};

const Sidebar = ({
  activeTab,
  activeDept,
  hrSubTab,
  onLogout,
  user,
  allowedTabs,
  isSystemAdmin,
}: {
  activeTab: TabType;
  activeDept: string | null;
  hrSubTab?: string;
  onLogout: () => void;
  user: any;
  allowedTabs: string[];
  isSystemAdmin: boolean;
}) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const baseMenuItems = [
    { id: 'model', label: 'Mô hình Vận hành', icon: <Users className="w-5 h-5" /> },
    { id: 'hr', label: 'Nhân sự & JD', icon: <UserCog className="w-5 h-5" /> },
    { id: 'tasks', label: 'Quản lý công việc', icon: <CheckCircle2 className="w-5 h-5" /> },
    { id: 'users', label: 'Quản lý người dùng', icon: <UserCog className="w-5 h-5" />, adminOnly: true },
    { id: 'accounts', label: 'Quản lý tài khoản', icon: <ShieldCheck className="w-5 h-5" />, adminOnly: true },
    { id: 'products', label: 'Sản phẩm & Dịch vụ', icon: <ShoppingCart className="w-5 h-5" /> },
  ];

  const deptLinks = DEPARTMENTS.map(dept => ({
    id: dept.id,
    label: `P. ${dept.title.replace('Phòng ', '')}`,
    icon: dept.icon,
    indent: true,
    small: true,
  })).filter(link => {
    if (user.role === 'Quản trị') return true;
    if (user.role === 'Trưởng nhóm Marketing' && link.id === 'sales-mkt') return true;
    if (user.role === 'Trưởng nhóm Sale' && link.id === 'sales-mkt') return true;
    if (user.role === 'Trưởng nhóm CSKH' && link.id === 'sales-mkt') return true;
    return false;
  });

  const isAdmin = user?.role === 'Quản trị';
  const isHR = user?.role?.includes('Hành chính - Nhân sự');
  const isManager = user?.role?.includes('Trưởng phòng') || user?.role?.includes('Trưởng nhóm');

  const hrLinks = [
    { id: 'hr-jd', label: 'Mô tả công việc', icon: <FileText className="w-5 h-5" />, indent: true, small: true },
    { id: 'hr-plan', label: 'Kế hoạch tuyển dụng', icon: <ClipboardList className="w-5 h-5" />, indent: true, small: true, visible: isAdmin || isHR || isManager },
    { id: 'hr-interview', label: 'Danh sách PV', icon: <Users className="w-5 h-5" />, indent: true, small: true, visible: isAdmin || isHR || isManager },
  ];

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleNavigate = (item: any) => {
    const hasSubItems = (item.id === 'model' && deptLinks.length > 0) || (item.id === 'hr' && hrLinks.some(l => l.visible !== false));
    
    const DEPT_IDS = ['sales-mkt', 'comms-dept', 'hr-dept', 'finance-dept', 'technical'];
    if (DEPT_IDS.includes(item.id)) {
      navigate(`/model/${item.id}`);
    } else if (item.id === 'hr-jd') {
      navigate('/hr');
    } else if (item.id === 'hr-plan') {
      navigate('/hr/plan');
    } else if (item.id === 'hr-interview') {
      navigate('/hr/interview');
    } else if (item.id === 'model') {
      navigate('/model');
    } else if (item.id === 'hr') {
      navigate('/hr');
    } else {
      navigate(TAB_TO_PATH[item.id as TabType] || `/${item.id}`);
    }
    
    // If it's a mobile view, close the sidebar
    if (!hasSubItems || window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Wifi className="w-6 h-6 text-blue-600" />
          <span className="font-bold text-slate-800">Movads Japan</span>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-600">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-slate-900/50 z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Content */}
      <motion.aside
        className={`fixed inset-y-0 left-0 w-[80%] md:w-64 bg-slate-900 text-white z-50 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Wifi className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-lg leading-tight">Movads</h2>
              <p className="text-xs text-slate-400">CRM & Marketing</p>
            </div>
          </div>

          {user && (
            <div className="mb-6 mx-2 p-3 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between gap-3 group">
              <div className="flex items-center gap-3 overflow-hidden">
                <img src={user.picture} alt="" className="w-9 h-9 rounded-full border border-blue-500/30 shrink-0" />
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-white truncate">{user.name}</p>
                  <p className="text-[10px] text-blue-400 font-medium">{user.role}</p>
                </div>
              </div>
              <button
                onClick={onLogout}
                className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all shrink-0"
                title="Đăng xuất"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}

          <nav className="space-y-1 flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10">
            {baseMenuItems.map((item) => {
              if (item.adminOnly && !isSystemAdmin) return null;
              if (!isSystemAdmin && !allowedTabs.includes(item.id)) return null;
              
              const subItems = item.id === 'model' ? deptLinks : (item.id === 'hr' ? hrLinks.filter(l => l.visible !== false) : []);
              const hasSubItems = subItems.length > 0;
              const isExpanded = expanded[item.id];
              const isActive = activeTab === item.id && (item.id !== 'hr' || !hrSubTab);

              return (
                <div key={item.id} className="space-y-1">
                  <button
                    onClick={() => {
                      if (hasSubItems) {
                        setExpanded(prev => ({ ...prev, [item.id]: !prev[item.id] }));
                      } else {
                        handleNavigate(item);
                      }
                    }}
                    className={`w-full flex items-center justify-between pl-4 pr-2 py-2.5 rounded-xl transition-all duration-200 text-left group ${isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      {React.cloneElement(item.icon as React.ReactElement, {
                        className: 'w-5 h-5 shrink-0'
                      })}
                      <span className="font-bold text-sm truncate">{item.label}</span>
                    </div>
                    {hasSubItems && (
                      <motion.div
                        animate={{ rotate: isExpanded ? 90 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronRight className={`w-4 h-4 transition-colors ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`} />
                      </motion.div>
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {hasSubItems && isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden space-y-1"
                      >
                        {subItems.map(subItem => {
                          const DEPT_IDS = ['sales-mkt', 'comms-dept', 'hr-dept', 'finance-dept', 'technical'];
                          const HR_IDS = ['hr-jd', 'hr-plan', 'hr-interview'];
                          let isSubActive = false;

                          if (DEPT_IDS.includes(subItem.id)) {
                            isSubActive = activeDept === subItem.id;
                          } else if (HR_IDS.includes(subItem.id)) {
                            if (subItem.id === 'hr-jd') isSubActive = activeTab === 'hr' && hrSubTab !== 'interview' && hrSubTab !== 'plan';
                            if (subItem.id === 'hr-plan') isSubActive = activeTab === 'hr' && hrSubTab === 'plan';
                            if (subItem.id === 'hr-interview') isSubActive = activeTab === 'hr' && hrSubTab === 'interview';
                          }

                          return (
                            <button
                              key={subItem.id}
                              onClick={() => handleNavigate(subItem)}
                              className={`w-full flex items-center gap-3 pl-11 pr-4 py-2 rounded-xl transition-all duration-200 text-left text-[13px] ${isSubActive
                                ? 'text-blue-400 font-bold bg-blue-500/5'
                                : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                                }`}
                            >
                              {React.cloneElement(subItem.icon as React.ReactElement, {
                                className: 'w-4 h-4 shrink-0'
                              })}
                              <span className="truncate">{subItem.label}</span>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

        </div>
      </motion.aside>
    </>
  );
};

const FILTER_DEPTS = [
  { id: 'all', label: 'Tất cả phòng ban' },
  { id: 'sales-mkt', label: 'Phòng KD - MKT - CSKH' },
  { id: 'comms-dept', label: 'Phòng Truyền thông' },
  { id: 'hr-dept', label: 'Hành chính - Nhân sự' },
  { id: 'finance-dept', label: 'Tài chính - Kế toán' },
  { id: 'technical', label: 'Kỹ thuật - Vận hành' }
];

const DEPT_MAPPING: Record<string, string> = {
  'head': 'sales-mkt',
  'mkt_lead': 'sales-mkt',
  'sale_lead': 'sales-mkt',
  'cskh_lead': 'sales-mkt',
  'sale_staff': 'sales-mkt',
  'cskh_staff': 'sales-mkt',
  'mkt_ads': 'sales-mkt',
  'telesale': 'sales-mkt',
  'crm': 'sales-mkt',
  'ops': 'sales-mkt', // Xử lý đơn hàng / Vận hành
  'mkt_content': 'comms-dept',
  'mkt_media': 'comms-dept',
  'accountant': 'finance-dept',
  'hr_staff': 'hr-dept',
  'jp_support_after_sales': 'technical'
};

const HRTab = ({ selectedRole, setSelectedRole, setActiveTab, restricted, hrSubTab, user }: { selectedRole: string, setSelectedRole: (role: string) => void, setActiveTab: (tab: TabType) => void, restricted?: boolean, hrSubTab?: string, user: any }) => {
  const navigate = useNavigate();
  const currentSubTab = hrSubTab === 'interview' ? 'interview' : (hrSubTab === 'plan' ? 'plan' : 'jd');
  const [selectedDept, setSelectedDept] = useState<string>('all');

  const filteredRoles = Object.entries(JD_DATA).filter(([id]) => {
    if (selectedDept === 'all') return true;
    return DEPT_MAPPING[id] === selectedDept;
  });

  return (
    <div className="max-w-6xl mx-auto">
      {/* ── Interview sub-tab ── */}
      {currentSubTab === 'interview' && (
        <motion.div
          key="interview"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          <InterviewTab
            sheetCsvUrl={import.meta.env.VITE_SHEET_CSV_URL}
            appsScriptUrl={import.meta.env.VITE_APPS_SCRIPT_URL}
            resultSheetCsvUrl={import.meta.env.VITE_RESULT_SHEET_CSV_URL}
            user={user}
          />
        </motion.div>
      )}

      {/* ── Recruitment Plan sub-tab ── */}
      {currentSubTab === 'plan' && (
        <motion.div
          key="plan"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          <RecruitmentPlanTab user={user} />
        </motion.div>
      )}

      {/* ── JD sub-tab ── */}
      {currentSubTab === 'jd' && (
        <motion.div
          key="jd"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          <header className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900">Mô tả công việc (JD)</h2>
            <p className="text-slate-600 mt-2">Chi tiết nhiệm vụ, quyền hạn và KPI cho từng vị trí trong phòng ban.</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* JD List */}
            {!restricted && (
              <div className="lg:col-span-1 space-y-4">
                <div className="relative">
                  <select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-slate-700 appearance-none shadow-sm"
                  >
                    {FILTER_DEPTS.map(d => (
                      <option key={d.id} value={d.id}>{d.label}</option>
                    ))}
                  </select>
                  <Filter className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
                
                {/* Mobile: Horizontal Scroll Role List */}
                <div className="flex lg:hidden overflow-x-auto gap-3 pb-2 -mx-4 px-4 scrollbar-hide snap-x">
                  {filteredRoles.map(([id, jd]) => (
                    <button
                      key={id}
                      onClick={() => {
                        setSelectedRole(id);
                        // Optional: scroll details into view on mobile
                        const detailsEl = document.getElementById('jd-details');
                        if (detailsEl) detailsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className={`min-w-[160px] max-w-[200px] flex-shrink-0 text-left p-4 rounded-2xl transition-all snap-start border-2 ${selectedRole === id
                        ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200 ring-4 ring-blue-50'
                        : 'bg-white border-slate-100 text-slate-600 hover:border-blue-200'
                        }`}
                    >
                      <div className={`p-2 rounded-lg w-fit mb-3 ${selectedRole === id ? 'bg-white/20' : 'bg-slate-50'}`}>
                        <Briefcase className={`w-4 h-4 ${selectedRole === id ? 'text-white' : 'text-blue-500'}`} />
                      </div>
                      <div className="text-xs font-bold leading-snug line-clamp-2 h-8 uppercase tracking-wider">{jd.title}</div>
                    </button>
                  ))}
                </div>

                {/* Desktop: Vertical Role List */}
                <div className="hidden lg:block space-y-2 h-[600px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-200">
                  {filteredRoles.length > 0 ? filteredRoles.map(([id, jd]) => (
                    <button
                      key={id}
                      onClick={() => setSelectedRole(id)}
                      className={`w-full text-left px-5 py-4 rounded-2xl transition-all border-2 ${selectedRole === id
                        ? 'bg-blue-50 border-blue-600 shadow-sm text-blue-700 font-bold'
                        : 'bg-white border-transparent text-slate-600 hover:bg-slate-50 hover:border-slate-100'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${selectedRole === id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                          <Briefcase className="w-4 h-4" />
                        </div>
                        <div className="text-sm">{jd.title}</div>
                      </div>
                    </button>
                  )) : (
                    <div className="text-sm text-slate-400 text-center py-4">Chưa có vị trí nào</div>
                  )}
                </div>
              </div>
            )}

            {/* JD Detail */}
            <div className={restricted ? "lg:col-span-4" : "lg:col-span-3"}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedRole}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm"
                >
                  {!JD_DATA[selectedRole] ? (
                    <div className="py-20 text-center text-slate-400">
                      <div className="p-4 bg-slate-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <UserCog className="w-8 h-8 text-slate-400" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-700 mb-2">Đang tải dữ liệu...</h3>
                      <p className="text-sm">Thông tin vị trí ({selectedRole}) đang được cập nhật hoặc không tồn tại.</p>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
                        <div className="flex items-start gap-4 flex-1 min-w-0">
                          <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl shrink-0 mt-1">
                            <Briefcase className="w-6 h-6 md:w-8 md:h-8" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight">{JD_DATA[selectedRole].title}</h3>
                            <p className="text-slate-500 italic text-sm mt-2 leading-relaxed">
                              <span className="font-bold not-italic text-slate-700">Mục tiêu:</span> {JD_DATA[selectedRole].objective}
                            </p>
                          </div>
                        </div>

                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                          <section>
                            <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-4">
                              <FileText className="w-5 h-5 text-blue-500" />
                              Nhiệm vụ chính
                            </h4>
                            <ul className="space-y-3">
                              {JD_DATA[selectedRole].tasks.map((task, i) => (
                                <li key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                  <span>{task}</span>
                                </li>
                              ))}
                            </ul>
                          </section>

                          {JD_DATA[selectedRole].powers && (
                            <section>
                              <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-4">
                                <Zap className="w-5 h-5 text-amber-500" />
                                Quyền hạn
                              </h4>
                              <ul className="space-y-3">
                                {JD_DATA[selectedRole].powers?.map((power, i) => (
                                  <li key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-2" />
                                    <span>{power}</span>
                                  </li>
                                ))}
                              </ul>
                            </section>
                          )}
                        </div>

                        <div className="space-y-6">
                          <section className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                            <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-4">
                              <Award className="w-5 h-5 text-indigo-500" />
                              Chỉ số đánh giá (KPI)
                            </h4>
                            <div className="grid grid-cols-1 gap-3">
                              {JD_DATA[selectedRole].kpis.map((kpi, i) => (
                                <div key={i} className="px-4 py-3 bg-white rounded-xl border border-slate-200 text-sm font-medium text-slate-700">
                                  {kpi}
                                </div>
                              ))}
                            </div>
                          </section>

                          <section className="p-6 bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl border border-emerald-100">
                            <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-4">
                              <Wallet className="w-5 h-5 text-emerald-600" />
                              Lương & KPI hiện tại
                            </h4>
                            <div className="space-y-3">
                              <div className="flex justify-between items-center p-4 bg-white/80 rounded-xl border border-white">
                                <span className="text-sm text-slate-500">Mức lương</span>
                                <span className="font-bold text-slate-900 text-right">{JD_DATA[selectedRole].salaryRange}</span>
                              </div>
                              {JD_DATA[selectedRole].baseSalary && (
                                <div className="flex justify-between items-center p-4 bg-white/80 rounded-xl border border-white">
                                  <span className="text-sm text-slate-500">Lương cứng</span>
                                  <span className="font-bold text-emerald-700 text-right">{JD_DATA[selectedRole].baseSalary}</span>
                                </div>
                              )}
                              <div className="p-4 bg-blue-600/10 rounded-xl border border-blue-100">
                                <span className="text-xs text-blue-700 font-bold uppercase block mb-2">Cách tính</span>
                                <p className="text-sm text-blue-950 font-medium leading-relaxed">
                                  {JD_DATA[selectedRole].salaryCalculation}
                                </p>
                              </div>
                            </div>
                          </section>

                          <div className="p-6 bg-blue-600 rounded-2xl text-white">
                            <h4 className="font-bold mb-2">Yêu cầu chung</h4>
                            <p className="text-sm text-blue-100 leading-relaxed">
                              Nắm chắc sản phẩm, phản hồi nhanh, giao tiếp khéo léo và luôn đặt lợi ích kết nối của khách hàng lên hàng đầu.
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Staffing Scale Section */}
          <section className="mt-16 p-8 bg-blue-50 border border-blue-100 rounded-3xl">
            <h3 className="text-2xl font-bold text-blue-900 mb-8 flex items-center gap-2">
              <Users className="w-6 h-6" />
              Gợi ý cơ cấu nhân sự theo quy mô
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Quy mô nhỏ',
                  staff: ['1 Trưởng phòng', '1 Marketing Ads/Content', '1–2 Sale/Chat tư vấn', '1 CSKH kiêm xử lý đơn']
                },
                {
                  title: 'Quy mô vừa',
                  staff: ['1 Trưởng phòng', '1 Trưởng nhóm Marketing (1 Ads, 1 Content)', '2–4 Sale/Chat tư vấn', '1 Trưởng nhóm CSKH (1–2 NV)', '1 Xử lý đơn/CRM']
                },
                {
                  title: 'Quy mô lớn',
                  staff: ['1 Trưởng phòng', '1 Trưởng nhóm MKT (2-3 NV)', '1 Trưởng nhóm Sale (4-8 NV)', '1 Trưởng nhóm CSKH (2-4 NV)', '1 CRM + 1-2 Vận hành đơn']
                }
              ].map((scale, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
                  <h4 className="font-bold text-blue-800 mb-4 pb-2 border-b border-blue-50">{scale.title}</h4>
                  <ul className="space-y-2">
                    {scale.staff.map((s, idx) => (
                      <li key={idx} className="text-sm text-slate-600 flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-blue-400" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </motion.div>
      )}
    </div>
  );
};

const SalaryTab = ({ selectedRole, setSelectedRole, setActiveTab, restricted }: { selectedRole: string, setSelectedRole: (role: string) => void, setActiveTab: (tab: TabType) => void, restricted?: boolean }) => {
  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900">Cơ chế Lương & Thưởng</h2>
        <p className="text-slate-600 mt-2">Hệ thống đãi ngộ dựa trên hiệu suất và giá trị đóng góp dài hạn.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Role Selector */}
        {!restricted && (
          <div className="lg:col-span-1 space-y-2">
            {Object.entries(JD_DATA).map(([id, jd]) => (
              <button
                key={id}
                onClick={() => setSelectedRole(id)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all ${selectedRole === id
                  ? 'bg-white border-2 border-blue-600 shadow-sm text-blue-700 font-bold'
                  : 'bg-transparent border-2 border-transparent text-slate-600 hover:bg-slate-100'
                  }`}
              >
                {jd.title}
              </button>
            ))}
          </div>
        )}

        {/* Salary Details */}
        <div className={restricted ? "lg:col-span-4" : "lg:col-span-3"}>
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedRole}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm"
            >
              {!JD_DATA[selectedRole] ? (
                <div className="py-20 text-center text-slate-400">
                  <div className="p-4 bg-slate-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Wallet className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-700 mb-2">Đang tải dữ liệu...</h3>
                  <p className="text-sm">Thông tin cơ chế (vị trí: {selectedRole}) đang được cập nhật hoặc không tồn tại.</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
                      <DollarSign className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-slate-900">{JD_DATA[selectedRole].title}</h3>
                      <p className="text-slate-500 italic">Cơ chế đãi ngộ</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('hr')}
                      className="px-4 py-2 bg-slate-100 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-200 transition-colors flex items-center gap-2"
                    >
                      <Briefcase className="w-4 h-4" />
                      Xem lại JD
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <section className="bg-slate-50 p-6 rounded-2xl border border-slate-100 h-full">
                        <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-6">
                          <DollarSign className="w-5 h-5 text-emerald-500" />
                          Cơ cấu Thu nhập
                        </h4>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-slate-200">
                            <span className="text-sm text-slate-500">Mức lương (Khoảng)</span>
                            <span className="font-bold text-slate-900">{JD_DATA[selectedRole].salaryRange}</span>
                          </div>
                          <div className="flex justify-between items-center p-4 bg-white rounded-xl border border-slate-200">
                            <span className="text-sm text-slate-500">Lương cứng (Base)</span>
                            <span className="font-bold text-emerald-600">{JD_DATA[selectedRole].baseSalary}</span>
                          </div>
                          <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                            <span className="text-xs text-blue-600 font-bold uppercase block mb-2">Cách thức tính</span>
                            <p className="text-sm text-blue-900 font-medium leading-relaxed">
                              {JD_DATA[selectedRole].salaryCalculation}
                            </p>
                          </div>
                        </div>
                      </section>
                    </div>

                    <div className="space-y-6">
                      <section className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 h-full">
                        <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-6">
                          <TrendingUp className="w-5 h-5 text-indigo-500" />
                          Trọng số KPI thưởng
                        </h4>
                        <div className="space-y-6">
                          {/* Progressive weights based on role */}
                          <div>
                            <div className="flex justify-between mb-2">
                              <span className="font-medium text-slate-700">Chuyên môn / Hiệu suất</span>
                              <span className="text-blue-600 font-bold">40%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-600 w-[40%]" />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between mb-2">
                              <span className="font-medium text-slate-700">Sale (Doanh thu mới)</span>
                              <span className="text-emerald-600 font-bold">40%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-600 w-[40%]" />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between mb-2">
                              <span className="font-medium text-slate-700">CSKH (Tỷ lệ gia hạn)</span>
                              <span className="text-rose-600 font-bold">20%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-rose-600 w-[20%]" />
                            </div>
                          </div>
                          <p className="text-xs text-slate-400 mt-4 italic">
                            * Trọng số có thể điều chỉnh theo chiến lược từng tháng (Ưu tiên tìm khách mới hay giữ khách cũ).
                          </p>
                        </div>
                      </section>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 rounded-3xl p-8 text-white">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <PieChart className="w-6 h-6 text-blue-400" />
            Công thức tính thu nhập
          </h3>
          <div className="space-y-6">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-blue-400 font-mono text-sm mb-2">THU NHẬP TỔNG =</p>
              <p className="text-lg font-bold">Lương cứng + (Doanh số mới × %HH) + (Doanh số gia hạn × %Thưởng) + Thưởng KPI</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="flex justify-between items-center p-4 border-b border-white/10">
                <span className="text-slate-400">Đạt 80% KPI</span>
                <span className="font-bold">Nhận 100% Lương cứng</span>
              </div>
              <div className="flex justify-between items-center p-4 border-b border-white/10">
                <span className="text-slate-400">Đạt 100% KPI</span>
                <span className="font-bold text-emerald-400">+ Thưởng 2M - 5M</span>
              </div>
              <div className="flex justify-between items-center p-4">
                <span className="text-slate-400">Vượt 120% KPI</span>
                <span className="font-bold text-amber-400">Thưởng nóng + Vinh danh</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-8">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-900">
            <BarChart3 className="w-6 h-6 text-blue-600" />
            Trọng số KPI theo bộ phận
          </h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-slate-700">Marketing (Lead & Cost)</span>
                <span className="text-blue-600 font-bold">40%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 w-[40%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-slate-700">Sale (Doanh thu mới)</span>
                <span className="text-emerald-600 font-bold">40%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 w-[40%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium text-slate-700">CSKH (Tỷ lệ gia hạn)</span>
                <span className="text-rose-600 font-bold">20%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-rose-600 w-[20%]" />
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-4 italic">
              * Trọng số có thể điều chỉnh theo chiến lược từng tháng (Ưu tiên tìm khách mới hay giữ khách cũ).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};




// ─────────────────────────────────────────────────────────────────────────────

const ROLE_MAPPING: Record<string, string> = {
  'Quản trị': 'admin',
  'Trưởng nhóm Marketing': 'mkt_lead',
  'Trưởng nhóm Sale': 'sale_lead',
  'Trưởng nhóm CSKH': 'cskh_lead',
  'Nhân viên Quảng cáo': 'mkt_ads',
  'Nhân viên Content': 'mkt_content',
  'Nhân viên Media': 'mkt_media',
  'Nhân viên Sale': 'sale_staff',
  'Nhân viên CSKH': 'cskh_staff',
  'Telesale': 'telesale',
  'Nhân viên Kỹ thuật': 'ops',
  'Nhân viên Kế toán': 'accountant',
  'Nhân viên kế toán tổng hợp': 'accountant',
  'Nhân viên Hành chính & Nhân sự': 'hr_staff',
  'Quản lý': 'head',
  'Trưởng phòng Kinh doanh – Marketing – CSKH': 'head'
};

const ScrollToTop = ({ scrollContainerRef }: { scrollContainerRef: React.RefObject<HTMLDivElement | null> }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const toggleVisibility = () => {
      if (container.scrollTop > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    container.addEventListener('scroll', toggleVisibility);
    return () => container.removeEventListener('scroll', toggleVisibility);
  }, [scrollContainerRef]);

  const scrollToTop = () => {
    scrollContainerRef.current?.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-[100] p-4 bg-indigo-600 text-white rounded-2xl shadow-2xl hover:bg-indigo-700 hover:scale-110 active:scale-95 transition-all group"
          title="Lên đầu trang"
        >
          <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

function AppContent() {
  const [user, setUser] = useState<any>(() => {
    const savedUser = localStorage.getItem('sky_mobile_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [rolePermissions, setRolePermissions] = useState<any[]>([]);

  let API_BASE_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '' : 'http://localhost:3006');
  if (API_BASE_URL === '/') API_BASE_URL = '';
  else {
    if (API_BASE_URL.endsWith('/')) API_BASE_URL = API_BASE_URL.slice(0, -1);
    // Tự động bỏ /api ở cuối nếu có vì code đã cộng thêm /api phía sau
    if (API_BASE_URL.endsWith('/api')) API_BASE_URL = API_BASE_URL.slice(0, -4);
  }

  useEffect(() => {
    const fetchPerms = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/role-permissions`);
        if (res.ok) {
          const data = await res.json();
          // Ensure allowed_tabs is parsed if it comes as a string from MySQL
          const normalized = data.map((p: any) => ({
            ...p,
            allowed_tabs: typeof p.allowed_tabs === 'string' ? JSON.parse(p.allowed_tabs) : p.allowed_tabs
          }));
          setRolePermissions(normalized);
        }
      } catch (e) { console.error(e); }
    };
    fetchPerms();
  }, []);

  // ── Derive all navigation state from URL ────────────────────────────────
  // /model              → model tab, no dept
  // /model/sales-mkt    → model tab, dept = 'sales-mkt'
  // /model/sales-mkt/marketing → model, dept='sales-mkt', team='marketing'
  // /hr                 → hr, sub='jd'
  // /hr/interview       → hr, sub='interview'
  // /products /users /tasks /accounts → respective tabs

  const pathParts = pathname.replace(/^\//, '').split('/');
  const rootSeg = pathParts[0] || 'model';
  const subSeg = pathParts[1] || '';
  const teamSeg = pathParts[2] || '';

  const PATH_TO_TAB: Record<string, TabType> = {
    model: 'model', hr: 'hr',
    products: 'products', users: 'users', tasks: 'tasks', accounts: 'accounts'
  };
  const DEPT_IDS = ['sales-mkt', 'comms-dept', 'hr-dept', 'finance-dept', 'technical'];

  const activeTab: TabType = PATH_TO_TAB[rootSeg] ?? 'model';
  const activeDept: string | null = activeTab === 'model' && DEPT_IDS.includes(subSeg) ? subSeg : null;
  const activeTeam: 'marketing' | 'sale' | 'cskh' | null =
    activeDept === 'sales-mkt' && ['marketing', 'sale', 'cskh'].includes(teamSeg)
      ? teamSeg as 'marketing' | 'sale' | 'cskh'
      : null;


  const hrSubTab = activeTab === 'hr' 
    ? (subSeg === 'interview' ? 'interview' : (subSeg === 'plan' ? 'plan' : 'jd')) 
    : 'jd';



  const internalRoleId = user?.role ? (ROLE_MAPPING[user.role] || 'guest') : null;
  const isAdmin = internalRoleId === 'admin';
  const [activeRole, setActiveRole] = useState<string>(isAdmin ? 'head' : (internalRoleId || 'head'));

  React.useEffect(() => {
    if (user && !isAdmin) setActiveRole(internalRoleId || 'head');
  }, [user, internalRoleId, isAdmin]);

  // Redirect bare '/' to '/model'
  React.useEffect(() => {
    if (pathname === '/' || pathname === '') navigate('/model', { replace: true });
  }, [pathname]);

  const handleLoginSuccess = (userData: any) => {
    localStorage.setItem('sky_mobile_user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('sky_mobile_user');
    setUser(null);
  };

  if (!user) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  const userPerms = rolePermissions.find(p => p.role === user.role);
  const allowedTabs = userPerms ? (Array.isArray(userPerms.allowed_tabs) ? userPerms.allowed_tabs : []) : [];
  
  // Admin has all permissions by default or if role is 'Quản trị'
  const isSystemAdmin = user.role === 'Quản trị';
  const hasPermission = (tab: TabType) => {
    if (isSystemAdmin) return true;
    return allowedTabs.includes(tab);
  };

  const canAccessSensitive = isAdmin;
  const restrictedView = !isAdmin;

  // Navigate helpers that enforce RBAC
  const goToTab = (tab: TabType) => {
    if (!hasPermission(tab)) {
      alert('Bạn không có quyền truy cập mục này.');
      return;
    }
    navigate(TAB_TO_PATH[tab]);
  };
  const goToDept = (dept: string | null) => {
    navigate(dept ? `/model/${dept}` : '/model');
  };
  const goToTeam = (team: string | null) => {
    if (team) navigate(`/model/sales-mkt/${team}`);
    else navigate('/model/sales-mkt');
  };

  type TeamDetail = {
    title: string;
    objective: string;
    summary: string;
    tasks: string[];
    kpis: string[];
    roles: Array<{ title: string; description: string; items: string[] }>;
  };

  const teamDetails: Record<'marketing' | 'sale' | 'cskh', TeamDetail> = {
    marketing: {
      title: 'Tổ Marketing',
      objective: 'Tổ chức và triển khai hoạt động marketing nhằm thu hút đúng khách hàng mục tiêu là người nước ngoài tại Nhật có nhu cầu SIM Data, Pocket WiFi và dịch vụ viễn thông.',
      summary: 'Xây dựng hệ thống lead chất lượng qua quảng cáo, nội dung và thông điệp phù hợp để hỗ trợ sale chốt đơn nhanh chóng.',
      tasks: [
        'Xây dựng kế hoạch marketing theo tuần/tháng',
        'Triển khai quảng cáo trên Facebook, TikTok, Google, Instagram và nền tảng phù hợp',
        'Định hướng nội dung theo từng nhóm khách hàng',
        'Phối hợp với sale để tối ưu thông điệp và chất lượng lead',
        'Theo dõi số lượng và chất lượng lead từ từng kênh',
        'Sản xuất nội dung bài viết, hình ảnh, video và landing page',
        'Quản lý fanpage, social media và cộng đồng khách hàng',
        'Đề xuất chương trình khuyến mãi, ưu đãi truyền thông',
        'Báo cáo hiệu quả chiến dịch marketing định kỳ',
        'Cập nhật xu hướng và hành vi khách hàng người nước ngoài tại Nhật'
      ],
      kpis: [
        'Số lead/inbox/form',
        'Giá mỗi lead (CPL)',
        'Tỷ lệ lead đúng tệp',
        'Tỷ lệ chuyển đổi lead sang tư vấn',
        'Hiệu quả chiến dịch quảng cáo (% chi phí quảng cáo / Doanh thu)'
      ],
      roles: [
        {
          title: 'Trưởng nhóm Marketing',
          description: 'Quản lý chiến dịch, điều phối ngân sách và kết nối với sale.',
          items: [
            'Xây dựng kế hoạch marketing theo tuần/tháng',
            'Phân bổ ngân sách quảng cáo',
            'Theo dõi hiệu suất lead và chiến dịch',
            'Phối hợp với sale để nâng cao tỷ lệ chuyển đổi'
          ]
        },
        {
          title: 'Nhân viên Marketing Ads',
          description: 'Vận hành quảng cáo và tối ưu tệp mục tiêu để thu lead chất lượng.',
          items: [
            'Thiết lập và vận hành chiến dịch quảng cáo',
            'Giám sát ngân sách và hiệu suất hàng ngày',
            'Tối ưu mẫu quảng cáo và chi phí',
            'Phân tích chỉ số, giá lead và đề xuất điều chỉnh'
          ]
        },
      ]
    },
    sale: {
      title: 'Tổ Sale / Tư vấn',
      objective: 'Quản lý đội tư vấn, đảm bảo tiếp nhận khách nhanh và tư vấn đúng nhu cầu để chốt đơn hiệu quả.',
      summary: 'Đội tư vấn lấy lead từ marketing, xác định nhu cầu và thuyết phục khách chốt gói SIM hoặc Pocket WiFi phù hợp.',
      tasks: [
        'Phân chia lead cho nhân viên tư vấn',
        'Giám sát tốc độ phản hồi khách hàng',
        'Theo dõi tỷ lệ chốt đơn từng nhân viên',
        'Chuẩn hóa kịch bản tư vấn theo nhu cầu khách',
        'Hướng dẫn nhân viên xử lý khách khó chốt',
        'Kiểm tra chất lượng tư vấn và cuộc trò chuyện',
        'Phối hợp với marketing phản hồi chất lượng lead',
        'Tổng hợp lý do khách không mua',
        'Đề xuất cải tiến quy trình tư vấn và chốt đơn'
      ],
      kpis: [
        'Tỷ lệ phản hồi nhanh',
        'Tỷ lệ chốt đơn của đội',
        'Doanh thu từ đội tư vấn',
        'Tỷ lệ khách bị bỏ sót',
        'Độ chính xác dữ liệu khách hàng'
      ],
      roles: [
        {
          title: 'Trưởng nhóm Sale/Tư vấn',
          description: 'Quản lý quy trình tư vấn, phân bổ lead và nâng cao tỷ lệ chốt.',
          items: [
            'Phân chia lead và giám sát phản hồi',
            'Theo dõi tỷ lệ chốt đơn cá nhân',
            'Chuẩn hóa kịch bản tư vấn',
            'Huấn luyện nhân viên xử lý tình huống khó'
          ]
        },
        {
          title: 'Nhân viên Sale/Chat Tư vấn',
          description: 'Tiếp nhận lead online, xác định nhu cầu và tư vấn gói phù hợp.',
          items: [
            'Trả lời inbox, chat và form khách hàng',
            'Xác định nhu cầu và mức sử dụng',
            'Tư vấn gói và chốt đơn',
            'Cập nhật dữ liệu khách và lý do không mua'
          ]
        },
        {
          title: 'Nhân viên Telesales',
          description: 'Gọi điện cho lead để xác nhận nhu cầu và chốt đơn qua điện thoại.',
          items: [
            'Gọi khách ngay sau khi có lead',
            'Xác minh nhu cầu và tư vấn gói',
            'Chốt đơn qua điện thoại',
            'Theo dõi khách chưa chốt'
          ]
        }
      ]
    },
    cskh: {
      title: 'Tổ Chăm sóc khách hàng',
      objective: 'Tổ chức chăm sóc sau bán để khách dùng dịch vụ ổn định, hài lòng và gia hạn/tái mua.',
      summary: 'Đội CSKH đảm bảo khách được hỗ trợ sau mua, giải quyết sự cố và được nhắc gia hạn đúng hạn.',
      tasks: [
        'Xây dựng quy trình CSKH sau bán',
        'Phân công danh sách khách cần chăm sóc',
        'Theo dõi tỷ lệ hỗ trợ thành công',
        'Kiểm soát nhắc gia hạn và đổi gói',
        'Theo dõi phản hồi và khiếu nại',
        'Hướng dẫn nhân viên xử lý tình huống khó',
        'Phối hợp với sale và marketing cải thiện trải nghiệm',
        'Tổng hợp lỗi và vấn đề khách thường gặp'
      ],
      kpis: [
        'Tỷ lệ chăm sóc đúng hạn',
        'Tỷ lệ gia hạn',
        'Tỷ lệ xử lý vấn đề thành công',
        'Mức độ hài lòng khách hàng',
        'Doanh thu từ khách cũ'
      ],
      roles: [
        {
          title: 'Trưởng nhóm Chăm sóc khách hàng',
          description: 'Tổ chức hoạt động chăm sóc, nhắc gia hạn và đảm bảo chất lượng xử lý sự vụ.',
          items: [
            'Xây dựng quy trình CSKH sau bán',
            'Phân công khách cần chăm sóc',
            'Theo dõi tiến độ gia hạn và hỗ trợ',
            'Phối hợp với sale để cải thiện trải nghiệm khách'
          ]
        },
        {
          title: 'Nhân viên Chăm sóc khách hàng',
          description: 'Hỗ trợ khách sau bán, xử lý lỗi cơ bản và nhắc gia hạn đúng hạn.',
          items: [
            'Gọi/nhắn tin xác nhận khách nhận hàng',
            'Hướng dẫn lắp SIM và cài APN',
            'Xử lý lỗi cơ bản và hỗ trợ gia hạn',
            'Thu thập phản hồi và đề xuất cải tiến'
          ]
        }
      ]
    }
  };

  const currentRole = ROLES.find(r => r.id === activeRole) || ROLES[0];

  const ModelTab = () => {
    if (!activeDept) {
      return (
        <>
          <header className="mb-12 text-center">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="flex items-center justify-center gap-2 mb-4">
                <Wifi className="w-6 h-6 text-blue-600" />
                <span className="px-3 py-1 text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-100 rounded-full">
                  Hệ thống Quản trị Doanh nghiệp
                </span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                Sơ đồ tổ chức Công ty
              </h1>
            </motion.div>
          </header>

          <div className="relative py-12 flex flex-col items-center overflow-x-auto w-full">
            {/* Giám Đốc/CEO Node */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="p-6 bg-slate-900 border-4 border-slate-200 text-white rounded-3xl shadow-xl flex items-center gap-4 w-72 md:w-80 justify-center relative">
                <ShieldCheck className="w-8 h-8 text-blue-400 shrink-0" />
                <div className="text-left w-full">
                  <h3 className="font-bold text-xl">GIÁM ĐỐC / CEO</h3>
                  <p className="text-sm text-slate-400">Ban Điều Hành</p>
                </div>
              </div>
              {/* Cột dọc xuống */}
              <div className="w-1 bg-slate-300 h-12"></div>
            </div>

            {/* Trục ngang cho 4 phòng */}
            <div className="relative w-full max-w-7xl">
              <div className="absolute top-0 left-0 right-0 h-1 bg-slate-300 hidden lg:block"></div>

              {/* 5 Phòng */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 pt-0 lg:pt-12 w-full">
                {[
                  {
                    id: 'sales-mkt', label: 'PHÒNG KD – MKT (ADS)', icon: <MessageSquare className="w-6 h-6" />, color: 'bg-blue-600',
                    teams: ['Chạy Ads chuyển đổi', 'Bộ phận Sale / Tư vấn', 'Chăm sóc khách hàng', 'Tối ưu giá Lead']
                  },
                  {
                    id: 'comms-dept', label: 'PHÒNG TRUYỀN THÔNG', icon: <Megaphone className="w-6 h-6" />, color: 'bg-amber-600',
                    teams: ['Content & Viral PR', 'Thiết kế & Media', 'Kịch bản thương hiệu', 'Xử lý khủng hoảng']
                  },
                  {
                    id: 'hr-dept', label: 'HÀNH CHÍNH – NHÂN SỰ', icon: <Briefcase className="w-6 h-6" />, color: 'bg-emerald-600',
                    teams: ['Tuyển dụng & Đào tạo', 'Hành chính văn phòng', 'Quản lý nhân sự', 'Văn hóa doanh nghiệp']
                  },
                  {
                    id: 'finance-dept', label: 'TÀI CHÍNH – KẾ TOÁN', icon: <DollarSign className="w-6 h-6" />, color: 'bg-rose-600',
                    teams: ['Kế toán doanh thu', 'Kế toán chi phí', 'Công nợ đối tác', 'Lương, thưởng, hoa hồng']
                  },
                  {
                    id: 'technical', label: 'KỸ THUẬT – VẬN HÀNH', icon: <Cpu className="w-6 h-6" />, color: 'bg-indigo-600',
                    teams: ['Quản lý SIM & Gói cước', 'Quản lý kho Pocket WiFi', 'Hỗ trợ sự cố kỹ thuật', 'Kiểm tra & Kích hoạt']
                  }
                ].map((dept, idx) => (
                  <div key={dept.id} className="relative flex flex-col items-center group w-full">
                    {/* Đường cắm từ trục ngang xuống khối */}
                    <div className="absolute top-[-48px] w-1 bg-slate-300 h-12 hidden lg:block"></div>

                    {/* Đường cắm cho màn mobile/tablet (không có trục ngang chung) */}
                    <div className="w-1 bg-slate-300 h-6 lg:hidden"></div>

                    <button
                      onClick={() => goToDept(dept.id)}
                      className="w-full h-full bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left relative overflow-hidden flex flex-col group/btn"
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover/btn:opacity-100 transition-opacity">
                        <span className="text-slate-400 font-bold">&rarr;</span>
                      </div>
                      <div className={`p-4 rounded-2xl w-fit mb-5 text-white ${dept.color} shadow-md`}>
                        {dept.icon}
                      </div>
                      <h4 className="font-bold text-slate-800 mb-4 h-12 flex items-center leading-snug">{dept.label}</h4>

                      <div className="w-[80%] bg-slate-100 h-px mb-5"></div>

                      <ul className="space-y-3 flex-1 w-full">
                        {dept.teams.map((t, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                            <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${dept.color.replace('bg-', 'bg-').replace('-600', '-400')}`} />
                            <span className="leading-tight pt-0.5">{t}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 pt-4 border-t border-slate-100 w-full text-left">
                        <span className={`text-xs font-bold inline-flex items-center gap-1 ${dept.id === 'sales-mkt' ? 'text-blue-600' : 'text-slate-400'}`}>
                          {dept.id === 'sales-mkt' ? 'Xem chi tiết vận hành' : 'Đang cập nhật'}
                        </span>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      );
    }

    if (activeDept === 'sales-mkt') {
      return (
        <>
          <button onClick={() => { goToDept(null); goToTeam(null); }} className="mb-8 text-blue-600 font-bold flex items-center gap-2 hover:underline">
            &larr; Quay lại sơ đồ công ty
          </button>
          <Header />
          <div className="mb-12">
            <div className="flex flex-col items-center">
              {!activeTeam ? (
                <div className="w-full flex flex-col items-center animate-in zoom-in-95 fade-in duration-300">
                  {/* 1. Đề xuất mô hình tổ chức */}
                  <section className="w-full mb-12">
                    <div className="mb-6 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">1</div>
                      <h2 className="text-2xl font-bold text-slate-900">Đề xuất mô hình tổ chức</h2>
                    </div>
                    <p className="text-slate-600 mb-8 max-w-3xl">
                      Đề xuất tập trung vào mô hình Phòng Kinh doanh – Marketing – Chăm sóc khách hàng, chịu trách nhiệm trọn hành trình khách hàng từ tiếp cận đến sau bán.
                    </p>

                    {/* Vẫn giữ lại khả năng bấm vào 3 Tổ Chiến Lược */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-8">
                      {(['marketing', 'sale', 'cskh'] as const).map(teamId => {
                        const team = teamDetails[teamId];
                        const icon = teamId === 'marketing' ? Megaphone : teamId === 'sale' ? MessageSquare : HeartHandshake;
                        const color = teamId === 'marketing' ? 'bg-indigo-100 text-indigo-600' : teamId === 'sale' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600';
                        return (
                          <button key={teamId} onClick={() => goToTeam(teamId)} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 group transition-all duration-300 text-left relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
                              <span className="text-blue-600 font-bold">&rarr;</span>
                            </div>
                            <div className={`p-3 rounded-2xl w-fit mb-5 ${color}`}>
                              {React.createElement(icon, { className: 'w-6 h-6' })}
                            </div>
                            <h4 className="font-bold text-xl mb-3">{team.title}</h4>
                            <p className="text-slate-600 text-sm mb-5">{team.summary}</p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl flex flex-wrap gap-4 justify-between items-center bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')]">
                      <div className="flex-1 min-w-[200px] flex gap-3 items-center">
                        <Search className="w-6 h-6 text-indigo-400 shrink-0" />
                        <span className="font-medium text-sm">Tìm khách hàng đúng tệp</span>
                      </div>
                      <ChevronDown className="w-5 h-5 text-slate-600 hidden md:block -rotate-90 shrink-0" />
                      <div className="flex-1 min-w-[200px] flex gap-3 items-center">
                        <MessageSquare className="w-6 h-6 text-emerald-400 shrink-0" />
                        <span className="font-medium text-sm">Tư vấn và chốt đơn theo nhu cầu</span>
                      </div>
                      <ChevronDown className="w-5 h-5 text-slate-600 hidden md:block -rotate-90 shrink-0" />
                      <div className="flex-1 min-w-[200px] flex gap-3 items-center">
                        <Clock className="w-6 h-6 text-rose-400 shrink-0" />
                        <span className="font-medium text-sm">Giao hàng/hỗ trợ sử dụng</span>
                      </div>
                      <ChevronDown className="w-5 h-5 text-slate-600 hidden md:block -rotate-90 shrink-0" />
                      <div className="flex-1 min-w-[200px] flex gap-3 items-center">
                        <RefreshCcw className="w-6 h-6 text-blue-400 shrink-0" />
                        <span className="font-medium text-sm">Chăm sóc sau bán, giới thiệu</span>
                      </div>
                    </div>
                  </section>

                  {/* 2. Tóm tắt mô hình */}
                  <section className="w-full mb-12">
                    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-8 rounded-3xl border border-indigo-100 shadow-sm">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-600/30">
                          <LayoutDashboard className="w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold text-indigo-950">2. Tóm tắt mô hình</h2>
                          <p className="text-indigo-700/80 mt-1">Vận hành trọn chuỗi khách hàng cho SIM Data, Pocket WiFi tại Nhật</p>
                        </div>
                      </div>

                      <div className="grid gap-6 md:grid-cols-3 mt-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-indigo-50">
                          <Target className="w-5 h-5 text-rose-500 mb-3" />
                          <h3 className="font-bold text-slate-900 mb-2">Phạm vi</h3>
                          <p className="text-sm text-slate-600">SIM Data, Pocket WiFi, gói cước internet di động và dịch vụ hỗ trợ khách hàng người nước ngoài tại Nhật.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-indigo-50">
                          <RefreshCcw className="w-5 h-5 text-blue-500 mb-3" />
                          <h3 className="font-bold text-slate-900 mb-2">Chuỗi hoạt động</h3>
                          <ul className="text-sm text-slate-600 space-y-1">
                            <li>• Marketing kéo lead</li>
                            <li>• Sale tư vấn & chốt đơn</li>
                            <li>• CSKH hỗ trợ sau bán & gia hạn</li>
                          </ul>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-indigo-50">
                          <Award className="w-5 h-5 text-amber-500 mb-3" />
                          <h3 className="font-bold text-slate-900 mb-2">Mục tiêu chính</h3>
                          <ul className="text-sm text-slate-600 space-y-1">
                            <li>• Kéo đúng khách hàng mục tiêu</li>
                            <li>• Chốt đơn nhanh, giảm thất thoát</li>
                            <li>• Gia hạn, tái mua, tăng giới thiệu</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 3. Bối cảnh và khách hàng */}
                  <section className="w-full mb-12">
                    <div className="mb-6 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">3</div>
                      <h2 className="text-2xl font-bold text-slate-900">Bối cảnh & Khách hàng</h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                        <Users className="w-8 h-8 text-emerald-600 mb-4" />
                        <h3 className="text-xl font-bold text-slate-900 mb-4">Khách hàng mục tiêu</h3>
                        <ul className="space-y-3">
                          {[
                            'Người nước ngoài mới sang Nhật',
                            'Thực tập sinh, kỹ sư, du học sinh',
                            'Lao động thời vụ, người chuyển vùng',
                            'Nhóm cần kết nối nhanh, tiện lợi'
                          ].map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-slate-600">
                              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                        <Zap className="w-8 h-8 text-amber-500 mb-4" />
                        <h3 className="text-xl font-bold text-slate-900 mb-4">Nhu cầu đặc thù</h3>
                        <ul className="space-y-3">
                          {[
                            'Internet nhanh, dễ đăng ký',
                            'Hỗ trợ tiếng Việt/tiếng Anh rõ ràng',
                            'Giao hàng nhanh và kích hoạt dễ',
                            'Giải quyết sự cố kịp thời'
                          ].map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-slate-600">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* 4. Tại sao phù hợp với SIM Data & Pocket WiFi */}
                  <section className="w-full mb-12">
                    <div className="mb-6 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold">4</div>
                      <h2 className="text-2xl font-bold text-slate-900">Tại sao phù hợp với SIM/WiFi?</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="bg-white p-6 rounded-3xl border border-rose-100 shadow-sm shadow-rose-100/50">
                        <div className="p-3 bg-rose-50 text-rose-600 w-fit rounded-2xl mb-4">
                          <Headphones className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-3 text-lg">Cần tư vấn</h3>
                        <ul className="text-sm text-slate-600 space-y-2">
                          <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />Chọn SIM hay Pocket WiFi</li>
                          <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />Chọn gói tháng, dài hạn hay 1 năm</li>
                          <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />Phù hợp với số người và nhu cầu</li>
                        </ul>
                      </div>
                      <div className="bg-white p-6 rounded-3xl border border-amber-100 shadow-sm shadow-amber-100/50">
                        <div className="p-3 bg-amber-50 text-amber-600 w-fit rounded-2xl mb-4">
                          <Clock className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-3 text-lg">Cần phản hồi nhanh</h3>
                        <ul className="text-sm text-slate-600 space-y-2">
                          <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />Lead cần được xử lý ngay</li>
                          <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />Sale tư vấn nhanh, chính xác</li>
                          <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />CSKH giải quyết sự cố kịp thời</li>
                        </ul>
                      </div>
                      <div className="bg-white p-6 rounded-3xl border border-blue-100 shadow-sm shadow-blue-100/50">
                        <div className="p-3 bg-blue-50 text-blue-600 w-fit rounded-2xl mb-4">
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-3 text-lg">Cần chăm sóc sau bán</h3>
                        <ul className="text-sm text-slate-600 space-y-2">
                          <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />Hướng dẫn cài đặt/kích hoạt</li>
                          <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />Hỗ trợ lỗi kết nối</li>
                          <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />Nhắc gia hạn và đổi gói</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* 5. Luồng công việc chính */}
                  <section className="w-full mb-8">
                    <div className="mb-8 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">5</div>
                      <h2 className="text-2xl font-bold text-slate-900">Luồng công việc chính</h2>
                    </div>

                    <div className="relative">
                      <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-indigo-100 via-emerald-100 to-rose-100 -translate-y-1/2 hidden lg:block rounded-full" />
                      <div className="grid gap-6 lg:grid-cols-4">
                        <div className="relative z-10 bg-white p-6 rounded-3xl border border-indigo-200 shadow-lg shadow-indigo-100/40">
                          <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center mb-4 mx-auto border-4 border-white shadow-md">
                            <Megaphone className="w-5 h-5" />
                          </div>
                          <h3 className="font-bold text-slate-900 text-center mb-4">Thu hút khách</h3>
                          <ul className="text-sm text-slate-600 space-y-2">
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" /> Quảng cáo online</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" /> Social media và nội dung</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" /> Landing page, form, inbox</li>
                          </ul>
                        </div>

                        <div className="relative z-10 bg-white p-6 rounded-3xl border border-emerald-200 shadow-lg shadow-emerald-100/40">
                          <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mb-4 mx-auto border-4 border-white shadow-md">
                            <MessageSquare className="w-5 h-5" />
                          </div>
                          <h3 className="font-bold text-slate-900 text-center mb-4">Tư vấn & chốt đơn</h3>
                          <ul className="text-sm text-slate-600 space-y-2">
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Nhận lead chat, call</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Định vị nhu cầu, gợi ý gói</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> Giải thích ưu đãi, kích hoạt</li>
                          </ul>
                        </div>

                        <div className="relative z-10 bg-white p-6 rounded-3xl border border-blue-200 shadow-lg shadow-blue-100/40">
                          <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center mb-4 mx-auto border-4 border-white shadow-md">
                            <ShieldCheck className="w-5 h-5" />
                          </div>
                          <h3 className="font-bold text-slate-900 text-center mb-4">Hỗ trợ sau bán</h3>
                          <ul className="text-sm text-slate-600 space-y-2">
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" /> Kiểm tra nhận hàng</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" /> Hỗ trợ cài đặt, APN</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" /> Giải quyết sự cố cơ bản</li>
                          </ul>
                        </div>

                        <div className="relative z-10 bg-white p-6 rounded-3xl border border-rose-200 shadow-lg shadow-rose-100/40">
                          <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center mb-4 mx-auto border-4 border-white shadow-md">
                            <RefreshCcw className="w-5 h-5" />
                          </div>
                          <h3 className="font-bold text-slate-900 text-center mb-4">Tái khai thác khách</h3>
                          <ul className="text-sm text-slate-600 space-y-2">
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" /> Nhắc gia hạn đúng hạn</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" /> Upsell gói cao hơn</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" /> Khai thác giới thiệu</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              ) : (
                <div className="space-y-8 w-full animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="bg-gradient-to-br from-white to-slate-50 p-8 rounded-3xl border border-slate-200 shadow-xl border-t-4 border-t-blue-500">
                    <button onClick={() => goToTeam(null)} className="mb-8 text-blue-600 font-bold flex items-center gap-2 hover:text-blue-800 transition-colors bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-xl w-fit">
                      &larr; Quay lại danh sách tổ
                    </button>
                    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                      <div>
                        <h3 className="text-3xl font-bold mb-3">{teamDetails[activeTeam].title}</h3>
                        <p className="text-slate-600 mb-6">{teamDetails[activeTeam].objective}</p>
                        <div className="grid gap-6">
                          <div className="rounded-3xl bg-slate-50 p-6 border border-slate-200">
                            <h4 className="font-bold text-slate-900 mb-4">Nhiệm vụ chính</h4>
                            <ul className="space-y-3 text-slate-600 list-disc list-inside">
                              {teamDetails[activeTeam].tasks.map((task, i) => (
                                <li key={i}>{task}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-3xl bg-slate-50 p-6 border border-slate-200">
                            <h4 className="font-bold text-slate-900 mb-4">Vai trò chính trong tổ</h4>
                            <div className="space-y-5">
                              {teamDetails[activeTeam].roles.map((role, idx) => (
                                <div key={idx}>
                                  <h5 className="font-semibold text-slate-900 mb-2">{role.title}</h5>
                                  <p className="text-slate-600 mb-3">{role.description}</p>
                                  <ul className="space-y-2 text-slate-600 list-disc list-inside">
                                    {role.items.map((item, itemIdx) => (
                                      <li key={itemIdx}>{item}</li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-6">
                        <div className="rounded-3xl bg-blue-50 p-6 border border-blue-100">
                          <h4 className="font-bold text-blue-900 mb-4">Chỉ số đánh giá (KPI)</h4>
                          <ul className="space-y-3 text-slate-700 list-disc list-inside">
                            {teamDetails[activeTeam].kpis.map((kpi, i) => (
                              <li key={i}>{kpi}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-3xl bg-white p-6 border border-slate-200">
                          <h4 className="font-bold text-slate-900 mb-4">Tổng quan</h4>
                          <p className="text-slate-600 leading-relaxed">
                            {teamDetails[activeTeam].summary}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      );
    }

    const OTHER_DEPTS_DATA: Record<string, { title: string, objective: string, teams: (string | {name: string, desc: string})[], icon: any, color: string }> = {
      'hr-dept': {
        title: 'Hành chính – Nhân sự',
        objective: 'Tuyển đúng người, đào tạo nhanh, giữ người và chuẩn hóa vận hành nội quy nội bộ.',
        color: 'text-emerald-600 bg-emerald-100',
        icon: <Briefcase className="w-8 h-8" />,
        teams: [
          { name: 'Tuyển dụng', desc: 'Lập kế hoạch tuyển dụng, đăng tuyển, sơ vấn và phỏng vấn ứng viên các bộ phận.' },
          { name: 'Đào tạo nội bộ', desc: 'Lên chương trình hội nhập nhân sự mới, tổ chức các khóa nâng cao kỹ năng mềm, nghiệp vụ.' },
          { name: 'Hành chính văn phòng', desc: 'Quản lý thiết bị, văn phòng phẩm, chấm công, quản lý môi trường làm việc trực tiếp.' },
          { name: 'Quản lý hồ sơ nhân sự', desc: 'Quản lý hợp đồng lao động, bảo hiểm, đánh giá năng lực và các thủ tục nhân sự.' },
          { name: 'Văn hóa doanh nghiệp / nội quy', desc: 'Tổ chức sự kiện nội bộ, teambuilding, giám sát việc tuân thủ nội quy công ty.' }
        ]
      },
      'finance-dept': {
        title: 'Tài chính – Kế toán',
        objective: 'Kiểm soát dòng tiền, báo cáo lời lỗ và cập nhật lương thưởng doanh thu.',
        color: 'text-rose-600 bg-rose-100',
        icon: <DollarSign className="w-8 h-8" />,
        teams: [
          { name: 'Nhân viên kế toán tổng hợp', desc: 'Lập báo cáo tài chính, quyết toán thuế, đối soát số liệu tổng hợp toàn công ty.' },
          { name: 'Kế toán doanh thu', desc: 'Ghi nhận doanh thu từ các kênh, đối soát giao dịch thẻ, chuyển khoản ngân hàng.' },
          { name: 'Kế toán chi phí', desc: 'Theo dõi hạn mức ngân sách, kiểm soát và duyệt chi phí vận hành, marketing đúng quy định.' },
          { name: 'Kế toán công nợ', desc: 'Quản lý thu hồi công nợ khách hàng, đối soát và thanh toán công nợ nhà cung cấp/nhà mạng.' },
          { name: 'Theo dõi dòng tiền', desc: 'Lập kế hoạch thu chi, báo cáo Cashflow, cân đối ngoại tệ JPY - VND cập nhật hàng ngày.' },
          { name: 'Lương – thưởng – hoa hồng', desc: 'Chấm công, tính lương, thưởng KPI và hoa hồng cho Sale, CSKH chính xác hàng tháng.' }
        ]
      },
      'comms-dept': {
        title: 'Truyền thông & Thương hiệu',
        objective: 'Xây dựng hình ảnh chuyên nghiệp, Viral content và nhận diện thương hiệu cộng đồng người nước ngoài.',
        color: 'text-amber-600 bg-amber-100',
        icon: <Megaphone className="w-8 h-8" />,
        teams: [
          { name: 'Nhóm Content & PR (Viral)', desc: 'Sáng tạo nội dung trên Fanpage, Tiktok, báo chí kết nối với cộng đồng.' },
          { name: 'Nhóm Media & Thiết kế (Video, Ảnh)', desc: 'Quay chụp, dựng video, thiết kế hình ảnh cho quảng cáo và truyền thông.' },
          { name: 'Nhóm Quản trị Thương hiệu & Cộng đồng', desc: 'Xây dựng Group, hỗ trợ giải đáp thành viên, định vị hình ảnh thương hiệu trong cộng đồng.' },
          { name: 'Sản xuất ấn phẩm & POSM', desc: 'Thiết kế, in ấn bao bì, ấn phẩm đóng gói sản phẩm, standee, tờ rơi sự kiện.' },
          { name: 'Xử lý khủng hoảng truyền thông', desc: 'Theo dõi dư luận, kịp thời kiểm soát và xử lý các phản hồi tiêu cực trên mạng xã hội.' }
        ]
      },
      'technical': {
        title: 'Kỹ thuật – Vận hành hạ tầng',
        objective: 'Đảm bảo hoạt động hạ tầng, quản lý thiết bị, cấu hình SIM và hỗ trợ kỹ thuật chuyên sâu.',
        color: 'text-indigo-600 bg-indigo-100',
        icon: <Cpu className="w-8 h-8" />,
        teams: [
          { name: 'Nhóm quản lý SIM / nhà mạng / cấu hình gói', desc: 'Đăng ký SIM với nhà mạng, thiết lập và thay đổi gói cước theo nhu cầu khách hàng.' },
          { name: 'Nhóm hỗ trợ kỹ thuật khách hàng', desc: 'Hỗ trợ khách hàng xử lý lỗi kỹ thuật, mất kết nối, cài đặt APN nhanh chóng.' },
          { name: 'Nhóm quản lý thiết bị Pocket WiFi', desc: 'Kiểm tra, bảo trì, thay thế các thiết bị Pocket WiFi trước và sau khi khách hàng sử dụng.' },
          { name: 'Nhóm kiểm tra chất lượng / kích hoạt / đổi lỗi', desc: 'Test thiết bị và SIM trước xuất kho, tiếp nhận xử lý đổi trả bảo hành.' },
          { name: 'Nhóm vận hành kho thiết bị – SIM', desc: 'Quản lý tồn kho, nhập hàng, kiểm soát luân chuyển hàng hóa liên tục.' }
        ]
      }
    };

    if (activeDept && activeDept !== 'sales-mkt') {
      const deptData = OTHER_DEPTS_DATA[activeDept];
      return (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500 pb-12 w-full">
          <button onClick={() => goToDept(null)} className="mb-8 text-blue-600 font-bold flex items-center gap-2 hover:bg-blue-50 px-4 py-2 rounded-xl transition-colors w-fit">
            &larr; Quay lại sơ đồ công ty
          </button>

          {deptData ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden w-full">
              <div className="p-8 md:p-12 border-b border-slate-100 bg-slate-50 relative overflow-hidden">
                <div className="absolute right-0 top-0 opacity-5 -translate-y-10 translate-x-10 pointer-events-none hidden md:block">
                  {React.cloneElement(deptData.icon as React.ReactElement, { className: 'w-64 h-64' })}
                </div>
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className={`p-4 rounded-2xl shadow-sm ${deptData.color}`}>
                    {deptData.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">{deptData.title}</h2>
                    <p className="text-slate-600 max-w-2xl">{deptData.objective}</p>
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-12 relative overflow-hidden">
                <div className="absolute left-1/2 top-0 w-px bg-slate-100 h-full hidden md:block" />
                <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3 relative z-10 bg-white w-fit pr-4">
                  <Target className="w-6 h-6 text-blue-500" />
                  Cơ cấu Nhân sự
                </h3>
                <div className="grid md:grid-cols-2 gap-x-16 gap-y-6 relative z-10">
                  {deptData.teams.map((team, idx) => {
                    const isObj = typeof team === 'object' && team !== null;
                    const teamName = isObj ? (team as any).name : team;
                    const teamDesc = isObj ? (team as any).desc : null;
                    return (
                    <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow hover:-translate-y-0.5 group">
                      <div className="w-10 h-10 rounded-full bg-slate-50 shadow-sm border border-slate-100 text-blue-600 flex items-center justify-center font-bold shrink-0 mt-1 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 leading-snug mb-1.5">{teamName as string}</h4>
                        {teamDesc && <p className="text-sm text-slate-600 leading-relaxed">{teamDesc}</p>}
                      </div>
                    </div>
                  )})}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 bg-white rounded-3xl border border-slate-200 text-center w-full">
              <h2 className="text-2xl font-bold text-slate-900">Bộ phận: {DEPARTMENTS.find(d => d.id === activeDept)?.title}</h2>
              <p className="text-slate-500 mt-4">Nội dung chi tiết cho bộ phận này đang được cập nhật.</p>
            </div>
          )}
        </div>
      );
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Sidebar
        activeTab={activeTab}
        activeDept={activeDept}
        hrSubTab={hrSubTab}
        onLogout={handleLogout}
        user={user}
        allowedTabs={allowedTabs}
        isSystemAdmin={isSystemAdmin}
      />

      <main 
        ref={scrollContainerRef}
        className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto"
      >
        <div className="w-full max-w-[1800px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {/* Permission check for current tab */}
              {!hasPermission(activeTab) ? (
                <div className="flex flex-col items-center justify-center py-40 space-y-6">
                  <div className="p-6 bg-rose-100 text-rose-600 rounded-full shadow-lg shadow-rose-100">
                    <ShieldAlert className="w-16 h-16" />
                  </div>
                  <div className="text-center">
                    <h2 className="text-3xl font-bold text-slate-900">Truy cập bị từ chối</h2>
                    <p className="text-slate-500 mt-2 max-w-md mx-auto">Tài khoản của bạn không có quyền truy cập vào mục này. Vui lòng liên hệ quản trị viên để yêu cầu cấp quyền.</p>
                  </div>
                  <button onClick={() => navigate('/model')} className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all">
                    Quay lại Trang chủ
                  </button>
                </div>
              ) : (
                <>
                  {activeTab === 'model' && <ModelTab />}
                  {activeTab === 'hr' && (
                    <HRTab
                      selectedRole={restrictedView ? internalRoleId : activeRole}
                      setSelectedRole={restrictedView ? () => { } : setActiveRole}
                      setActiveTab={goToTab}
                      restricted={restrictedView}
                      hrSubTab={hrSubTab}
                      user={user}
                    />
                  )}

                  {activeTab === 'tasks' && <TaskManagementTab currentUser={user} />}
                  {activeTab === 'products' && <ProductsTab />}
                  {activeTab === 'users' && <UserManagementTab />}
                  {activeTab === 'accounts' && <AccountManagementTab />}
                </>
              )}
            </motion.div>

          </AnimatePresence>

          {/* Footer / Call to Action */}
          <footer className="mt-20 py-12 border-t border-slate-200 text-center">
            <p className="mt-8 text-slate-400 text-sm">
              © 2026 Hệ thống Quản trị Doanh nghiệp Online. Thiết kế chuyên biệt cho ngành Viễn thông tại Nhật.
            </p>
          </footer>
        </div>
      </main>

      <ScrollToTop scrollContainerRef={scrollContainerRef} />
    </div>
  );
}

export default function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <AppContent />
    </GoogleOAuthProvider>
  );
}
