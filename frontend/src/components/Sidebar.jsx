import { LayoutGrid, CheckCircle2, Clock } from 'lucide-react';

const Sidebar = ({ currentFilter, setFilter }) => {
  const menuItems = [
    { id: 'all', label: 'All Tasks', icon: LayoutGrid },
    { id: 'Pending', label: 'Pending', icon: Clock },
    { id: 'Completed', label: 'Completed', icon: CheckCircle2 },
  ];

  return (
    <aside className="w-64 hidden md:flex flex-col bg-white border-r border-gray-100 h-[calc(100vh-64px)] p-4">
      <div className="space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setFilter(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              currentFilter === item.id
                ? 'bg-indigo-50 text-indigo-600 shadow-sm'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-auto p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl border border-indigo-100/50">
        <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-2">Upgrade to Pro</h4>
        <p className="text-xs text-indigo-700/70 mb-3">Get unlimited tasks and priority support.</p>
        <button className="w-full py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-md hover:bg-indigo-700 transition-colors">
          Learn More
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
