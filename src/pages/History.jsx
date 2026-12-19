
import { useState, useEffect } from "react";
import {
  Copy,
  Trash2,
  FileText,
  Clock,
  History as HistoryIcon
} from "lucide-react";
import {
  getHistory,
  deleteHistoryEntry,
  clearHistory
} from "../utils/history";


const History = () => {
  const [history, setHistory] = useState([]);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(2)} KB`;
    if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
    return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  const handleCopy = async (hash, id) => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedId(id);

      setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy hash:", error);
    }
  };

  const handleDelete = (id) => {
    const updatedHistory = deleteHistoryEntry(id);
    setHistory(updatedHistory);
  };

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
  };

  return (
    <div className="bg-[#040a18] home-hero min-h-screen py-32 px-5">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col gap-3 mb-10">
          <h1 className="text-white text-3xl md:text-4xl font-bold">
            Scan History
          </h1>

          <p className="text-slate-400 text-base md:text-lg">
            View and manage your previously generated SHA-256 fingerprints.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">

          <div className="bg-[#0D1728] border border-slate-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <HistoryIcon className="text-blue-500" size={22} />
              <p className="text-slate-400">Total scans</p>
            </div>

            <h2 className="text-white text-3xl font-bold">
              {history.length}
            </h2>
          </div>

          <div className="bg-[#0D1728] border border-slate-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <Clock className="text-blue-500" size={22} />
              <p className="text-slate-400">Last scan</p>
            </div>

            <h2 className="text-white text-xl font-semibold">
              {history.length > 0
                ? formatDate(history[0].date)
                : "No scans yet"}
            </h2>
          </div>

        </div>

        {/* History heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">

          <h2 className="text-white text-xl font-semibold">
            Previous scans
          </h2>

          {history.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
            >
              <Trash2 size={17} />
              Clear history
            </button>
          )}

        </div>

        {/* Empty state */}
        {history.length === 0 && (
          <div className="bg-[#0D1728] border border-slate-800 rounded-xl p-10 flex flex-col items-center text-center gap-4">

            <FileText size={45} className="text-slate-500" />

            <h3 className="text-white text-xl font-semibold">
              No scan history yet
            </h3>

            <p className="text-slate-400 max-w-md">
              Start by scanning your first file. Your generated SHA-256
              fingerprints will appear here.
            </p>

          </div>
        )}

        {/* History list */}
        <div className="flex flex-col gap-5">

          {history.map((entry) => (
            <div
              key={entry.id}
              className="bg-[#0D1728] border border-slate-800 rounded-xl p-5 md:p-6 flex flex-col gap-5"
            >

              {/* File information */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="text-blue-500 shrink-0" size={25} />

                  <div className="min-w-0">
                    <h3 className="text-white font-semibold break-all">
                      {entry.fileName}
                    </h3>

                    <p className="text-slate-400 text-sm">
                      {formatFileSize(entry.fileSize)} · {entry.fileType}
                    </p>
                  </div>
                </div>

                <p className="text-slate-500 text-xs">
                  {formatDate(entry.date)}
                </p>

              </div>

              {/* Hash */}
              <div className="bg-[#040a18] rounded-lg p-4">

                <p className="text-slate-500 text-xs mb-2">
                  SHA-256 HASH
                </p>

                <p className="text-blue-300 text-sm break-all font-mono">
                  {entry.hash}
                </p>

              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3">

                <button
                  onClick={() => handleCopy(entry.hash, entry.id)}
                  className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm transition-colors"
                >
                  <Copy size={16} />
                  {copiedId === entry.id ? "Copied!" : "Copy hash"}
                </button>

                <button
                  onClick={() => handleDelete(entry.id)}
                  className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm transition-colors"
                >
                  <Trash2 size={16} />
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default History;
