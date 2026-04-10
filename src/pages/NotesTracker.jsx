import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./NotesTracker.css";

export default function NotesTracker() {
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [topics, setTopics] = useState([]);
  const [checklist, setChecklist] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [newTopic, setNewTopic] = useState("");
  const [newChecklistItem, setNewChecklistItem] = useState("");
  const [activeTab, setActiveTab] = useState("notes");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // Load data from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem("userNotes");
    const savedTopics = localStorage.getItem("userTopics");
    const savedChecklist = localStorage.getItem("userChecklist");

    if (savedNotes) setNotes(JSON.parse(savedNotes));
    if (savedTopics) setTopics(JSON.parse(savedTopics));
    if (savedChecklist) setChecklist(JSON.parse(savedChecklist));
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("userNotes", JSON.stringify(notes));
  }, [notes]);

  // Save topics to localStorage
  useEffect(() => {
    localStorage.setItem("userTopics", JSON.stringify(topics));
  }, [topics]);

  // Save checklist to localStorage
  useEffect(() => {
    localStorage.setItem("userChecklist", JSON.stringify(checklist));
  }, [checklist]);

  // Add a new note
  const addNote = () => {
    if (newNote.trim()) {
      const note = {
        id: Date.now(),
        text: newNote,
        createdAt: new Date().toLocaleString(),
      };
      setNotes([note, ...notes]);
      setNewNote("");
    }
  };

  // Delete a note
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  // Add a new topic
  const addTopic = () => {
    if (newTopic.trim()) {
      const topic = {
        id: Date.now(),
        name: newTopic,
        status: "Not started",
        createdAt: new Date().toLocaleString(),
      };
      setTopics([topic, ...topics]);
      setNewTopic("");
    }
  };

  // Update topic status
  const updateTopicStatus = (id, newStatus) => {
    setTopics(
      topics.map((topic) =>
        topic.id === id ? { ...topic, status: newStatus } : topic
      )
    );
  };

  // Delete a topic
  const deleteTopic = (id) => {
    setTopics(topics.filter((topic) => topic.id !== id));
  };

  // Add checklist item
  const addChecklistItem = () => {
    if (newChecklistItem.trim()) {
      const item = {
        id: Date.now(),
        text: newChecklistItem,
        completed: false,
        createdAt: new Date().toLocaleString(),
      };
      setChecklist([item, ...checklist]);
      setNewChecklistItem("");
    }
  };

  // Toggle checklist item
  const toggleChecklistItem = (id) => {
    setChecklist(
      checklist.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  // Delete checklist item
  const deleteChecklistItem = (id) => {
    setChecklist(checklist.filter((item) => item.id !== id));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "#4CAF50";
      case "In progress":
        return "#FF9800";
      case "Not started":
        return "#f44336";
      default:
        return "#999";
    }
  };

  // Filter functions
  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTopics = topics.filter((topic) => {
    const matchesSearch = topic.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      filterStatus === "All" || topic.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const completedTopics = topics.filter((t) => t.status === "Completed").length;
  const inProgressTopics = topics.filter(
    (t) => t.status === "In progress"
  ).length;
  const notStartedTopics = topics.filter(
    (t) => t.status === "Not started"
  ).length;
  const completedChecklistItems = checklist.filter((c) => c.completed).length;

  return (
    <div className="notes-tracker-container">
      <div className="tracker-header">
        <div>
          <h1>📚 Notes & Revision Tracker</h1>
          <p className="subtitle">Organize your studies with notes, topics, and revision checklist</p>
        </div>
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back to Dashboard
        </button>
      </div>

      {/* Statistics */}
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-number">{notes.length}</div>
          <div className="stat-label">Notes</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{topics.length}</div>
          <div className="stat-label">Topics</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {completedTopics}/{topics.length || 0}
          </div>
          <div className="stat-label">Topics Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {completedChecklistItems}/{checklist.length || 0}
          </div>
          <div className="stat-label">Checklist Done</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab ${activeTab === "notes" ? "active" : ""}`}
          onClick={() => setActiveTab("notes")}
        >
          📝 Notes
        </button>
        <button
          className={`tab ${activeTab === "topics" ? "active" : ""}`}
          onClick={() => setActiveTab("topics")}
        >
          📋 Topics
        </button>
        <button
          className={`tab ${activeTab === "checklist" ? "active" : ""}`}
          onClick={() => setActiveTab("checklist")}
        >
          ✅ Revision Checklist
        </button>
      </div>

      {/* Notes Tab */}
      {activeTab === "notes" && (
        <div className="tab-content">
          <div className="input-section">
            <h2>Add a New Note</h2>
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && e.ctrlKey && addNote()}
              placeholder="Enter your note here... (Ctrl+Enter to add)"
              className="note-input"
              rows="4"
            />
            <button className="add-btn" onClick={addNote}>
              + Add Note
            </button>
          </div>

          <div className="items-section">
            <div className="section-header">
              <h2>Your Notes ({filteredNotes.length})</h2>
              <input
                type="text"
                placeholder="🔍 Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            {filteredNotes.length === 0 ? (
              <p className="empty-message">
                {searchQuery ? "No matching notes found." : "No notes yet. Start adding notes!"}
              </p>
            ) : (
              <div className="notes-list">
                {filteredNotes.map((note) => (
                  <div key={note.id} className="note-item">
                    <div className="note-content">
                      <p className="note-text">{note.text}</p>
                      <span className="note-time">{note.createdAt}</span>
                    </div>
                    <button
                      className="delete-btn"
                      onClick={() => deleteNote(note.id)}
                      title="Delete note"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Topics Tab */}
      {activeTab === "topics" && (
        <div className="tab-content">
          <div className="input-section">
            <h2>Add a New Topic</h2>
            <div className="topic-input-group">
              <input
                type="text"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTopic()}
                placeholder="Enter topic name..."
                className="topic-input"
              />
              <button className="add-btn" onClick={addTopic}>
                + Add Topic
              </button>
            </div>
          </div>

          <div className="topic-stats">
            <div className="stat-bar">
              <span style={{ color: "#4CAF50" }}>✓ Completed: {completedTopics}</span>
              <span style={{ color: "#FF9800" }}>⏳ In Progress: {inProgressTopics}</span>
              <span style={{ color: "#f44336" }}>✗ Not Started: {notStartedTopics}</span>
            </div>
          </div>

          <div className="items-section">
            <div className="section-header">
              <h2>Topics ({filteredTopics.length})</h2>
              <div className="filter-group">
                <input
                  type="text"
                  placeholder="🔍 Search topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="filter-select"
                >
                  <option value="All">All Status</option>
                  <option value="Not started">Not started</option>
                  <option value="In progress">In progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
            {filteredTopics.length === 0 ? (
              <p className="empty-message">
                {searchQuery || filterStatus !== "All" 
                  ? "No matching topics found." 
                  : "No topics yet. Start tracking your topics!"}
              </p>
            ) : (
              <div className="topics-list">
                {filteredTopics.map((topic) => (
                  <div key={topic.id} className="topic-item">
                    <div className="topic-content">
                      <p className="topic-name">{topic.name}</p>
                      <span className="topic-time">{topic.createdAt}</span>
                    </div>
                    <select
                      value={topic.status}
                      onChange={(e) => updateTopicStatus(topic.id, e.target.value)}
                      className="status-select"
                      style={{ borderLeft: `4px solid ${getStatusColor(topic.status)}` }}
                    >
                      <option value="Not started">Not started</option>
                      <option value="In progress">In progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <button
                      className="delete-btn"
                      onClick={() => deleteTopic(topic.id)}
                      title="Delete topic"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checklist Tab */}
      {activeTab === "checklist" && (
        <div className="tab-content">
          <div className="input-section">
            <h2>Add to Revision Checklist</h2>
            <div className="topic-input-group">
              <input
                type="text"
                value={newChecklistItem}
                onChange={(e) => setNewChecklistItem(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addChecklistItem()}
                placeholder="Enter revision item..."
                className="topic-input"
              />
              <button className="add-btn" onClick={addChecklistItem}>
                + Add Item
              </button>
            </div>
          </div>

          <div className="progress-bar">
            <div className="completed-bar">
              {checklist.length > 0 ? (
                <>
                  <div
                    className="filled"
                    style={{
                      width: `${(completedChecklistItems / checklist.length) * 100}%`,
                    }}
                  ></div>
                  <span className="progress-text">
                    {completedChecklistItems}/{checklist.length} ({checklist.length > 0 ? Math.round((completedChecklistItems / checklist.length) * 100) : 0}%)
                  </span>
                </>
              ) : (
                <span className="progress-text">No items yet</span>
              )}
            </div>
          </div>

          <div className="items-section">
            <div className="section-header">
              <h2>Revision Items ({checklist.length})</h2>
              <input
                type="text"
                placeholder="🔍 Search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            {checklist.length === 0 ? (
              <p className="empty-message">No revision items yet. Start building your checklist!</p>
            ) : (
              <div className="checklist">
                {checklist.filter(item => 
                  item.text.toLowerCase().includes(searchQuery.toLowerCase())
                ).map((item) => (
                  <div key={item.id} className="checklist-item">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => toggleChecklistItem(item.id)}
                      className="checklist-checkbox"
                    />
                    <label
                      className={`checklist-label ${item.completed ? "completed" : ""}`}
                    >
                      {item.text}
                    </label>
                    <span className="item-time">{item.createdAt}</span>
                    <button
                      className="delete-btn"
                      onClick={() => deleteChecklistItem(item.id)}
                      title="Delete item"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
