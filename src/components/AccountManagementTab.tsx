import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { API_BASE_URL } from '../apiConfig';
import {
  KeyRound, Shield, Mail, Phone, Copy, Eye, EyeOff,
  Plus, Trash2, Edit2, Check, X, Search, RefreshCw,
  AlertCircle, Lock, Smartphone, Code2, ChevronDown,
  ChevronRight, ExternalLink, ShieldCheck, Save, Timer
} from 'lucide-react';

interface ApiCredential {
  key: string;
  secret: string;
  service: string;
}

interface Account {
  id: string;
  name: string;
  account_type: string;
  login_url: string;
  username: string;
  password: string;
  twofa_secret: string;
  recovery_email: string;
  recovery_email_password: string;
  recovery_phone: string;
  backup_codes: string[];
  api_key: string;
  api_secret: string;
  api_credentials: ApiCredential[];
  notes: string;
  category: string;
  created_at: string;
  updated_at: string;
}

const EMPTY_API_CREDENTIAL: ApiCredential = { key: '', secret: '', service: '' };

const ACCOUNT_TYPES = [
  'Facebook', 'Google', 'TikTok', 'Instagram', 'Twitter / X', 'LinkedIn',
  'Zalo', 'Telegram', 'Discord', 'Shopee', 'Lazada',
  'Gmail', 'Outlook', 'Yahoo Mail',
  'Facebook Ads', 'Google Ads', 'TikTok Ads',
  'Cloudflare', 'Namecheap', 'GoDaddy',
  'GitHub', 'Vercel', 'AWS', 'aaPanel',
  'ChatGPT / OpenAI', 'Gemini / Google AI',
  'Canva', 'Figma', 'Notion',
  'Khác',
];

const CATEGORIES = [
  { id: 'all', label: 'Tất cả', icon: <Shield className="w-4 h-4" /> },
  { id: 'social', label: 'Mạng xã hội', icon: <ExternalLink className="w-4 h-4" /> },
  { id: 'ads', label: 'Quảng cáo', icon: <ExternalLink className="w-4 h-4" /> },
  { id: 'email', label: 'Email', icon: <Mail className="w-4 h-4" /> },
  { id: 'api', label: 'API & Tools', icon: <Code2 className="w-4 h-4" /> },
  { id: 'hosting', label: 'Hosting & Server', icon: <Lock className="w-4 h-4" /> },
  { id: 'other', label: 'Khác', icon: <KeyRound className="w-4 h-4" /> },
];

const EMPTY_ACCOUNT: Omit<Account, 'id' | 'created_at' | 'updated_at'> = {
  name: '', account_type: '', login_url: '', username: '', password: '', twofa_secret: '',
  recovery_email: '', recovery_email_password: '', recovery_phone: '', backup_codes: [],
  api_key: '', api_secret: '', api_credentials: [{ ...EMPTY_API_CREDENTIAL }], notes: '', category: 'other',
};

const MaskedField = ({ value, label }: { value: string; label: string }) => {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  if (!value) return <span className="text-xs text-slate-400 italic">Chưa thiết lập</span>;

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex items-center gap-2">
      <code className="flex-1 px-3 py-1.5 bg-slate-100 rounded-lg text-xs font-mono text-slate-700 truncate select-all">
        {visible ? value : '••••••••••••'}
      </code>
      <button onClick={() => setVisible(!visible)} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors" title={visible ? 'Ẩn' : 'Hiện'}>
        {visible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
      </button>
      <button onClick={handleCopy} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-blue-600 transition-colors" title="Sao chép">
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
};

// ─── TOTP Generator (RFC 6238) ─────────────────────────────────────────────
function base32Decode(encoded: string): Uint8Array {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const cleaned = encoded.replace(/[\s=-]/g, '').toUpperCase();
  let bits = '';
  for (const c of cleaned) {
    const val = alphabet.indexOf(c);
    if (val === -1) continue;
    bits += val.toString(2).padStart(5, '0');
  }
  const bytes = new Uint8Array(Math.floor(bits.length / 8));
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2);
  }
  return bytes;
}

