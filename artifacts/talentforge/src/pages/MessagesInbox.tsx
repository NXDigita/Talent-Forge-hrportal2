import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearch, useLocation } from "wouter";
import { Search, Send, Plus, CheckCheck, Clock, ChevronRight, Briefcase, MessageSquare, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockThreads, mockCandidates, type MessageThread, type ChatMessage } from "@/data/mockData";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  active:    "bg-blue-100 text-blue-700",
  accepted:  "bg-green-100 text-green-700",
  pending:   "bg-amber-100 text-amber-700",
  declined:  "bg-red-100 text-red-700",
};

const AVATAR_COLORS: Record<string, string> = {
  "AK": "from-blue-100 to-blue-200 text-blue-700",
  "KM": "from-purple-100 to-purple-200 text-purple-700",
  "DK": "from-amber-100 to-amber-200 text-amber-700",
  "PS": "from-pink-100 to-pink-200 text-pink-700",
  "VR": "from-green-100 to-green-200 text-green-700",
  "RT": "from-teal-100 to-teal-200 text-teal-700",
};

function avatarClass(initials: string) {
  return AVATAR_COLORS[initials] ?? "from-gray-100 to-gray-200 text-gray-700";
}

export default function MessagesInbox() {
  const searchStr = useSearch();
  const [, navigate] = useLocation();
  const params = new URLSearchParams(searchStr);
  const composeId = params.get("compose");
  const draftParam = params.get("draft");

  const [threads, setThreads] = useState<MessageThread[]>(() => {
    if (composeId) {
      const candidate = mockCandidates.find(c => c.id === composeId);
      if (candidate && !mockThreads.find(t => t.candidateId === composeId)) {
        const newThread: MessageThread = {
          id: `thread-new-${composeId}`,
          candidateId: candidate.id,
          candidateName: candidate.name,
          candidateAvatar: candidate.avatar,
          candidateTier: candidate.tier,
          candidateDomain: candidate.domain,
          candidateTfes: candidate.tfes,
          projectName: "New Project Invitation",
          unread: 0,
          lastMessage: "",
          lastTime: "Just now",
          status: "pending",
          messages: [],
        };
        return [newThread, ...mockThreads];
      }
    }
    return mockThreads;
  });

  const [activeId, setActiveId] = useState<string>(() => {
    if (composeId) {
      const existing = mockThreads.find(t => t.candidateId === composeId);
      return existing ? existing.id : `thread-new-${composeId}`;
    }
    return mockThreads[0].id;
  });

  const [inputValue, setInputValue] = useState(() => draftParam ?? "");
  const [searchQuery, setSearchQuery] = useState("");
  const [showComposeModal, setShowComposeModal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeThread = threads.find(t => t.id === activeId) ?? threads[0];
  const filtered = threads.filter(t =>
    t.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.projectName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalUnread = threads.reduce((s, t) => s + t.unread, 0);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeId, threads]);

  function selectThread(id: string) {
    setActiveId(id);
    setThreads(prev => prev.map(t => t.id === id ? { ...t, unread: 0 } : t));
  }

  function sendMessage() {
    const text = inputValue.trim();
    if (!text) return;
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: "hr",
      senderName: "Rahul S.",
      content: text,
      timestamp: new Date().toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }),
      type: "message",
    };
    setThreads(prev => prev.map(t =>
      t.id === activeId
        ? { ...t, messages: [...t.messages, newMsg], lastMessage: text, lastTime: "Just now" }
        : t
    ));
    setInputValue("");
    setTimeout(() => {
      const candidate = threads.find(t => t.id === activeId);
      if (candidate && Math.random() > 0.3) {
        const replies = [
          "Thanks for the update! I'll get right on it.",
          "Understood. I'll send over a detailed plan shortly.",
          "Sounds good — I'm available to jump on a call if needed.",
          "Will do. I'll have a draft ready by tomorrow morning.",
          "Got it! My TFES certification for this stack is already verified on-chain.",
        ];
        const reply: ChatMessage = {
          id: `msg-reply-${Date.now()}`,
          senderId: "candidate",
          senderName: candidate.candidateName,
          content: replies[Math.floor(Math.random() * replies.length)],
          timestamp: "Just now",
          type: "message",
        };
        setThreads(prev => prev.map(t =>
          t.id === activeId
            ? { ...t, messages: [...t.messages, reply], lastMessage: reply.content, lastTime: "Just now" }
            : t
        ));
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    }, 1200);
  }

  function sendInvitation(candidateId: string, projectName: string) {
    const candidate = mockCandidates.find(c => c.id === candidateId);
    if (!candidate) return;
    const existing = threads.find(t => t.candidateId === candidateId);
    if (existing) {
      selectThread(existing.id);
      setShowComposeModal(false);
      return;
    }
    const invMsg: ChatMessage = {
      id: `msg-inv-${Date.now()}`,
      senderId: "hr",
      senderName: "Rahul S.",
      content: `Hi ${candidate.name.split(" ")[0]}, we'd love to invite you to work on "${projectName}". Your TFES score of ${candidate.tfes} and verified credentials make you an excellent match. Would you be interested?`,
      timestamp: new Date().toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }),
      type: "invitation",
    };
    const newThread: MessageThread = {
      id: `thread-compose-${candidateId}`,
      candidateId: candidate.id,
      candidateName: candidate.name,
      candidateAvatar: candidate.avatar,
      candidateTier: candidate.tier,
      candidateDomain: candidate.domain,
      candidateTfes: candidate.tfes,
      projectName,
      unread: 0,
      lastMessage: invMsg.content,
      lastTime: "Just now",
      status: "pending",
      messages: [invMsg],
    };
    setThreads(prev => [newThread, ...prev]);
    setActiveId(newThread.id);
    setShowComposeModal(false);
    toast.success(`Invitation sent to ${candidate.name}!`);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col gap-0 h-[calc(100vh-64px-48px)] -mx-6 -mt-6"
    >
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-border">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            Messages
            {totalUnread > 0 && (
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-xs font-bold">
                {totalUnread}
              </span>
            )}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">Project invitations and candidate conversations</p>
        </div>
        <Button
          onClick={() => setShowComposeModal(true)}
          className="gap-2 shadow-sm font-semibold"
          data-testid="button-compose"
        >
          <Plus className="w-4 h-4" />
          New Message
        </Button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* THREAD LIST */}
        <aside className="w-[320px] border-r border-border bg-white flex flex-col shrink-0">
          <div className="p-3 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full h-9 pl-9 pr-3 rounded-md bg-gray-50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                data-testid="input-thread-search"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 && (
              <div className="p-8 text-center text-muted-foreground text-sm">No conversations found</div>
            )}
            {filtered.map(thread => (
              <button
                key={thread.id}
                onClick={() => selectThread(thread.id)}
                data-testid={`thread-item-${thread.id}`}
                className={cn(
                  "w-full text-left px-4 py-3.5 border-b border-border transition-colors flex gap-3 relative",
                  activeId === thread.id
                    ? "bg-blue-50 border-l-4 border-l-primary"
                    : "hover:bg-gray-50 border-l-4 border-l-transparent"
                )}
              >
                <div className={cn(
                  "w-11 h-11 rounded-full bg-gradient-to-br flex items-center justify-center font-bold text-sm shrink-0",
                  avatarClass(thread.candidateAvatar)
                )}>
                  {thread.candidateAvatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className="font-semibold text-sm text-foreground truncate">{thread.candidateName}</span>
                    <span className="text-[10px] text-muted-foreground whitespace-nowrap ml-1">{thread.lastTime}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-1">
                    <Briefcase className="w-3 h-3 text-muted-foreground shrink-0" />
                    <span className="text-[11px] text-muted-foreground truncate font-medium">{thread.projectName}</span>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-xs text-muted-foreground truncate flex-1">{thread.lastMessage}</p>
                    {thread.unread > 0 && (
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">
                        {thread.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* THREAD PANEL */}
        <div className="flex-1 flex flex-col bg-[#F5F5F5] min-w-0">
          {activeThread ? (
            <>
              {/* Thread Header */}
              <div className="bg-white border-b border-border px-6 py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center font-bold text-sm shrink-0",
                    avatarClass(activeThread.candidateAvatar)
                  )}>
                    {activeThread.candidateAvatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-foreground">{activeThread.candidateName}</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase bg-purple-100 text-purple-700">
                        {activeThread.candidateTier}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#7C3AED]">TFES {activeThread.candidateTfes}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Briefcase className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground font-medium">{activeThread.projectName}</span>
                      <span className={cn("px-1.5 py-0.5 rounded text-[10px] font-semibold capitalize", STATUS_STYLES[activeThread.status])}>
                        {activeThread.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs gap-1.5 font-semibold"
                    onClick={() => navigate(`/candidate/${activeThread.candidateId}`)}
                    data-testid="button-view-profile"
                  >
                    View Profile <ChevronRight className="w-3 h-3" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3">
                {activeThread.messages.length === 0 && (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-16">
                    <MessageSquare className="w-10 h-10 text-gray-300 mb-3" />
                    <p className="text-muted-foreground font-medium">Start the conversation</p>
                    <p className="text-sm text-muted-foreground mt-1">Send a project invitation or message to {activeThread.candidateName}.</p>
                  </div>
                )}
                <AnimatePresence initial={false}>
                  {activeThread.messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={cn("flex gap-3 max-w-[80%]", msg.senderId === "hr" ? "ml-auto flex-row-reverse" : "")}
                    >
                      {msg.senderId === "candidate" && (
                        <div className={cn(
                          "w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center font-bold text-xs shrink-0 mt-1",
                          avatarClass(activeThread.candidateAvatar)
                        )}>
                          {activeThread.candidateAvatar}
                        </div>
                      )}
                      <div className={cn("flex flex-col gap-1", msg.senderId === "hr" ? "items-end" : "items-start")}>
                        {msg.type === "invitation" ? (
                          <div className="bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] border border-blue-200 rounded-xl rounded-tl-sm px-4 py-3 max-w-sm shadow-sm">
                            <div className="flex items-center gap-2 mb-2">
                              <Briefcase className="w-4 h-4 text-blue-600" />
                              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Project Invitation</span>
                            </div>
                            <p className="text-sm text-blue-900 leading-relaxed">{msg.content}</p>
                          </div>
                        ) : (
                          <div className={cn(
                            "px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm",
                            msg.senderId === "hr"
                              ? "bg-primary text-white rounded-tr-sm"
                              : "bg-white text-foreground border border-border rounded-tl-sm"
                          )}>
                            {msg.content}
                          </div>
                        )}
                        <div className={cn(
                          "flex items-center gap-1.5 text-[10px] text-muted-foreground",
                          msg.senderId === "hr" ? "flex-row-reverse" : ""
                        )}>
                          <Clock className="w-3 h-3" />
                          <span>{msg.timestamp}</span>
                          {msg.senderId === "hr" && <CheckCheck className="w-3 h-3 text-primary" />}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="bg-white border-t border-border px-4 py-3">
                <div className="flex items-end gap-3">
                  <div className="flex-1 relative">
                    <textarea
                      rows={1}
                      value={inputValue}
                      onChange={e => setInputValue(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
                      }}
                      placeholder={`Message ${activeThread.candidateName}...`}
                      className="w-full resize-none px-4 py-3 rounded-xl border border-border bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 leading-relaxed max-h-32 overflow-y-auto"
                      data-testid="input-message"
                    />
                  </div>
                  <Button
                    onClick={sendMessage}
                    disabled={!inputValue.trim()}
                    className="h-11 px-4 rounded-xl shadow-sm gap-2 font-semibold shrink-0"
                    data-testid="button-send"
                  >
                    <Send className="w-4 h-4" />
                    Send
                  </Button>
                </div>
                <p className="text-[11px] text-muted-foreground mt-2 text-center">
                  Press Enter to send · Shift+Enter for new line
                </p>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center">
              <MessageSquare className="w-12 h-12 text-gray-300" />
              <p className="text-muted-foreground font-medium">Select a conversation</p>
            </div>
          )}
        </div>
      </div>

      {/* COMPOSE MODAL */}
      <AnimatePresence>
        {showComposeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
            onClick={e => { if (e.target === e.currentTarget) setShowComposeModal(false); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-foreground">New Project Invitation</h2>
                <button
                  onClick={() => setShowComposeModal(false)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                  data-testid="button-close-compose"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <ComposeForm candidates={mockCandidates} onSend={sendInvitation} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ComposeForm({ candidates, onSend }: {
  candidates: typeof mockCandidates;
  onSend: (candidateId: string, projectName: string) => void;
}) {
  const [selectedId, setSelectedId] = useState("");
  const [project, setProject] = useState("");
  const projects = ["ESP32 IoT Dashboard", "Firmware Sensor Array", "Python ETL Pipeline", "CAD Gear Assembly", "ML Anomaly Detection", "React HR Dashboard"];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <label className="text-sm font-semibold text-foreground mb-1.5 block">Candidate</label>
        <select
          value={selectedId}
          onChange={e => setSelectedId(e.target.value)}
          className="w-full h-10 px-3 rounded-lg border border-border bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          data-testid="select-compose-candidate"
        >
          <option value="">Select a candidate...</option>
          {candidates.map(c => (
            <option key={c.id} value={c.id}>
              {c.name} · TFES {c.tfes} · {c.tier}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="text-sm font-semibold text-foreground mb-1.5 block">Project</label>
        <select
          value={project}
          onChange={e => setProject(e.target.value)}
          className="w-full h-10 px-3 rounded-lg border border-border bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          data-testid="select-compose-project"
        >
          <option value="">Select a project...</option>
          {projects.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
      <Button
        disabled={!selectedId || !project}
        onClick={() => onSend(selectedId, project)}
        className="w-full font-semibold gap-2 shadow-sm mt-2"
        data-testid="button-send-invitation"
      >
        <Send className="w-4 h-4" />
        Send Invitation
      </Button>
    </div>
  );
}
