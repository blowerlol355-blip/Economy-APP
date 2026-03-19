import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { Wallet, Users, ArrowUpRight, ArrowDownLeft, Receipt, Activity, Settings, Bell } from 'lucide-react';

const expenseData = [
  { name: '10 Mar', amount: 15 },
  { name: '11 Mar', amount: 65 },
  { name: '12 Mar', amount: 35 },
  { name: '13 Mar', amount: 95 },
  { name: '14 Mar', amount: 45 },
  { name: '15 Mar', amount: 120 },
  { name: '16 Mar', amount: 80 },
];

const participantsData = [
  { name: 'Tú', value: 350, color: '#3B82F6' },
  { name: 'Ana', value: 240, color: '#10B981' },
  { name: 'Carlos', value: 180, color: '#F59E0B' },
  { name: 'David', value: 120, color: '#8B5CF6' },
];

const recentActivity = [
  { id: 1, title: 'Cena en Pizzería', date: 'Hoy, 20:30', amount: 45.50, type: 'expense', icon: '🍕' },
  { id: 2, title: 'Ana te pagó', date: 'Ayer, 14:15', amount: 20.00, type: 'payment', icon: '💸' },
  { id: 3, title: 'Entradas Cine', date: 'Mar 14, 18:00', amount: 32.00, type: 'expense', icon: '🎟️' },
  { id: 4, title: 'Supermercado', date: 'Mar 12, 10:45', amount: 112.30, type: 'expense', icon: '🛒' },
];

export default function Dashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", bounce: 0.4 } }
  };

  return (
    <div className="min-h-screen bg-[#050B14] text-slate-200 font-sans selection:bg-blue-500/30 overflow-hidden relative">
      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-purple-600/10 blur-[100px] pointer-events-none" />

      {/* Navbar */}
      <nav className="border-b border-white/10 bg-white/5 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Activity size={18} className="text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">FairSplit</span>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-white/5">
                <Bell size={20} />
              </button>
              <button className="p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-white/5">
                <Settings size={20} />
              </button>
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center ml-2 border-2 border-slate-800 shadow-lg cursor-pointer">
                <span className="text-sm font-semibold text-white">Tú</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10 w-full overflow-hidden">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full"
        >
          
          {/* Header Section */}
          <motion.div variants={itemVariants} className="md:col-span-12 mb-2">
            <h1 className="text-3xl font-bold text-white tracking-tight">Hola, Visitante 👋</h1>
            <p className="text-slate-400 mt-1">Explora las increíbles capacidades de FairSplit a un solo vistazo.</p>
          </motion.div>

          {/* KPI Cards */}
          <motion.div variants={itemVariants} className="md:col-span-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"/>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <p className="text-sm font-medium text-slate-400">Balance Total</p>
                <h3 className="text-3xl font-bold text-white mt-1">+$180.50</h3>
              </div>
              <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
                <Wallet size={24} />
              </div>
            </div>
            <div className="flex items-center text-sm text-emerald-400 font-medium relative z-10">
              <ArrowUpRight size={16} className="mr-1" />
              <span>Te deben más de lo que debes</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="md:col-span-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"/>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <p className="text-sm font-medium text-slate-400">Tú Debes</p>
                <h3 className="text-3xl font-bold text-white mt-1">$45.00</h3>
              </div>
              <div className="p-3 bg-red-500/20 text-red-400 rounded-xl">
                <ArrowDownLeft size={24} />
              </div>
            </div>
            <div className="flex items-center text-sm text-slate-400 relative z-10">
              <span>A 2 personas</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="md:col-span-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"/>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <p className="text-sm font-medium text-slate-400">Gastos del Grupo</p>
                <h3 className="text-3xl font-bold text-white mt-1">$890.00</h3>
              </div>
              <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl">
                <Users size={24} />
              </div>
            </div>
            <div className="flex items-center justify-between text-sm relative z-10">
              <span className="text-slate-400">Este mes</span>
              <span className="text-xs bg-white/10 px-2 py-1 rounded-full text-slate-200">+12% vs pasado</span>
            </div>
          </motion.div>

          {/* Graph Section */}
          <motion.div variants={itemVariants} className="md:col-span-8 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl overflow-hidden w-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-white">Evolución de Gastos</h3>
              <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
                <option>Últimos 7 días</option>
                <option>Este mes</option>
                <option>Este año</option>
              </select>
            </div>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={expenseData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
                    itemStyle={{ color: '#E2E8F0' }}
                  />
                  <Area type="monotone" dataKey="amount" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Donut Chart & List */}
          <motion.div variants={itemVariants} className="md:col-span-4 flex flex-col gap-6">
            
            {/* Division Card */}
            <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl flex-1 w-full overflow-hidden">
              <h3 className="text-lg font-semibold text-white mb-2">División Actual</h3>
              <div className="h-[180px] relative w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={participantsData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {participantsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      itemStyle={{ color: '#E2E8F0', fontWeight: 'bold' }}
                      formatter={(value) => [`$${value}`, 'Acumulado']}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Total</span>
                  <span className="text-xl font-bold text-white">$890</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {participantsData.map(p => (
                  <div key={p.name} className="flex items-center text-sm">
                    <span className="w-2.5 h-2.5 rounded-full mr-2 shadow-sm" style={{ backgroundColor: p.color }}></span>
                    <span className="text-slate-300 font-medium">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

          {/* Recent Activity Full Width */}
          <motion.div variants={itemVariants} className="md:col-span-12 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl mt-2">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Receipt size={20} className="text-blue-400"/> Actividad Reciente
              </h3>
              <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors bg-blue-500/10 px-3 py-1.5 rounded-full">Ver todo</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-transparent hover:border-white/10 hover:shadow-lg cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-2xl shadow-inner border border-white/5 group-hover:scale-110 transition-transform">
                      {activity.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white group-hover:text-blue-200 transition-colors">{activity.title}</h4>
                      <p className="text-sm text-slate-400">{activity.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-lg ${activity.type === 'expense' ? 'text-white' : 'text-emerald-400'}`}>
                      {activity.type === 'expense' ? '-' : '+'}${activity.amount.toFixed(2)}
                    </p>
                    {activity.type === 'expense' && (
                      <p className="text-xs text-slate-400 mt-0.5">Te toca: ${(activity.amount / 4).toFixed(2)}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </motion.div>
      </main>
    </div>
  );
}
