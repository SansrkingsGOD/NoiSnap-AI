import { useState } from 'react';
import { Search, Filter, MoreHorizontal, ArrowUpRight, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { patients } from '../../data/mockData';
import type { Patient } from '../../data/mockData';

interface PatientsTableProps {
  onSelectPatient?: (id: string) => void;
}

const riskColors = {
  Low: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  Moderate: 'bg-amber-50 text-amber-700 border-amber-100',
  High: 'bg-orange-50 text-orange-700 border-orange-100',
  Critical: 'bg-red-50 text-red-600 border-red-100',
};

const statusColors = {
  Scheduled: 'bg-medical-50 text-medical-700 border-medical-100',
  Overdue: 'bg-red-50 text-red-600 border-red-100',
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  Pending: 'bg-gray-100 text-gray-600 border-gray-200',
};

const riskDots = {
  Low: 'bg-emerald-500',
  Moderate: 'bg-amber-500',
  High: 'bg-orange-500',
  Critical: 'bg-red-500',
};

export default function PatientsTable({ onSelectPatient }: PatientsTableProps) {
  const [filter, setFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const filteredPatients = patients.filter((p) => {
    const matchesFilter = filter === 'All' || p.riskLevel === filter;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.village.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="bg-white rounded-[20px] border border-gray-100 shadow-[0_1px_3px_rgba(15,23,42,0.04)] overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-[15px] font-bold text-gray-900 tracking-tight">Recent Patients</h3>
          <p className="text-[12.5px] text-gray-500 mt-0.5">{filteredPatients.length} patients • Click row to expand • Double-click to open</p>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" strokeWidth={1.8} />
            <input
              type="text"
              placeholder="Search…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-2 text-[13px] bg-gray-50 border border-gray-200 rounded-[12px] w-[160px] sm:w-[200px] focus:border-medical-300 focus:ring-4 focus:ring-medical-50 focus:bg-white outline-none transition-all placeholder:text-gray-400"
            />
          </div>
          <div className="hidden md:flex items-center gap-1 bg-gray-50 p-1 rounded-[12px] border border-gray-100">
            {['All', 'Low', 'High', 'Critical'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 text-[12px] font-semibold rounded-[10px] transition-all ${filter === f ? 'bg-white text-gray-900 shadow-sm border border-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>
                {f}
              </button>
            ))}
          </div>
          <button className="md:hidden p-2 rounded-[12px] border border-gray-200 text-gray-500 hover:bg-gray-50"><Filter className="w-4 h-4" strokeWidth={1.8} /></button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/60 border-b border-gray-100">
              {['Patient', 'Village', 'Last Visit', 'Risk Level', 'Follow-up', 'HbA1c', ''].map((h, i) => (
                <th key={h} className={`text-left px-6 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider ${i === 2 ? 'hidden lg:table-cell' : ''} ${i === 4 ? 'hidden md:table-cell' : ''} ${i === 5 ? 'hidden xl:table-cell' : ''} ${i === 6 ? 'text-right' : ''}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredPatients.map((patient) => (
              <tr
                key={patient.id}
                className="group hover:bg-gray-50/70 transition-colors cursor-pointer"
                onClick={() => setSelectedPatient(selectedPatient?.id === patient.id ? null : patient)}
                onDoubleClick={() => onSelectPatient?.(patient.id)}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-medical-50 to-medical-100 border border-medical-100 flex items-center justify-center text-[11px] font-bold text-medical-700">{patient.avatar}</div>
                    <div>
                      <p className="text-[13.5px] font-semibold text-gray-900 group-hover:text-medical-700 tracking-tight">{patient.name}</p>
                      <p className="text-[11.5px] text-gray-400">{patient.id} • {patient.age}y</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-[13px] font-medium text-gray-700 tracking-tight">{patient.village}</p>
                  <p className="text-[11px] text-gray-400">{patient.district}</p>
                </td>
                <td className="px-6 py-4 hidden lg:table-cell"><p className="text-[13px] text-gray-600">{formatDate(patient.lastVisit)}</p></td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${riskDots[patient.riskLevel]}`} />
                    <span className={`px-2.5 py-1 text-[11px] font-semibold rounded-full border ${riskColors[patient.riskLevel]}`}>{patient.riskLevel}</span>
                  </div>
                </td>
                <td className="px-6 py-4 hidden md:table-cell"><span className={`px-2.5 py-1 text-[11px] font-semibold rounded-full border ${statusColors[patient.followUpStatus]}`}>{patient.followUpStatus}</span></td>
                <td className="px-6 py-4 hidden xl:table-cell">
                  <span className={`text-[13px] font-semibold ${patient.hba1c >= 9 ? 'text-red-600' : patient.hba1c >= 7.5 ? 'text-amber-600' : 'text-emerald-600'}`}>{patient.hba1c}%</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={(e) => { e.stopPropagation(); onSelectPatient?.(patient.id); }} className="p-1.5 rounded-[10px] hover:bg-white border border-transparent hover:border-gray-200 text-gray-400 hover:text-medical-600"><Eye className="w-4 h-4" strokeWidth={1.8} /></button>
                    <button onClick={(e) => { e.stopPropagation(); onSelectPatient?.(patient.id); }} className="p-1.5 rounded-[10px] hover:bg-white border border-transparent hover:border-gray-200 text-gray-400"><ArrowUpRight className="w-4 h-4" strokeWidth={1.8} /></button>
                    <button className="p-1.5 rounded-[10px] hover:bg-white border border-transparent hover:border-gray-200 text-gray-400"><MoreHorizontal className="w-4 h-4" strokeWidth={1.8} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedPatient && (
        <div className="px-6 py-5 bg-gradient-to-r from-medical-50/40 to-emerald-50/30 border-t border-medical-100/40 animate-fade-in">
          <div className="grid sm:grid-cols-3 gap-5">
            <div><p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Diabetes</p><p className="text-[13.5px] font-semibold text-gray-900 mt-1">{selectedPatient.diabetesType} • {selectedPatient.yearsWithDiabetes}y</p></div>
            <div><p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Risk Score</p><div className="flex items-center gap-2 mt-2"><div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden max-w-[120px]"><div className={`h-full rounded-full ${selectedPatient.riskScore >= 80 ? 'bg-red-500' : selectedPatient.riskScore >= 50 ? 'bg-orange-500' : 'bg-emerald-500'}`} style={{ width: `${selectedPatient.riskScore}%` }} /></div><span className="text-[13px] font-bold">{selectedPatient.riskScore}/100</span></div></div>
            <div><p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Findings</p><div className="flex flex-wrap gap-1.5 mt-1.5">{selectedPatient.findings.slice(0,2).map(f => (<span key={f} className="text-[11px] font-medium bg-white border border-gray-200 px-2 py-1 rounded-full">{f}</span>))}</div></div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <button onClick={() => onSelectPatient?.(selectedPatient.id)} className="px-4 py-2 text-[12.5px] font-semibold text-white bg-gray-900 rounded-[10px] hover:bg-black shadow-sm transition-all">Open Patient File →</button>
            <span className="text-[11px] text-gray-400">Double-click row to open quickly</span>
          </div>
        </div>
      )}

      <div className="px-6 py-3.5 border-t border-gray-100 flex items-center justify-between bg-gray-50/30">
        <p className="text-[12px] text-gray-500">Showing {filteredPatients.length} of {patients.length}</p>
        <div className="flex items-center gap-1">
          <button className="w-7 h-7 rounded-[10px] border border-gray-200 text-gray-400 hover:bg-white hover:text-gray-700 flex items-center justify-center"><ChevronLeft className="w-4 h-4" /></button>
          <span className="w-7 h-7 rounded-[10px] bg-gray-900 text-white text-[12px] font-semibold flex items-center justify-center">1</span>
          <button className="w-7 h-7 rounded-[10px] border border-gray-200 text-gray-400 hover:bg-white flex items-center justify-center"><ChevronRight className="w-4 h-4" /></button>
        </div>
      </div>
    </div>
  );
}
