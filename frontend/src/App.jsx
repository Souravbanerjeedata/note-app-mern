import { Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import NoteDetailpage from "./pages/NoteDetailpage";
import CreatePage from "./pages/CreatePage";
import { toast } from "react-hot-toast";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/note/:id" element={<NoteDetailpage />} />
      </Routes>
    </div>
  );
};

export default App;