async function generateTOTP(secret: string, period = 30, digits = 6): Promise<string> {
  try {
    const keyBytes = base32Decode(secret);
    const epoch = Math.floor(Date.now() / 1000);
    const counter = Math.floor(epoch / period);

    const counterBytes = new Uint8Array(8);
    let tmp = counter;
    for (let i = 7; i >= 0; i--) {
      counterBytes[i] = tmp & 0xff;
      tmp = Math.floor(tmp / 256);
    }

    const key = await crypto.subtle.importKey(
      'raw', keyBytes, { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']
    );
    const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, counterBytes));

    const offset = sig[sig.length - 1] & 0x0f;
    const binary =
      ((sig[offset] & 0x7f) << 24) |
      ((sig[offset + 1] & 0xff) << 16) |
      ((sig[offset + 2] & 0xff) << 8) |
      (sig[offset + 3] & 0xff);

    const otp = (binary % Math.pow(10, digits)).toString().padStart(digits, '0');
    return otp;
  } catch {
    return '------';
  }
}

const TotpDisplay = ({ secret }: { secret: string }) => {
  const [code, setCode] = useState('------');
  const [timeLeft, setTimeLeft] = useState(30);
  const [copied, setCopied] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!secret) return;

    const update = async () => {
      const now = Math.floor(Date.now() / 1000);
      setTimeLeft(30 - (now % 30));
      const otp = await generateTOTP(secret);
      setCode(otp);
    };

    update();
    intervalRef.current = setInterval(update, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [secret]);

  if (!secret) return <span className="text-xs text-slate-400 italic">Chưa có 2FA Secret</span>;

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const progress = (timeLeft / 30) * 100;
  const isUrgent = timeLeft <= 5;

  return (
    <div className="flex items-center gap-3">
      <div className={`relative flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all duration-300 ${
        isUrgent
          ? 'border-red-300 bg-red-50'
          : 'border-emerald-200 bg-emerald-50'
      }`}>
        <code className={`text-2xl font-bold font-mono tracking-[0.3em] transition-colors duration-300 ${
          isUrgent ? 'text-red-600' : 'text-emerald-700'
        }`}>
          {code.slice(0, 3)} {code.slice(3)}
        </code>
        <div className="flex flex-col items-center ml-2">
          <div className="w-8 h-8 relative">
            <svg className="w-8 h-8 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15" fill="none" stroke="#e2e8f0" strokeWidth="3" />
              <circle
                cx="18" cy="18" r="15" fill="none"
                stroke={isUrgent ? '#ef4444' : '#10b981'}
                strokeWidth="3"
                strokeDasharray={`${progress * 0.9425} 94.25`}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-linear"
              />
            </svg>
            <span className={`absolute inset-0 flex items-center justify-center text-[10px] font-bold ${
              isUrgent ? 'text-red-600' : 'text-emerald-600'
            }`}>
              {timeLeft}
            </span>
          </div>
        </div>
      </div>
      <button
        onClick={handleCopy}
        className={`p-2.5 rounded-xl transition-all ${
          copied
            ? 'bg-emerald-100 text-emerald-600'
            : 'bg-slate-100 text-slate-500 hover:bg-violet-100 hover:text-violet-600'
        }`}
        title="Sao chép mã 2FA"
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      </button>
    </div>
  );
};

const normalizeApiCredentials = (account: Partial<Account>): ApiCredential[] => {
  let rawCredentials: unknown = account.api_credentials;

  if (typeof rawCredentials === 'string') {
    try {
      rawCredentials = JSON.parse(rawCredentials);
    } catch {
      rawCredentials = [];
    }
  }

  const credentials = Array.isArray(rawCredentials) ? rawCredentials : [];
  const normalized = credentials
    .map((item: any) => ({
      key: String(item?.key || '').trim(),
      secret: String(item?.secret || '').trim(),
      service: String(item?.service || '').trim(),
    }))
    .filter(api => api.key || api.secret || api.service);

  if (normalized.length > 0) return normalized;
  if (account.api_key || account.api_secret) {
    return [{
      key: account.api_key || '',
      secret: account.api_secret || '',
      service: '',
    }];
  }

  return [];
};

