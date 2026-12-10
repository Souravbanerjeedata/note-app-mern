import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router";
import { formatDate } from "../lib/utils";

const NoteCard = ({ note }) => {
  return (
    <Link to={`/note/${note._id}`}>
      <div>
        <h3>{note.title}</h3>
        <p>{note.content}</p>
        <div>
          <span>{formatDate(new Date(note.createdAt))}</span>
          <div>
            <PenSquareIcon />
            <button>
              <Trash2Icon />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;
