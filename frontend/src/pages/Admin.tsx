import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { LogOut, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface Task {
    id: number;
    title: string;
    description: string;
    completed: boolean;
}

const Admin: React.FC = () => {
    const { logout } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
        } catch (error) {
            toast.error('Failed to load all tasks');
        }
    };

    const deleteTask = async (id: number) => {
        try {
            await api.delete(`/tasks/${id}`);
            fetchTasks();
            toast.success('Task deleted globally');
        } catch (error) {
            toast.error('Failed to delete task');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
            <div className="max-w-4xl mx-auto">
                <header className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-3xl font-bold text-blue-500">Admin Dashboard</h1>
                        <p className="text-gray-400">View and manage all system tasks</p>
                    </div>
                    <button onClick={logout} className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition">
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </header>

                <div className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-700 border-b border-gray-600">
                                <th className="p-4 font-semibold text-gray-300">ID</th>
                                <th className="p-4 font-semibold text-gray-300">Title</th>
                                <th className="p-4 font-semibold text-gray-300">Status</th>
                                <th className="p-4 font-semibold text-gray-300 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.map(task => (
                                <tr key={task.id} className="border-b border-gray-700 hover:bg-gray-700/50 transition">
                                    <td className="p-4 text-gray-400">#{task.id}</td>
                                    <td className="p-4 font-medium">{task.title}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold ${task.completed ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                            {task.completed ? 'Completed' : 'Pending'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <button onClick={() => deleteTask(task.id)} className="text-gray-500 hover:text-red-500 transition">
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {tasks.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-gray-500">No tasks in the system</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Admin;
