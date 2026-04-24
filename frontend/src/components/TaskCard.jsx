import { Trash2, CheckCircle2, Circle, Clock } from 'lucide-react';

const TaskCard = ({ task, onToggle, onDelete }) => {
  const isCompleted = task.status === 'Completed';

  return (
    <div className="group bg-white rounded-2xl p-5 border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-soft hover:translate-y-[-2px] animate-fade-in">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
              isCompleted 
                ? 'bg-green-100 text-green-700' 
                : 'bg-amber-100 text-amber-700'
            }`}>
              {task.status}
            </span>
            <span className="flex items-center gap-1 text-[10px] text-gray-400 font-medium uppercase tracking-wider">
              <Clock size={10} />
              {new Date(task.createdAt).toLocaleDateString()}
            </span>
          </div>
          
          <h3 className={`text-base font-semibold leading-snug transition-all ${
            isCompleted ? 'text-gray-400 line-through' : 'text-gray-900'
          }`}>
            {task.title}
          </h3>
          
          {task.description && (
            <p className="mt-2 text-sm text-gray-500 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onToggle(task)}
            className={`p-2 rounded-lg transition-colors ${
              isCompleted 
                ? 'text-green-600 bg-green-50' 
                : 'text-gray-400 hover:text-indigo-600 hover:bg-indigo-50'
            }`}
          >
            {isCompleted ? <CheckCircle2 size={20} /> : <Circle size={20} />}
          </button>
          
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this task?')) {
                onDelete(task._id);
              }
            }}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
