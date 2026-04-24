import { useState, useEffect, useMemo } from 'react';
import api from '../services/api';
import { toast } from 'react-hot-toast';
import { Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import Loader from '../components/Loader';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get('/tasks');
      setTasks(data);
    } catch (err) {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const { data } = await api.post('/tasks', taskData);
      setTasks([data, ...tasks]);
      toast.success('Task created successfully');
    } catch (err) {
      toast.error('Failed to create task');
    }
  };

  const handleToggleTask = async (task) => {
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    try {
      const { data } = await api.put(`/tasks/${task._id}`, { status: newStatus });
      setTasks(tasks.map((t) => (t._id === task._id ? data : t)));
      toast.success(`Task moved to ${newStatus}`);
    } catch (err) {
      toast.error('Failed to update task');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
      toast.success('Task deleted');
    } catch (err) {
      toast.error('Failed to delete task');
    }
  };

  const filteredTasks = useMemo(() => {
    if (filter === 'all') return tasks;
    return tasks.filter((t) => t.status === filter);
  }, [tasks, filter]);

  return (
    <div className="min-h-screen bg-secondary">
      <Navbar />
      
      <div className="max-w-7xl mx-auto flex">
        <Sidebar currentFilter={filter} setFilter={setFilter} />
        
        <main className="flex-1 p-6 md:p-10">
          <header className="mb-10 animate-fade-in">
            <div className="flex items-center gap-2 text-indigo-600 mb-2">
              <Sparkles size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">Dashboard Overview</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">
              {filter === 'all' ? 'All Workspace Tasks' : `${filter} Tasks`}
            </h1>
            <p className="text-gray-500 mt-1">
              You have {filteredTasks.length} {filter !== 'all' ? filter.toLowerCase() : ''} tasks today.
            </p>
          </header>

          <div className="max-w-3xl">
            <TaskForm onAdd={handleAddTask} />

            {loading ? (
              <Loader />
            ) : filteredTasks.length === 0 ? (
              <div className="bg-white rounded-[2rem] p-12 text-center border border-dashed border-gray-200 animate-fade-in">
                <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="text-indigo-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No tasks found</h3>
                <p className="text-gray-500 max-w-xs mx-auto">
                  {filter === 'all' 
                    ? "Your workspace is empty. Create your first task to get started! 🚀"
                    : `You don't have any ${filter.toLowerCase()} tasks at the moment.`}
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onToggle={handleToggleTask}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
