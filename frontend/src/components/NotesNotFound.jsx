import { NotebookIcon } from "lucide-react";
import { Link } from "react-router";

const NotesNotFound = () => {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center space-y-6 px-6 py-24 text-center sm:py-32">
      <div className="rounded-[2rem] border border-violet-200/15 bg-gradient-to-br from-violet-400/15 to-fuchsia-400/10 p-8 shadow-[0_0_60px_rgb(167_139_250/14%)]">
        <NotebookIcon className="size-10 text-violet-200" strokeWidth={1.5} />
      </div>
      <h3 className="text-3xl font-bold tracking-tight text-[#f0edf7]">No notes yet</h3>
      <p className="text-base-content/70">
        Ready to organize your thoughts? Create your first note to get started
        on your journey.
      </p>
      <Link to="/create" className="btn btn-primary">
        Create Your First Note
      </Link>
    </div>
  );
};
export default NotesNotFound;
