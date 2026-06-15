import { useState, useEffect } from "react";
import { Lead } from "../types";
import { 
  Users, Search, Filter, RefreshCw, CheckCircle, Clock, 
  Phone, Mail, BookOpen, Trash2, Edit3, MessageSquare, ShieldAlert,
  Download, UserCheck, AlertCircle, Save
} from "lucide-react";

export default function AdminView() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  
  // Edit mode tracking
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState("");

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leads");
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.leads) {
          setLeads(data.leads);
        }
      }
    } catch (err) {
      console.error("Failed to sync leads with the server", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });

      if (res.ok) {
        // Optimistically update
        setLeads(prev => prev.map(lead => lead.id === id ? { ...lead, status: newStatus as any } : lead));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSaveNotes = async (id: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: tempNotes })
      });

      if (res.ok) {
        setLeads(prev => prev.map(lead => lead.id === id ? { ...lead, notes: tempNotes } : lead));
        setEditingNotesId(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!window.confirm("Are you sure you want to permanently delete this admission enquiry? This is irreversible.")) {
      return;
    }
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setLeads(prev => prev.filter(lead => lead.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Convert leads array to CSV for quick backup / Google Sheets simulation
  const handleExportCSV = () => {
    const headers = ["ID", "Student Name", "Parent Name", "Contact Number", "Email", "Class / Grade", "Program Interested", "Lead Status", "Date Dispatched", "Follow-up Details"];
    const rows = leads.map(l => [
      l.id,
      `"${l.studentName.replace(/"/g, '""')}"`,
      `"${l.parentName.replace(/"/g, '""')}"`,
      `"${l.mobileNumber}"`,
      `"${l.email}"`,
      `"${l.gradeClass}"`,
      `"${l.courseInterested.replace(/"/g, '""')}"`,
      l.status,
      l.dateAdded,
      `"${(l.notes || "").replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `THE_CAREER_CAMPUS_LEADS_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      lead.mobileNumber.includes(searchTerm) || 
      lead.courseInterested.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.id.includes(searchTerm);

    const matchesStatus = statusFilter === "all" || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeStyles = (status: string) => {
    switch(status) {
      case "New Lead":
        return "bg-blue-500/10 text-blue-400 border border-blue-500/20";
      case "Contacted":
        return "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20";
      case "Interested":
        return "bg-purple-500/10 text-purple-400 border border-purple-500/20";
      case "Admission Completed":
        return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      default:
        return "bg-zinc-500/10 text-zinc-400 border border-zinc-500/20";
    }
  };

  return (
    <div className="bg-brand-blue-dark min-h-screen text-white select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        
        {/* Welcome Dashboard Micro-Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-brand-gold/15 pb-6">
          <div>
            <div className="flex items-center gap-2 text-brand-gold text-xs font-bold uppercase tracking-wider">
              <ShieldAlert size={14} />
              <span>THE CAREER CAMPUS • dhanbad headquarters</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mt-1">
              Lead Control Console
            </h1>
            <p className="text-xs text-white/50">
              Manage prospective student counseling profiles, status pipelines, and synchronize data backups seamlessly.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchLeads}
              disabled={loading}
              className="p-2.5 bg-brand-blue-royal border border-white/10 hover:border-brand-gold/40 text-brand-gold rounded-xl hover:bg-brand-blue-slate duration-200"
              title="Refresh database records"
            >
              <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
            </button>

            <button
              onClick={handleExportCSV}
              className="px-4 py-2.5 bg-brand-gold text-brand-blue-dark text-xs font-extrabold uppercase tracking-wider rounded-xl hover:bg-brand-gold-light duration-200 flex items-center gap-2 shadow"
            >
              <Download size={14} />
              <span>Export CSV (Google Sheets ready)</span>
            </button>
          </div>
        </div>

        {/* Operational Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-brand-blue-royal/50 p-4 sm:p-5 rounded-2xl border border-white/5">
            <p className="text-xs text-white/50 uppercase tracking-wider">Aggregate Records</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{leads.length}</p>
          </div>
          <div className="bg-brand-blue-royal/50 p-4 sm:p-5 rounded-2xl border border-white/5">
            <p className="text-xs text-white/50 uppercase tracking-wider text-blue-400">New Demands</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-blue-400 mt-1">
              {leads.filter(l => l.status === "New Lead").length}
            </p>
          </div>
          <div className="bg-brand-blue-royal/50 p-4 sm:p-5 rounded-2xl border border-white/5">
            <p className="text-xs text-white/50 uppercase tracking-wider text-yellow-400">Total In-Progress</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-yellow-400 mt-1">
              {leads.filter(l => l.status === "Contacted" || l.status === "Interested").length}
            </p>
          </div>
          <div className="bg-brand-blue-royal/50 p-4 sm:p-5 rounded-2xl border border-white/5 text-emerald-400">
            <p className="text-xs text-white/50 uppercase tracking-wider">Converted Admissions</p>
            <p className="text-2xl sm:text-3xl font-extrabold mt-1">
              {leads.filter(l => l.status === "Admission Completed").length}
            </p>
          </div>
        </div>

        {/* Filter / Search panel */}
        <div className="flex flex-col md:flex-row gap-4 items-center bg-brand-blue-royal/30 p-4 rounded-xl border border-white/5">
          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Search by student, mobile, class..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-brand-blue-dark border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-brand-gold"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter size={14} className="text-brand-gold shrink-0" />
            <span className="text-xs text-white/60">Status Filter:</span>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-brand-blue-dark border border-white/10 text-xs text-white rounded-xl px-3 py-2 cursor-pointer focus:outline-none focus:border-brand-gold"
            >
              <option value="all">Display All Leads</option>
              <option value="New Lead">Status: New Lead</option>
              <option value="Contacted">Status: Contacted</option>
              <option value="Interested">Status: Interested</option>
              <option value="Admission Completed">Status: Admission Completed</option>
            </select>
          </div>
          
          <div className="text-[11px] text-white/40 ml-auto hidden md:block">
            Showing {filteredLeads.length} of {leads.length} records in db file.
          </div>
        </div>

        {/* Interactive Leads Cards Deck */}
        {filteredLeads.length === 0 ? (
          <div className="text-center py-16 bg-brand-blue-royal/10 border border-dashed border-white/5 rounded-2xl">
            <AlertCircle className="mx-auto text-white/20 mb-3" size={36} />
            <h3 className="text-lg font-bold text-white/60">No Matching Leads Located</h3>
            <p className="text-xs text-white/40 max-w-sm mx-auto pt-1">
              Adjust your status filter or query keywords. Refresh to pull database configurations again.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredLeads.map((lead) => (
              <div 
                key={lead.id}
                className="bg-brand-blue-royal/60 border border-white/5 rounded-2xl p-6 shadow-xl relative flex flex-col justify-between hover:border-brand-gold/25 duration-200"
              >
                <div>
                  {/* Lead Headline Header */}
                  <div className="flex justify-between items-start gap-4 pb-3 border-b border-white/5">
                    <div>
                      <h4 className="font-extrabold text-white text-base">{lead.studentName}</h4>
                      <p className="text-xs text-brand-gold font-medium">Enquiry Token: #{lead.id}</p>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getStatusBadgeStyles(lead.status)}`}>
                      {lead.status}
                    </span>
                  </div>

                  {/* Body Content Info */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 py-4 text-xs select-text">
                    <div className="space-y-0.5">
                      <p className="text-white/40 text-[10px] uppercase">Father / Guardian</p>
                      <p className="font-medium text-white/95">{lead.parentName}</p>
                    </div>

                    <div className="space-y-0.5">
                      <p className="text-white/40 text-[10px] uppercase">Class Rank Position</p>
                      <p className="font-semibold text-white/95">{lead.gradeClass}</p>
                    </div>

                    <div className="space-y-0.5 col-span-2">
                      <p className="text-white/40 text-[10px] uppercase">Course Pathway Requested</p>
                      <p className="font-medium text-brand-gold-pale">{lead.courseInterested}</p>
                    </div>

                    <div className="space-y-0.5">
                      <p className="text-white/40 text-[10px] uppercase">E-mail Address</p>
                      <p className="font-medium text-white/80 select-all">{lead.email}</p>
                    </div>

                    <div className="space-y-0.5">
                      <p className="text-white/40 text-[10px] uppercase">Cell Number / WhatsApp</p>
                      <p className="font-extrabold text-brand-gold font-sans select-all">{lead.mobileNumber}</p>
                    </div>

                    <div className="col-span-2 pt-2 text-[10px] text-white/35">
                      Logged Date: {new Date(lead.dateAdded).toLocaleString()}
                    </div>
                  </div>

                  {/* Follow-up Notes Box */}
                  <div className="bg-brand-blue-dark/80 p-3 rounded-lg border border-white/5 text-xs text-white/80 space-y-2 select-text">
                    <div className="flex justify-between items-center text-[10px] uppercase tracking-wider font-semibold text-white/45">
                      <span>Follow-up Comments</span>
                      {editingNotesId !== lead.id && (
                        <button
                          onClick={() => {
                            setEditingNotesId(lead.id);
                            setTempNotes(lead.notes || "");
                          }}
                          className="text-brand-gold hover:underline flex items-center gap-1 cursor-pointer select-none"
                        >
                          <Edit3 size={11} />
                          <span>Modify Notes</span>
                        </button>
                      )}
                    </div>

                    {editingNotesId === lead.id ? (
                      <div className="space-y-2">
                        <textarea
                          rows={2}
                          value={tempNotes}
                          onChange={e => setTempNotes(e.target.value)}
                          placeholder="Type communication updates, batch logs, or action tasks..."
                          className="w-full bg-brand-blue-royal border border-brand-gold/30 rounded px-2 py-1.5 text-xs focus:outline-none text-white focus:border-brand-gold"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setEditingNotesId(null)}
                            className="px-2 py-1 bg-white/10 hover:bg-white/15 text-white text-[10px] rounded cursor-pointer select-none"
                          >
                            Discard
                          </button>
                          
                          <button
                            onClick={() => handleSaveNotes(lead.id)}
                            className="px-2 py-1 bg-brand-gold text-brand-blue-dark font-bold text-[10px] rounded hover:bg-brand-gold-light flex items-center gap-1 cursor-pointer select-none"
                          >
                            <Save size={10} />
                            <span>Apply</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="italic text-white/70">
                        {lead.notes ? `"${lead.notes}"` : "No follow-up notes registered yet. Click 'Modify Notes' to coordinate batches."}
                      </p>
                    )}
                  </div>
                </div>

                {/* Status Pipeline Selection & Action Items footer */}
                <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap justify-between items-center gap-3 select-none">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-white/40 uppercase">Advance Status:</span>
                    <select
                      value={lead.status}
                      disabled={updatingId === lead.id}
                      onChange={e => handleStatusChange(lead.id, e.target.value)}
                      className="bg-brand-blue-dark border border-white/10 text-xs text-white rounded px-2 py-1 cursor-pointer focus:outline-none"
                    >
                      <option value="New Lead">New Lead</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Interested">Interested</option>
                      <option value="Admission Completed">Admission Completed</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Direct Contact triggers */}
                    <a
                      href={`tel:${lead.mobileNumber}`}
                      className="p-1.5 bg-brand-blue-dark border border-white/10 text-white hover:text-brand-gold rounded hover:bg-brand-blue-slate"
                      title="Initiate cellular voice-call"
                    >
                      <Phone size={13} />
                    </a>

                    <a
                      href={`https://wa.me/${lead.mobileNumber.replace(/[^\d+]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 bg-brand-blue-dark border border-white/10 text-emerald-400 hover:bg-emerald-500/20 rounded"
                      title="Message student profile on WhatsApp"
                    >
                      <MessageSquare size={13} />
                    </a>

                    <button
                      onClick={() => handleDeleteLead(lead.id)}
                      className="p-1.5 bg-brand-blue-dark border border-red-500/30 text-red-400 hover:bg-red-500/20 rounded"
                      title="Permanently erase lead from system files"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
