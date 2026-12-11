import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router";
import api from "../lib/axios";
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.error("Error fetching note", error);
        toast.error("Failed to fetch the note");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note is deleted");
      navigate("/");
    } catch (error) {
      console.error("Error deleting the note", error);
      toast.error("Failed to delete note");
    }
  };
  const handleSave = async () => {
    if (!note.title.trim() || !note.content.trim()) {
      toast.error("Please fill in both Title & Content");
      return;
    }

    setSaving(true);

    try {
      await api.put(`/notes/${id}`, note);
      toast.success("Note was updated");
      navigate("/");
    } catch (error) {
      console.error("Error updating the note", error);
      toast.error("Failed to update note");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-primary">
        <LoaderIcon className="size-10 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <div>
          <div className="mb-8 flex items-center justify-between gap-3">
            <Link
              to="/"
              className="btn btn-ghost gap-2 rounded-xl text-base-content/70 hover:text-base-content"
            >
              <ArrowLeftIcon className="size-4" />
              Back to Notes
            </Link>
            <button
              onClick={handleDelete}
              className="btn btn-error btn-outline rounded-xl"
            >
              <Trash2Icon className="h-5 w-5" />
              Delete Note
            </button>
          </div>
          <div className="note-editor rounded-3xl border border-white/8 p-6 sm:p-10">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="label py-0">
                  <span className="label-text text-sm font-semibold text-base-content/75">
                    Title
                  </span>
                </label>
                <input
                  type="text"
                  className="note-field input input-bordered h-13 w-full rounded-xl border-white/10 text-base-content placeholder:text-base-content/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Note Title"
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="label py-0">
                  <span className="label-text text-sm font-semibold text-base-content/75">
                    Content
                  </span>
                </label>
                <textarea
                  type="text"
                  className="note-field textarea textarea-bordered min-h-80 w-full resize-y rounded-xl border-white/10 text-base leading-7 text-base-content placeholder:text-base-content/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Write your note here..."
                  value={note.content}
                  onChange={(e) =>
                    setNote({ ...note, content: e.target.value })
                  }
                />
              </div>
              <div className="flex justify-end border-t border-white/8 pt-5">
                <button
                  disabled={saving}
                  onClick={handleSave}
                  className="btn btn-primary min-w-40 rounded-xl px-6 font-semibold shadow-lg shadow-primary/15 transition-transform hover:-translate-y-0.5"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteDetailPage;