export const AccountManagementTab = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);
  const [formData, setFormData] = useState(EMPTY_ACCOUNT);
  const [saveLoading, setSaveLoading] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [backupCodeInput, setBackupCodeInput] = useState('');

  const fetchAccounts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/accounts`);
      if (res.ok) {
        const data = await res.json();
        setAccounts(data);
      }
    } catch (err) {
      console.error('Failed to fetch accounts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAccounts(); }, []);

  const handleOpenModal = (account?: Account) => {
    if (account) {
      const apiCredentials = normalizeApiCredentials(account);
      setEditingAccount(account);
      setFormData({
        name: account.name || '', account_type: account.account_type || '',
        login_url: account.login_url || '',
        username: account.username || '', password: account.password || '',
        twofa_secret: account.twofa_secret || '', recovery_email: account.recovery_email || '',
        recovery_email_password: account.recovery_email_password || '',
        recovery_phone: account.recovery_phone || '', backup_codes: account.backup_codes || [],
        api_key: '', api_secret: '', api_credentials: apiCredentials.length > 0 ? apiCredentials : [{ ...EMPTY_API_CREDENTIAL }],
        notes: account.notes || '', category: account.category || 'other',
      });
    } else {
      setEditingAccount(null);
      setFormData({ ...EMPTY_ACCOUNT });
    }
    setBackupCodeInput('');
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveLoading(true);
    try {
      const apiCredentials = normalizeApiCredentials(formData);
      const primaryApi = apiCredentials[0] || { key: '', secret: '', service: '' };
      const fallbackName = apiCredentials.find(api => api.service)?.service || (primaryApi.key ? `API ${primaryApi.key.slice(0, 12)}` : '');
      const fallbackUsername = formData.username.trim() || (primaryApi.key ? `api:${primaryApi.key.slice(0, 12)}` : '');

      if (!formData.name.trim() && !fallbackUsername && apiCredentials.length === 0) {
        throw new Error('Vui lòng nhập ít nhất một thông tin tài khoản hoặc API.');
      }

      const payload = {
        ...formData,
        name: formData.name.trim() || fallbackName,
        username: fallbackUsername,
        api_credentials: apiCredentials,
        api_key: primaryApi.key,
        api_secret: primaryApi.secret,
      };
      const url = editingAccount
        ? `${API_BASE_URL}/api/accounts/${editingAccount.id}`
        : `${API_BASE_URL}/api/accounts`;
      const method = editingAccount ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        let message = 'Không lưu được tài khoản';
        const responseText = await res.text();
        try {
          const data = JSON.parse(responseText);
          message = data.details || data.error || message;
        } catch {
          if (responseText) message = responseText;
        }
        throw new Error(message);
      }
      await fetchAccounts();
      setIsModalOpen(false);
    } catch (err: any) {
      alert('Lỗi: ' + err.message);
    } finally {
      setSaveLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa tài khoản này?')) return;
    try {
      await fetch(`${API_BASE_URL}/api/accounts/${id}`, { method: 'DELETE' });
      await fetchAccounts();
    } catch (err: any) { alert(err.message); }
  };

  const addBackupCode = () => {
    if (!backupCodeInput.trim()) return;
    setFormData(prev => ({ ...prev, backup_codes: [...prev.backup_codes, backupCodeInput.trim()] }));
    setBackupCodeInput('');
  };

  const removeBackupCode = (idx: number) => {
    setFormData(prev => ({ ...prev, backup_codes: prev.backup_codes.filter((_, i) => i !== idx) }));
  };

  const addApiCredential = () => {
    setFormData(prev => ({
      ...prev,
      api_credentials: [...prev.api_credentials, { ...EMPTY_API_CREDENTIAL }],
    }));
  };

  const updateApiCredential = (idx: number, field: keyof ApiCredential, value: string) => {
    setFormData(prev => ({
      ...prev,
      api_credentials: prev.api_credentials.map((api, i) => (
        i === idx ? { ...api, [field]: value } : api
      )),
    }));
  };

  const removeApiCredential = (idx: number) => {
    setFormData(prev => ({
      ...prev,
      api_credentials: prev.api_credentials.filter((_, i) => i !== idx),
    }));
  };

  const filtered = accounts.filter(a => {
    const q = searchQuery.toLowerCase();
    const apiCredentials = normalizeApiCredentials(a);
    const matchSearch = (a.name || '').toLowerCase().includes(q) || (a.username || '').toLowerCase().includes(q) || (a.account_type || '').toLowerCase().includes(q) || (a.notes || '').toLowerCase().includes(q) || apiCredentials.some(api => api.service.toLowerCase().includes(q) || api.key.toLowerCase().includes(q));
    const matchCat = categoryFilter === 'all' || a.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const getAccountTitle = (account: Account, apiCredentials: ApiCredential[]) => {
    return account.name || apiCredentials.find(api => api.service)?.service || account.username || 'API chưa đặt tên';
  };

  const getCategoryLabel = (id: string) => CATEGORIES.find(c => c.id === id)?.label || 'Khác';
  const getCategoryColor = (id: string) => {
    const colors: Record<string, string> = {
      social: 'bg-blue-100 text-blue-700', ads: 'bg-amber-100 text-amber-700',
      email: 'bg-emerald-100 text-emerald-700', api: 'bg-violet-100 text-violet-700',
      hosting: 'bg-rose-100 text-rose-700', other: 'bg-slate-100 text-slate-700',
    };
    return colors[id] || colors.other;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-16">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <KeyRound className="w-8 h-8 text-violet-600" />
            Quản lý Tài khoản
          </h2>
          <p className="text-slate-500 mt-2">Lưu trữ và quản lý thông tin tài khoản, bảo mật 2FA, API key và mã dự phòng.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="px-6 py-3 bg-violet-600 text-white rounded-2xl font-bold hover:bg-violet-700 transition-all flex items-center gap-2 shrink-0 shadow-lg shadow-violet-200">
          <Plus className="w-5 h-5" /> Thêm tài khoản
        </button>
      </header>

      {/* Filters */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input type="text" placeholder="Tìm kiếm theo tên, username..." className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-100 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => setCategoryFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${categoryFilter === cat.id ? 'bg-violet-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Account Cards */}
      {loading ? (
        <div className="text-center py-20 text-slate-400"><RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4" /> Đang tải...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
          <div className="p-4 bg-slate-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4"><KeyRound className="w-8 h-8 text-slate-400" /></div>
          <h3 className="text-xl font-bold text-slate-700 mb-2">{accounts.length === 0 ? 'Chưa có tài khoản nào' : 'Không tìm thấy kết quả'}</h3>
          <p className="text-sm text-slate-500">Bấm "Thêm tài khoản" để bắt đầu.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(account => {
            const isExpanded = expandedId === account.id;
            const apiCredentials = normalizeApiCredentials(account);
            const accountTitle = getAccountTitle(account, apiCredentials);
            return (
              <motion.div key={account.id} layout className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                {/* Card Header */}
                <div className="p-6 flex items-center gap-4 cursor-pointer" onClick={() => setExpandedId(isExpanded ? null : account.id)}>
                  <div className="p-3 bg-violet-100 text-violet-600 rounded-2xl shrink-0"><Lock className="w-5 h-5" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-bold text-slate-900 text-lg">{accountTitle}</h3>
                      {account.account_type && <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-100 text-indigo-700">{account.account_type}</span>}
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getCategoryColor(account.category)}`}>{getCategoryLabel(account.category)}</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5 truncate">{account.username || (apiCredentials.length > 0 ? `${apiCredentials.length} API` : 'Chưa có username')}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {account.twofa_secret && <span className="p-1.5 bg-emerald-100 rounded-lg" title="2FA bật"><ShieldCheck className="w-4 h-4 text-emerald-600" /></span>}
                    {apiCredentials.length > 0 && <span className="p-1.5 bg-blue-100 rounded-lg" title="Có API key"><Code2 className="w-4 h-4 text-blue-600" /></span>}
                    <button onClick={(e) => { e.stopPropagation(); handleOpenModal(account); }} className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-all"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={(e) => { e.stopPropagation(); handleDelete(account.id); }} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"><Trash2 className="w-4 h-4" /></button>
                    <motion.div animate={{ rotate: isExpanded ? 90 : 0 }}><ChevronRight className="w-5 h-5 text-slate-400" /></motion.div>
                  </div>
                </div>

                {/* Expanded Detail */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                      <div className="px-6 pb-6 border-t border-slate-100 pt-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                        {!account.name && (
                          <div>
                            <p className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Tên tài khoản</p>
                            <span className="text-xs text-slate-400 italic">Chưa thiết lập</span>
                          </div>
                        )}
                        <div>
                          <p className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Loại tài khoản</p>
                          <span className="text-sm text-slate-700 font-medium">{account.account_type || <span className="text-xs text-slate-400 italic">Chưa phân loại</span>}</span>
                        </div>
                        {account.login_url && (
                          <div>
                            <p className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">URL đăng nhập</p>
                            <a href={account.login_url} target="_blank" rel="noreferrer" className="text-sm text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-1.5 max-w-full">
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{account.login_url}</span>
                            </a>
                          </div>
                        )}
                        <div>
                          <p className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Tài khoản</p>
                          <MaskedField value={account.username} label="Username" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Mật khẩu</p>
                          <MaskedField value={account.password} label="Password" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">2FA Secret</p>
                          <MaskedField value={account.twofa_secret} label="2FA" />
                        </div>
                        {account.twofa_secret && (
                          <div className="md:col-span-2">
                            <p className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                              <Timer className="w-3.5 h-3.5" /> Mã 2FA hiện tại
                            </p>
                            <TotpDisplay secret={account.twofa_secret} />
                          </div>
                        )}
                        <div>
                          <p className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Email khôi phục</p>
                          {account.recovery_email ? <span className="text-sm text-slate-700">{account.recovery_email}</span> : <span className="text-xs text-slate-400 italic">Chưa thiết lập</span>}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Mật khẩu Email khôi phục</p>
                          <MaskedField value={account.recovery_email_password} label="Recovery Email Password" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">SĐT khôi phục</p>
                          {account.recovery_phone ? <span className="text-sm text-slate-700">{account.recovery_phone}</span> : <span className="text-xs text-slate-400 italic">Chưa thiết lập</span>}
                        </div>
                        {apiCredentials.length > 0 && (
                          <div className="md:col-span-2 space-y-3">
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">API</p>
                            {apiCredentials.map((api, i) => (
                              <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-x-5 gap-y-3 pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">
                                <div>
                                  <p className="text-[11px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">API Key</p>
                                  <MaskedField value={api.key} label="API Key" />
                                </div>
                                <div>
                                  <p className="text-[11px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">API Secret</p>
                                  <MaskedField value={api.secret} label="API Secret" />
                                </div>
                                <div>
                                  <p className="text-[11px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Dịch vụ</p>
                                  {api.service ? <span className="text-sm text-slate-700 font-medium">{api.service}</span> : <span className="text-xs text-slate-400 italic">Chưa ghi chú</span>}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        <div>
                          <p className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Mã dự phòng</p>
                          {account.backup_codes?.length > 0 ? (
                            <div className="flex flex-wrap gap-1.5">
                              {account.backup_codes.map((code, i) => <code key={i} className="px-2 py-1 bg-slate-100 rounded-lg text-xs font-mono text-slate-600 border border-slate-200">{code}</code>)}
                            </div>
                          ) : <span className="text-xs text-slate-400 italic">Chưa có</span>}
                        </div>
                        {account.notes && (
                          <div className="md:col-span-2">
                            <p className="text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Ghi chú</p>
                            <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">{account.notes}</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl max-h-[90vh] flex flex-col">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0 rounded-t-3xl">
                <h3 className="text-xl font-bold text-slate-900">{editingAccount ? 'Chỉnh sửa tài khoản' : 'Thêm tài khoản mới'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-full"><X className="w-5 h-5 text-slate-500" /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700">Tên tài khoản</label>
                    <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm" placeholder="VD: Facebook Công ty chính" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700">Danh mục</label>
                    <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 bg-white text-sm" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                      {CATEGORIES.filter(c => c.id !== 'all').map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700">Loại tài khoản</label>
                  <div className="flex gap-2">
                    <select className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 bg-white text-sm" value={ACCOUNT_TYPES.includes(formData.account_type) ? formData.account_type : '__custom__'} onChange={e => { if (e.target.value !== '__custom__') setFormData({ ...formData, account_type: e.target.value }); }}>
                      <option value="">-- Chọn loại tài khoản --</option>
                      {ACCOUNT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      {formData.account_type && !ACCOUNT_TYPES.includes(formData.account_type) && <option value="__custom__">Tùy chỉnh: {formData.account_type}</option>}
                    </select>
                    <input type="text" className="w-40 px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm" placeholder="Hoặc nhập tùy..." value={ACCOUNT_TYPES.includes(formData.account_type) ? '' : formData.account_type} onChange={e => setFormData({ ...formData, account_type: e.target.value })} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><ExternalLink className="w-4 h-4 text-blue-500" /> URL trang đăng nhập</label>
                  <input type="url" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm" placeholder="https://www.facebook.com/login" value={formData.login_url} onChange={e => setFormData({ ...formData, login_url: e.target.value })} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700">Username / Email đăng nhập</label>
                    <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm" value={formData.username} onChange={e => setFormData({ ...formData, username: e.target.value })} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700">Mật khẩu</label>
                    <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm font-mono" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-500" /> 2FA Secret Key</label>
                  <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm font-mono" placeholder="JBSWY3DPEHPK3PXP..." value={formData.twofa_secret} onChange={e => setFormData({ ...formData, twofa_secret: e.target.value })} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><Mail className="w-4 h-4 text-blue-500" /> Email khôi phục</label>
                    <input type="email" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm" value={formData.recovery_email} onChange={e => setFormData({ ...formData, recovery_email: e.target.value })} />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><Lock className="w-4 h-4 text-blue-500" /> Mật khẩu Email khôi phục</label>
                    <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm font-mono" value={formData.recovery_email_password} onChange={e => setFormData({ ...formData, recovery_email_password: e.target.value })} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><Phone className="w-4 h-4 text-emerald-500" /> SĐT khôi phục</label>
                  <input type="tel" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm" value={formData.recovery_phone} onChange={e => setFormData({ ...formData, recovery_phone: e.target.value })} />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700">Mã dự phòng (Backup Codes)</label>
                  <div className="flex gap-2">
                    <input type="text" className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm font-mono" placeholder="Nhập mã và bấm Thêm..." value={backupCodeInput} onChange={e => setBackupCodeInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addBackupCode(); } }} />
                    <button type="button" onClick={addBackupCode} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all">Thêm</button>
                  </div>
                  {formData.backup_codes.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.backup_codes.map((code, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 rounded-lg text-xs font-mono border border-slate-200">
                          {code}
                          <button type="button" onClick={() => removeBackupCode(i)} className="text-slate-400 hover:text-red-500"><X className="w-3 h-3" /></button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-sm font-bold text-slate-700 flex items-center gap-2"><Code2 className="w-4 h-4 text-violet-500" /> API</label>
                    <button type="button" onClick={addApiCredential} className="px-3 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all flex items-center gap-1.5">
                      <Plus className="w-4 h-4" /> Thêm API
                    </button>
                  </div>

                  <div className="space-y-3">
                    {formData.api_credentials.map((api, i) => (
                      <div key={i} className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_44px] gap-2 items-end">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500">API Key</label>
                          <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm font-mono" value={api.key} onChange={e => updateApiCredential(i, 'key', e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500">API Secret</label>
                          <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm font-mono" value={api.secret} onChange={e => updateApiCredential(i, 'secret', e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-500">Dịch vụ / ghi chú</label>
                          <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm" placeholder="VD: Facebook Ads" value={api.service} onChange={e => updateApiCredential(i, 'service', e.target.value)} />
                        </div>
                        <button type="button" onClick={() => removeApiCredential(i)} className="h-[42px] w-full md:w-11 inline-flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-all disabled:opacity-40 disabled:cursor-not-allowed" title="Xóa API" disabled={formData.api_credentials.length === 1}>
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700">Ghi chú</label>
                  <textarea rows={3} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-500 transition-all text-sm resize-none" placeholder="Thông tin bổ sung..." value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} />
                </div>

                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-6 py-3 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50" disabled={saveLoading}>Hủy</button>
                  <button type="submit" disabled={saveLoading} className="flex-1 px-6 py-3 bg-violet-600 text-white rounded-2xl font-bold hover:bg-violet-700 transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-70">
                    {saveLoading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                    {saveLoading ? 'Đang lưu...' : 'Lưu tài khoản'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
