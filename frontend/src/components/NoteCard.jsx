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
    <Link to={`/note/${note._id}`}>
      <div>
        <h3>{note.title}</h3>
        <p>{note.content}</p>
        <div>
          <span>{formatDate(new Date(note.createdAt))}</span>
          <div>
            <PenSquareIcon />
            <button onClick={(e) => handleDelete(e, note._id)}>
              <Trash2Icon />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;
