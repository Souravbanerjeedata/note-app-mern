import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import api from "../lib/axios";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("All fields are required");
      return;
    }

    setLoading(true);
    try {
      await api.post("/notes", { title, content });
      toast.success("Note created successfully");
      navigate("/");
    } catch (error) {
      console.log("Error creating note", error);
      if (error.response.status === 429) {
        toast.error("Slow down! You are creating notes too fast", {
          duration: 4000,
          icon: "⚠️",
        });
      } else {
        toast.error("Failed to create note!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <div>
          <Link to={"/"} className="btn btn-ghost mb-8 gap-2 rounded-xl text-base-content/70 hover:text-base-content">
            <ArrowLeftIcon className="size-4" />
            Back to notes
          </Link>

          <div className="note-editor rounded-3xl border border-white/8 p-6 sm:p-10">
            <div>
              <h2 className="mb-8 text-3xl font-bold tracking-tight text-[#f0edf7] sm:text-4xl">Create new note</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="label py-0">
                    <span className="label-text text-sm font-semibold text-base-content/75">Title</span>
                  </label>
                  <input
                    type="text"
                    className="note-field input input-bordered h-13 w-full rounded-xl border-white/10 text-base-content placeholder:text-base-content/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Note Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="label py-0">
                    <span className="label-text text-sm font-semibold text-base-content/75">Content</span>
                  </label>
                  <textarea
                    placeholder="Write your note here"
                    className="note-field textarea textarea-bordered min-h-72 w-full resize-y rounded-xl border-white/10 text-base leading-7 text-base-content placeholder:text-base-content/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>
                <div className="flex justify-end border-t border-white/8 pt-5">
                  <button type="submit" disabled={loading} className="btn btn-primary min-w-40 rounded-xl px-6 font-semibold shadow-lg shadow-primary/15 transition-transform hover:-translate-y-0.5">
                    {loading ? "Creating..." : "Create Note"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;
