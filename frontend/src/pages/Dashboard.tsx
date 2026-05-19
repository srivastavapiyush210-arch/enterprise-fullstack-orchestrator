import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { LogOut, Plus, Trash2, CheckCircle, Circle } from 'lucide-react';
import toast from 'react-hot-toast';

interface Task {
    id: number;
    title: string;
    description: string;
    completed: boolean;
}

const Dashboard: React.FC = () => {
    const { user, logout } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDesc, setNewTaskDesc] = useState('');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
        } catch (error) {
            toast.error('Failed to load tasks');
        }
    };

    const handleCreateTask = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/tasks', { title: newTaskTitle, description: newTaskDesc, completed: false });
            setNewTaskTitle('');
            setNewTaskDesc('');
            fetchTasks();
            toast.success('Task created');
        } catch (error) {
            toast.error('Failed to create task');
        }
    };

    const toggleCompletion = async (task: Task) => {
        try {
            await api.put(`/tasks/${task.id}`, { ...task, completed: !task.completed });
            fetchTasks();
        } catch (error) {
            toast.error('Failed to update task');
        }
    };

    const deleteTask = async (id: number) => {
        try {
            await api.delete(`/tasks/${id}`);
            fetchTasks();
            toast.success('Task deleted');
        } catch (error) {
            toast.error('Failed to delete task');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
            <div className="max-w-4xl mx-auto">
                <header className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-3xl font-bold">Welcome, {user?.username}</h1>
                        <p className="text-gray-400">Manage your tasks</p>
                    </div>
                    <button onClick={logout} className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition">
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </header>

                <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 mb-8">
                    <h2 className="text-xl font-semibold mb-4">Add New Task</h2>
                    <form onSubmit={handleCreateTask} className="flex space-x-4">
                        <input
                            type="text"
                            placeholder="Task Title"
                            className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-white"
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Description (optional)"
                            className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-white"
                            value={newTaskDesc}
                            onChange={(e) => setNewTaskDesc(e.target.value)}
                        />
                        <button type="submit" className="bg-blue-600 hover:bg-blue-700 p-2 px-4 rounded-lg transition flex items-center justify-center">
                            <Plus size={20} className="mr-1"/> Add
                        </button>
                    </form>
                </div>

                <div className="space-y-4">
                    {tasks.length === 0 ? (
                        <p className="text-center text-gray-500 py-8">No tasks found. Create one above!</p>
                    ) : (
                        tasks.map(task => (
                            <div key={task.id} className={`flex items-center justify-between p-4 rounded-xl border ${task.completed ? 'bg-gray-800/50 border-gray-700/50' : 'bg-gray-800 border-gray-700'} transition`}>
                                <div className="flex items-center space-x-4">
                                    <button onClick={() => toggleCompletion(task)} className="text-gray-400 hover:text-blue-500 transition">
                                        {task.completed ? <CheckCircle className="text-green-500" /> : <Circle />}
                                    </button>
                                    <div>
                                        <h3 className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-200'}`}>{task.title}</h3>
                                        <p className="text-sm text-gray-400">{task.description}</p>
                                    </div>
                                </div>
                                <button onClick={() => deleteTask(task.id)} className="text-gray-500 hover:text-red-500 transition">
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
