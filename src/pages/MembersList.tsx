import React, { useState } from 'react';
import { Search, Plus, Filter, MoreVertical, Mail, Phone, MapPin } from 'lucide-react';

interface Member {
    id: number;
    name: string;
    email: string;
    role: string;
    status: 'Active' | 'Inactive';
    joinDate: string;
    avatarUrl?: string; // Optional avatar URL
}

const mockMembers: Member[] = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Member", status: "Active", joinDate: "2024-01-15" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Trainer", status: "Active", joinDate: "2023-11-20" },
    { id: 3, name: "Mike Johnson", email: "mike@example.com", role: "Member", status: "Inactive", joinDate: "2024-02-01" },
    { id: 4, name: "Sarah Williams", email: "sarah@example.com", role: "Member", status: "Active", joinDate: "2024-03-10" },
    { id: 5, name: "David Brown", email: "david@example.com", role: "Member", status: "Active", joinDate: "2023-12-05" },
    { id: 6, name: "Emma Wilson", email: "emma@example.com", role: "Trainer", status: "Active", joinDate: "2024-01-20" },
    { id: 7, name: "James Jones", email: "james@example.com", role: "Member", status: "Active", joinDate: "2024-02-15" },
    { id: 8, name: "Linda Garcia", email: "linda@example.com", role: "Member", status: "Inactive", joinDate: "2023-10-30" },
    { id: 9, name: "Michael Miller", email: "michael@example.com", role: "Trainer", status: "Active", joinDate: "2023-09-12" },
    { id: 10, name: "Barbara Davis", email: "barbara@example.com", role: "Member", status: "Active", joinDate: "2024-01-05" },
    { id: 11, name: "Robert Rodriguez", email: "robert@example.com", role: "Member", status: "Active", joinDate: "2023-11-01" },
    { id: 12, name: "Patricia Martinez", email: "patricia@example.com", role: "Member", status: "Active", joinDate: "2024-03-01" },
    { id: 13, name: "William Hernandez", email: "william@example.com", role: "Trainer", status: "Inactive", joinDate: "2023-08-20" },
    { id: 14, name: "Jennifer Lopez", email: "jennifer@example.com", role: "Member", status: "Active", joinDate: "2024-02-10" },
    { id: 15, name: "Richard Gonzalez", email: "richard@example.com", role: "Member", status: "Active", joinDate: "2023-12-15" },
    { id: 16, name: "Susan Wilson", email: "susan@example.com", role: "Member", status: "Active", joinDate: "2024-01-25" },
    { id: 17, name: "Joseph Anderson", email: "joseph@example.com", role: "Member", status: "Active", joinDate: "2023-10-05" },
    { id: 18, name: "Jessica Thomas", email: "jessica@example.com", role: "Trainer", status: "Active", joinDate: "2023-11-15" },
    { id: 19, name: "Thomas Taylor", email: "thomas@example.com", role: "Member", status: "Inactive", joinDate: "2024-02-20" },
    { id: 20, name: "Elizabeth Moore", email: "elizabeth@example.com", role: "Member", status: "Active", joinDate: "2023-09-30" },
];

const MembersList: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');

    const filteredMembers = mockMembers.filter(member => {
        const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            member.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === 'All' || member.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="flex flex-col h-[calc(100vh-9rem)] space-y-8">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 flex-none">
                <div>
                    <h1 className="text-3xl font-bold font-heading text-gray-900">Members</h1>
                    <p className="text-gray-500 mt-1">Manage your gym members and trainers</p>
                </div>
                <button
                    onClick={() => window.location.href = '/members/add'} // ideally use useNavigate but this is quicker for now if we don't want to refactor the whole component to use router hook if it doesn't use it yet.
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus className="w-5 h-5" />
                    Add New Member
                </button>
            </div>

            {/* Filters Section */}
            <div className="glass p-4 rounded-xl flex flex-col sm:flex-row gap-4 justify-between items-center flex-none">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search members..."
                        className="input-field pl-12 py-2.5"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="flex gap-3 w-full sm:w-auto">
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <select
                            className="input-field pl-12 py-2.5 bg-white appearance-none cursor-pointer pr-8"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex-1 flex flex-col min-h-0">
                <div className="flex-1 overflow-auto min-h-0">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="sticky top-0 z-10 bg-gray-50 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                                <th className="px-6 py-4">Member</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Join Date</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredMembers.map((member) => (
                                <tr key={member.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold border border-primary-200">
                                                {member.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900">{member.name}</div>
                                                <div className="text-sm text-gray-500 flex items-center gap-1">
                                                    <Mail className="w-3 h-3" />
                                                    {member.email}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${member.role === 'Trainer'
                                            ? 'bg-purple-50 text-purple-700 border-purple-200'
                                            : 'bg-blue-50 text-blue-700 border-blue-200'
                                            }`}>
                                            {member.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${member.status === 'Active'
                                            ? 'bg-green-50 text-green-700 border-green-200'
                                            : 'bg-red-50 text-red-700 border-red-200'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${member.status === 'Active' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                            {member.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {member.joinDate}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right">
                                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                                            <MoreVertical className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredMembers.length === 0 && (
                    <div className="p-12 text-center text-gray-500">
                        No members found matching your search.
                    </div>
                )}
            </div>
        </div>
    );
};

export default MembersList;
