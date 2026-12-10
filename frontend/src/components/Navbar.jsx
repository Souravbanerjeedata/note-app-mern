import { Link } from "react-router";
import { PlusIcon } from "lucide-react";

const NavBar = () => {
  return (
    <header>
      <div>
        <div>
          <h1>Notepad</h1>
          <div>
            <Link to={"/create"}></Link>
            <PlusIcon />
            <span>new Note</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
