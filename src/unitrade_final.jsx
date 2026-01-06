import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  GraduationCap, 
  Search, 
  Package, 
  PlusCircle, 
  LogOut, 
  Grid, 
  BookOpen, 
  Smartphone, 
  Armchair, 
  AlertCircle,
  Plus,
  Edit3,
  Trash2,
  PackageSearch,
  X,
  MessageCircle,
  User,
  Send,
  ChevronLeft,
  Mail,
  Calendar,
  MapPin,
  ChevronDown
} from 'lucide-react';

// --- Constants & Config ---

const CAMPUSES = [
  { id: 'LUMS', name: 'LUMS', domain: 'lums.edu.pk' },
  { id: 'BNU', name: 'BNU', domain: 'bnu.edu.pk' },
  { id: 'FAST', name: 'FAST-NUCES', domain: 'nu.edu.pk' }
];

const INITIAL_LISTINGS = [
  {
    id: 1,
    title: "Principles of Biology",
    price: 2500,
    category: "Textbooks",
    university: "LUMS",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800",
    sellerId: "other@lums.edu.pk",
    timestamp: "15 mins ago"
  },
  {
    id: 2,
    title: "MacBook Pro M1",
    price: 185000,
    category: "Electronics",
    university: "BNU",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800",
    sellerId: "student@bnu.edu.pk",
    timestamp: "1 hour ago"
  },
  {
    id: 3,
    title: "Green Velvet Sofa",
    price: 18000,
    category: "Furniture",
    university: "LUMS",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800",
    sellerId: "grad@lums.edu.pk",
    timestamp: "3 hours ago"
  },
  {
    id: 4,
    title: "Calculus Early Transcendentals",
    price: 4000,
    category: "Textbooks",
    university: "BNU",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800",
    sellerId: "math@bnu.edu.pk",
    timestamp: "5 hours ago"
  },
  {
    id: 5,
    title: "Study Lamp",
    price: 1500,
    category: "Furniture",
    university: "LUMS",
    image: "https://images.unsplash.com/photo-1534281303260-516d0046e7f1?auto=format&fit=crop&q=80&w=800",
    sellerId: "light@lums.edu.pk",
    timestamp: "1 day ago"
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All Items', icon: Grid },
  { id: 'Textbooks', label: 'Textbooks', icon: BookOpen },
  { id: 'Electronics', label: 'Electronics', icon: Smartphone },
  { id: 'Furniture', label: 'Furniture', icon: Armchair },
];

const MOCK_CHATS = [
  {
    id: 'chat_1',
    productId: 1,
    productTitle: "Principles of Biology",
    productImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800",
    otherUser: "other@lums.edu.pk",
    lastMessage: "Is this still available?",
    timestamp: "10:30 AM",
    messages: [
      { id: 1, text: "Hi, is this still available?", sender: "me", timestamp: "10:30 AM" },
      { id: 2, text: "Yes it is! When can you pick it up?", sender: "them", timestamp: "10:32 AM" }
    ]
  }
];

// --- Components ---

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "font-bold rounded-2xl transition-all transform active:scale-[0.98] flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-stone-900 text-white hover:bg-black shadow-lg shadow-stone-900/10",
    secondary: "bg-white text-stone-700 hover:bg-stone-50 border border-stone-200",
    accent: "bg-amber-600 text-white hover:bg-amber-700 shadow-lg shadow-amber-600/20",
    ghost: "bg-transparent text-stone-500 hover:bg-stone-100",
    danger: "bg-red-50 text-red-500 hover:bg-red-100"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const Input = ({ label, error, ...props }) => (
  <div className="w-full">
    {label && <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">{label}</label>}
    <input 
      className={`w-full bg-stone-50 border ${error ? 'border-red-500' : 'border-stone-200'} rounded-2xl py-3 px-5 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all text-sm font-medium`}
      {...props}
    />
    {error && (
      <p className="text-red-500 text-[11px] mt-2 flex items-center gap-1 font-semibold">
        <AlertCircle size={14} /> {error}
      </p>
    )}
  </div>
);

const AuthView = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    campusId: 'BNU'
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password, confirmPassword, campusId } = formData;
    
    // Get required domain for selected campus
    const selectedCampus = CAMPUSES.find(c => c.id === campusId);
    const requiredDomain = selectedCampus.domain;

    // Email Validation based on campus selection
    if (!email.toLowerCase().endsWith(`@${requiredDomain}`)) {
      setError(`For ${selectedCampus.name}, please use an @${requiredDomain} email.`);
      return;
    }

    if (!isLogin) {
      // Sign Up specific validation
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
    }

    // Success - in a real app this would hit an API
    onLogin(email, selectedCampus.id);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF9] flex items-center justify-center p-4 font-sans overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-100/40 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-stone-200/40 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div className="bg-white w-full max-w-md rounded-[3rem] p-8 md:p-12 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border border-stone-100 relative z-10 transition-all duration-500">
        <div className="text-center mb-8">
          <div className="inline-flex bg-stone-900 text-white p-4 rounded-3xl mb-6 shadow-xl shadow-stone-900/20">
            <GraduationCap size={32} />
          </div>
          <h2 className="text-3xl font-black text-stone-900 tracking-tight">UniTrade</h2>
          <p className="text-stone-500 mt-2 font-medium">
            {isLogin ? 'Sign in to your campus marketplace' : 'Create your student account'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="animate-in slide-in-from-top-4 duration-300">
              <Input 
                label="Full Name" 
                placeholder="Ali Khan" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          {/* Campus Selection */}
          <div className="w-full">
            <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Select Your Campus</label>
            <div className="relative">
              <select 
                name="campusId"
                value={formData.campusId}
                onChange={handleChange}
                className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-5 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all text-sm font-bold appearance-none cursor-pointer"
              >
                {CAMPUSES.map(campus => (
                  <option key={campus.id} value={campus.id}>{campus.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" size={18} />
            </div>
          </div>
          
          <Input 
            label="University Email" 
            placeholder={`e.g. name@${CAMPUSES.find(c => c.id === formData.campusId).domain}`}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={error && (error.includes('email') || error.includes('@')) ? error : ''}
            required
          />
          
          <Input 
            label="Password" 
            placeholder="••••••••" 
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={error && error.includes('Password') && !error.includes('match') ? error : ''}
            required
          />

          {!isLogin && (
            <div className="animate-in slide-in-from-top-4 duration-300">
              <Input 
                label="Confirm Password" 
                placeholder="••••••••" 
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={error && error.includes('match') ? error : ''}
                required
              />
            </div>
          )}

          <Button type="submit" className="w-full py-4 text-lg mt-6">
            {isLogin ? 'Sign In' : 'Create Account'}
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-stone-400 font-medium">
          {isLogin ? "New to UniTrade?" : "Already have an account?"} 
          <span 
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setFormData({ ...formData, name: '', email: '', password: '', confirmPassword: '' });
            }}
            className="text-amber-600 font-bold cursor-pointer hover:underline ml-1"
          >
            {isLogin ? "Create Account" : "Sign In"}
          </span>
        </div>
      </div>
    </div>
  );
};

// ... Rest of the application components (CreateListingModal, ProductCard, ChatView, ProfileView, App) remain largely the same, but updated handleLogin in App to receive campusId ...

const CreateListingModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: 'Textbooks',
    image: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: parseInt(formData.price),
      timestamp: 'Just now'
    });
    setFormData({ title: '', price: '', category: 'Textbooks', image: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-black text-stone-900">Sell an Item</h2>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
            <X size={24} className="text-stone-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="Item Title" 
            placeholder="e.g. Calculus Textbook" 
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required
          />
          
          <div className="grid grid-cols-2 gap-4">
            <Input 
              label="Price (Rs)" 
              type="number" 
              placeholder="2500" 
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
              required
            />
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Category</label>
              <div className="relative">
                <select 
                  className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-5 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all text-sm font-medium appearance-none"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  {CATEGORIES.filter(c => c.id !== 'all').map(c => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" size={16} />
              </div>
            </div>
          </div>

          <Input 
            label="Image URL" 
            placeholder="https://..." 
            value={formData.image}
            onChange={(e) => setFormData({...formData, image: e.target.value})}
          />
          
          <div className="pt-2">
            <Button type="submit" variant="accent" className="w-full py-4 text-lg">
              Post Listing
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ProductCard = ({ product, isOwner, onDelete, onMessage }) => (
  <div className="group bg-white rounded-[2.5rem] p-4 flex flex-col border border-stone-100 hover:border-stone-200 hover:shadow-2xl hover:shadow-stone-900/5 transition-all duration-300 hover:-translate-y-2">
    <div className="relative h-64 w-full bg-stone-100 rounded-[2rem] overflow-hidden mb-5">
      <img 
        src={product.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800'} 
        alt={product.title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider text-stone-900 shadow-sm">
        {product.category}
      </div>
    </div>
    
    <div className="px-2 flex-1 flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-lg text-stone-900 leading-tight group-hover:text-amber-600 transition-colors pr-2">
          {product.title}
        </h3>
        <span className="text-xl font-black text-stone-900 whitespace-nowrap">
          {product.price.toLocaleString()}
        </span>
      </div>
      
      <div className="flex items-center gap-2 text-stone-400 text-[10px] font-bold uppercase tracking-widest mb-6">
        <span className={product.university === 'LUMS' ? 'text-green-600' : product.university === 'BNU' ? 'text-blue-600' : 'text-red-600'}>
          {product.university}
        </span>
        <span>•</span>
        <span>{product.timestamp}</span>
      </div>

      <div className="mt-auto">
        {isOwner ? (
          <Button variant="danger" className="w-full py-3" onClick={() => onDelete(product.id)}>
            <Trash2 size={16} /> Delete
          </Button>
        ) : (
          <Button 
            variant="secondary" 
            className="w-full py-3 group-hover:bg-stone-900 group-hover:text-white group-hover:border-stone-900"
            onClick={() => onMessage(product)}
          >
            Message Seller
          </Button>
        )}
      </div>
    </div>
  </div>
);

const ProfileView = ({ user, listings }) => {
  const userListings = listings.filter(l => l.sellerId === user.email);
  const totalValue = userListings.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="max-w-[800px] mx-auto py-8 px-4">
      <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl shadow-stone-900/5 border border-stone-100">
        <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
          <div className="w-32 h-32 rounded-full bg-stone-100 border-4 border-white shadow-lg overflow-hidden shrink-0">
             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} className="w-full h-full object-cover" />
          </div>
          <div className="text-center md:text-left flex-1">
            <h1 className="text-3xl font-black text-stone-900 tracking-tight mb-2">{user.email.split('@')[0]}</h1>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <span className="px-4 py-1.5 bg-amber-50 text-amber-700 rounded-full text-xs font-bold uppercase tracking-widest border border-amber-100">
                {user.university} Student
              </span>
              <span className="px-4 py-1.5 bg-stone-50 text-stone-500 rounded-full text-xs font-bold flex items-center gap-1 border border-stone-100">
                <Mail size={14} /> {user.email}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-stone-50 p-6 rounded-[2.5rem] text-center border border-stone-100">
            <div className="text-3xl font-black text-stone-900 mb-1">{userListings.length}</div>
            <div className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Active Listings</div>
          </div>
          <div className="bg-stone-50 p-6 rounded-[2.5rem] text-center border border-stone-100">
            <div className="text-3xl font-black text-stone-900 mb-1">0</div>
            <div className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Items Sold</div>
          </div>
          <div className="bg-stone-50 p-6 rounded-[2.5rem] text-center border border-stone-100">
            <div className="text-xl font-black text-stone-900 mb-1">Rs. {totalValue.toLocaleString()}</div>
            <div className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Inventory</div>
          </div>
        </div>

        <div className="border-t border-stone-100 pt-8">
          <h2 className="text-xl font-bold text-stone-900 mb-6">About Account</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div className="flex items-center gap-4 p-5 rounded-[2rem] hover:bg-stone-50 transition-colors border border-transparent hover:border-stone-100">
               <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                 <Calendar size={18} />
               </div>
               <div>
                 <p className="text-xs font-black text-stone-400 uppercase tracking-widest">Joined</p>
                 <p className="text-sm font-bold text-stone-900">Sept 2023</p>
               </div>
             </div>
             <div className="flex items-center gap-4 p-5 rounded-[2rem] hover:bg-stone-50 transition-colors border border-transparent hover:border-stone-100">
               <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                 <MapPin size={18} />
               </div>
               <div>
                 <p className="text-xs font-black text-stone-400 uppercase tracking-widest">Campus</p>
                 <p className="text-sm font-bold text-stone-900">{user.university}</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChatView = ({ chats, activeChatId, onSelectChat, onSendMessage, userEmail }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);
  
  const activeChat = chats.find(c => c.id === activeChatId);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeChat?.messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(activeChatId, newMessage);
      setNewMessage('');
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto h-[calc(100vh-10rem)] bg-white rounded-[3rem] shadow-sm border border-stone-200 overflow-hidden flex">
      {/* Sidebar remains the same */}
      <div className={`w-full md:w-80 border-r border-stone-100 flex flex-col ${activeChat ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-8 border-b border-stone-100">
          <h2 className="text-2xl font-black text-stone-900 tracking-tight">Chats</h2>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {chats.length > 0 ? (
            chats.map(chat => (
              <button
                key={chat.id}
                onClick={() => onSelectChat(chat.id)}
                className={`w-full p-6 flex items-center gap-4 hover:bg-stone-50 transition-all border-b border-stone-50 ${activeChatId === chat.id ? 'bg-amber-50/50' : ''}`}
              >
                <div className="w-14 h-14 rounded-2xl bg-stone-200 overflow-hidden shrink-0 shadow-sm">
                  <img src={chat.productImage} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 text-left overflow-hidden">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-stone-900 text-sm truncate pr-2">{chat.otherUser.split('@')[0]}</h3>
                    <span className="text-[10px] text-stone-400 font-bold">{chat.timestamp}</span>
                  </div>
                  <p className="text-xs text-stone-500 truncate font-medium">{chat.lastMessage}</p>
                </div>
              </button>
            ))
          ) : (
            <div className="p-12 text-center text-stone-300">
              <MessageCircle className="mx-auto mb-4 w-12 h-12 opacity-20" />
              <p className="text-xs font-black uppercase tracking-widest">No chats found</p>
            </div>
          )}
        </div>
      </div>

      {activeChat ? (
        <div className="flex-1 flex flex-col bg-stone-50/30">
          <div className="p-5 bg-white border-b border-stone-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => onSelectChat(null)} className="md:hidden p-2 hover:bg-stone-100 rounded-full transition-colors">
                <ChevronLeft size={20} />
              </button>
              <div className="w-10 h-10 rounded-full overflow-hidden border border-stone-100">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${activeChat.otherUser}`} />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 text-sm">{activeChat.otherUser}</h3>
                <p className="text-[10px] text-stone-400 font-black uppercase tracking-widest">{activeChat.productTitle}</p>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            {activeChat.messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] rounded-[1.5rem] p-4 text-sm font-medium ${
                  msg.sender === 'me' 
                    ? 'bg-stone-900 text-white rounded-br-none shadow-lg shadow-stone-900/10' 
                    : 'bg-white border border-stone-200 text-stone-700 rounded-bl-none'
                }`}>
                  <p>{msg.text}</p>
                  <p className={`text-[10px] mt-2 font-black uppercase tracking-tighter opacity-40`}>
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-6 bg-white border-t border-stone-100">
            <form onSubmit={handleSend} className="flex gap-3">
              <input 
                type="text" 
                placeholder="Type your message..." 
                className="flex-1 bg-stone-50 border border-stone-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 text-sm font-medium transition-all"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <Button type="submit" variant="primary" className="w-14 h-14 !rounded-2xl !p-0">
                <Send size={20} />
              </Button>
            </form>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center flex-col text-stone-200">
          <MessageCircle size={80} className="mb-4 opacity-10" />
          <p className="font-black text-sm uppercase tracking-[0.2em]">Select a chat to begin</p>
        </div>
      )}
    </div>
  );
};

// --- App Container ---

const App = () => {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('marketplace');
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [chats, setChats] = useState(MOCK_CHATS);
  const [activeChatId, setActiveChatId] = useState(null);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);


  const filteredListings = useMemo(() => {
    return listings.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [listings, searchQuery, selectedCategory]);

  const myListings = useMemo(() => {
    return listings.filter(item => item.sellerId === user?.email);
  }, [listings, user]);

  const handleLogin = (email, campusId) => {
    setUser({ email, university: campusId });
  };

  const handleLogout = () => {
    setUser(null);
    setView('marketplace');
    setActiveChatId(null);
  };

  const handleCreateListing = (newItem) => {
    const listing = {
      id: Date.now(),
      ...newItem,
      university: user.university,
      sellerId: user.email,
    };
    setListings([listing, ...listings]);
  };

  const handleDeleteListing = (id) => {
    setListings(listings.filter(item => item.id !== id));
  };

  const handleMessageSeller = (product) => {
    if (product.sellerId === user.email) return;
    const existingChat = chats.find(c => c.productId === product.id && c.otherUser === product.sellerId);
    if (existingChat) {
      setActiveChatId(existingChat.id);
      setView('chat');
    } else {
      const newChat = {
        id: `chat_${Date.now()}`,
        productId: product.id,
        productTitle: product.title,
        productImage: product.image,
        otherUser: product.sellerId,
        lastMessage: "Started conversation",
        timestamp: "Just now",
        messages: []
      };
      setChats([newChat, ...chats]);
      setActiveChatId(newChat.id);
      setView('chat');
    }
  };

  const handleSendMessage = (chatId, text) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          lastMessage: text,
          timestamp,
          messages: [...chat.messages, { id: Date.now(), text, sender: 'me', timestamp }]
        };
      }
      return chat;
    }));
  };

  if (!user) return <AuthView onLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-[#FCFBF7] text-stone-900 font-sans antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-stone-100">
        <div className="max-w-[1440px] mx-auto px-6 h-20 flex justify-between items-center">
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => setView('marketplace')}
          >
            <div className="bg-stone-900 text-white p-2.5 rounded-xl group-hover:bg-amber-600 transition-colors">
              <GraduationCap size={24} />
            </div>
            <span className="text-2xl font-black tracking-tight text-stone-900 hidden md:block">UniTrade</span>
          </div>

          <div className="flex items-center gap-4">
            <button
  onClick={() => setMobileCategoriesOpen(!mobileCategoriesOpen)}
  className="lg:hidden p-2 rounded-xl border border-stone-200 bg-white text-stone-900"
>
  <Grid size={20} />
</button>

           <button 
  onClick={() => setView('my-listings')}
  className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-all text-xs ${
    view === 'my-listings'
      ? 'bg-stone-900 text-white'
      : 'text-stone-900 hover:bg-stone-100'
  }`}
>
  <Package size={16} /> Listings
</button>

            <button 
              onClick={() => setView('chat')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold transition-all text-xs ${view === 'chat' ? 'bg-stone-100 text-stone-900' : 'text-stone-500 hover:bg-stone-50'}`}
            >
              <MessageCircle size={16} /> <span className="hidden sm:inline">Inbox</span>
            </button>
            <Button variant="accent" onClick={() => setIsModalOpen(true)} className="px-5 py-2.5 rounded-full text-xs">
              <PlusCircle size={16} /> Sell
            </Button>
            <div className="h-8 w-[1px] bg-stone-100 mx-2" />
            <div className="flex items-center gap-1">
              <button onClick={() => setView('profile')} className="w-9 h-9 rounded-full bg-stone-100 border border-stone-200 overflow-hidden shadow-sm">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} />
              </button>
              <button onClick={handleLogout} className="p-2 text-stone-300 hover:text-red-500 transition-colors">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-[1440px] mx-auto px-6 py-10">
        {view === 'marketplace' ? (
           <div className="flex flex-col lg:flex-row gap-12">
            <aside className="hidden lg:block w-64 flex-shrink-0">
               <div className="sticky top-28 space-y-10">
                  <div>
                    <h3 className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] mb-6">Categories</h3>
                    <div className="space-y-2">
                      {CATEGORIES.map(category => (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all font-bold text-sm ${
                            selectedCategory === category.id 
                              ? 'bg-stone-900 text-white shadow-xl shadow-stone-900/10' 
                              : 'text-stone-500 hover:bg-white hover:text-stone-900 hover:shadow-md'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <category.icon size={18} />
                            {category.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="p-8 bg-stone-900 rounded-[2.5rem] text-white">
                     <p className="text-xs font-black uppercase tracking-widest text-amber-500 mb-2">Verified Only</p>
                     <h4 className="font-bold text-lg mb-4 leading-tight">Safety first for {user.university}</h4>
                     <p className="text-xs text-stone-400 leading-relaxed font-medium">All sellers are verified students using university emails.</p>
                  </div>
               </div>
            </aside>
            
            <main className="flex-1">
              <div className="mb-12">
                <p className="text-stone-400 font-bold uppercase tracking-widest text-xs">Campus Essentials / {user.university}</p>
                <div className="mt-8 flex gap-4 max-w-xl">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" size={18} />
                    <input 
                      type="text" 
                      placeholder="Search listings..." 
                      className="w-full bg-white border border-stone-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-4 focus:ring-amber-500/10 transition-all font-medium text-sm"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredListings.map(item => (
                  <ProductCard key={item.id} product={item} isOwner={item.sellerId === user.email} onDelete={handleDeleteListing} onMessage={handleMessageSeller} />
                ))}
              </div>
            </main>
           </div>
        ) : view === 'my-listings' ? (
           <div className="max-w-4xl mx-auto">
             <h1 className="text-4xl font-black mb-10">My Listings</h1>
             <div className="space-y-4">
               {myListings.map(item => (
                 <div key={item.id} className="bg-white p-5 rounded-[2.5rem] flex items-center gap-6 border border-stone-100 shadow-sm">
                   <img src={item.image} className="w-24 h-24 rounded-2xl object-cover" />
                   <div className="flex-1">
                     <h3 className="font-bold text-lg">{item.title}</h3>
                     <p className="text-xs text-stone-400 font-bold uppercase tracking-widest">{item.category}</p>
                   </div>
                   <div className="text-xl font-black">Rs. {item.price}</div>
                   <button onClick={() => handleDeleteListing(item.id)} className="p-4 rounded-2xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all">
                     <Trash2 size={20} />
                   </button>
                 </div>
               ))}
             </div>
           </div>
        ) : view === 'profile' ? (
          <ProfileView user={user} listings={listings} />
        ) : (
          <ChatView chats={chats} activeChatId={activeChatId} onSelectChat={setActiveChatId} onSendMessage={handleSendMessage} userEmail={user.email} />
        )}
      </div>

      <CreateListingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleCreateListing} />
    </div>
  );
};

export default App;