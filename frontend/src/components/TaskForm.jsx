import { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';

const TaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    await onAdd({ title, description });
    setTitle('');
    setDescription('');
    setIsSubmitting(false);
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="What's your next goal?"
            className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500/20 transition-all text-lg font-semibold"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isSubmitting}
            required
          />
        </div>
        
        <div>
          <textarea
            placeholder="Add some details (optional)..."
            className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-gray-600 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm resize-none"
            rows="2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isSubmitting}
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting || !title.trim()}
            className="btn-primary flex items-center gap-2"
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Plus size={18} />
            )}
            Add Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
