import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router";
import { formatDate } from "../lib/utils";
import api from "../lib/axios";
import toast from "react-hot-toast";

const NoteCard = ({ note, setNotes }) => {
  const handleDelete = async (e, id) => {
    e.preventDefault();
    if (!window.confirm("Are you sure?")) return;

    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note._id !== id));
      toast.success("Note deleted successfully");
    } catch (error) {
      console.error("Error in handleDelete", error);
      toast.error("Failed to delete note");
    }
  };

  return (
    <Link to={`/note/${note._id}`} className="group block h-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-[#11101a]">
      <div className="note-card flex h-full min-h-56 flex-col rounded-2xl border border-white/8 p-5 sm:p-6">
        <h3 className="mb-3 line-clamp-2 text-xl font-semibold leading-snug tracking-tight text-[#f0edf7] transition-colors group-hover:text-[#d8c6ff]">{note.title}</h3>
        <p className="line-clamp-5 flex-1 whitespace-pre-wrap break-words text-sm leading-7 text-base-content/70">{note.content}</p>
        <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4">
          <span className="text-xs font-medium tracking-wide text-base-content/45">{formatDate(new Date(note.createdAt))}</span>
          <div className="flex items-center gap-2 text-base-content/45">
            <PenSquareIcon className="size-4 transition-colors group-hover:text-primary" />
            <button onClick={(e) => handleDelete(e, note._id)} className="btn btn-ghost btn-circle btn-xs text-base-content/45 hover:bg-error/15 hover:text-error">
              <Trash2Icon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;
