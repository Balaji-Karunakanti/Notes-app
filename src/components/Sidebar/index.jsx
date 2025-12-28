import { NavLink } from "react-router-dom";
export const Sidebar = () => {
 const getStyles = ({isActive})=>{
  return isActive ?' text-white bg-indigo-800 flex align-center gap-1 px-2 py-1 rounded-tr-full rounded-br-full  ' : ' hover:text-white hover:bg-indigo-800 flex align-center gap-1  rounded-tr-full rounded-br-full' 
 }

  return (
    <aside className="flex  flex-col gap-3 border-r-2 w-37.5 border-gray-100 h-screen p-3 ">
      <NavLink className={getStyles}  to="/">
        <span class="material-symbols-outlined">home</span>
        <span>Home</span>
      </NavLink>
      <NavLink className={getStyles}   to="/archive">
        <span class="material-symbols-outlined">archive</span>
        <span>Archive</span>
      </NavLink>
      <NavLink className={getStyles}  to="/important">
        <span class="material-symbols-outlined">label_important</span>

        <span>Important</span>
      </NavLink>
      <NavLink className={getStyles}   to="/Bin">
        <span class="material-symbols-outlined">delete</span>
        <span>Bin</span>
      </NavLink>
    </aside>
  );
};
