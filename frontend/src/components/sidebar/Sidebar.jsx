import Conversations from "./Conversations";
import LogoutButton from "./LogoutButton";
import SearchInput from "./SearchInput";
import { useAuthContext } from "../../context/AuthContext";

const Sidebar = () => {
  const { authUser } = useAuthContext(); // Use context directly

  return (
    <div className="w-72 sm:w-80 md:w-96 p-4 flex flex-col bg-[#0ff]/10 backdrop-blur-xl border-r border-cyan-400/30 rounded-lg shadow-[0_0_15px_#0ff]">

      {/* Search Input */}
      <SearchInput />

      {/* Divider */}
      <div className="divider px-3"></div>

      {/* Conversations List */}
      <Conversations />

      {/* Logout Button */}
      <div className="mt-auto">
       
		<div className="mb-4 flex items-center gap-3 p-2 bg-[#0ff]/20 border border-cyan-400/40 rounded-lg shadow-[0_0_10px_#0ff] transition hover:shadow-[0_0_15px_#0ff]">
        {authUser ? (
          <>
            {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-cyan-400 flex items-center justify-center text-gray-900 font-bold">
              {authUser.username.charAt(0).toUpperCase()}
            </div>
            <span className="text-white font-semibold">{authUser.username}</span>
          </>
        ) : (
          <span className="text-gray-400">Not logged in</span>
        )}
      </div>
	   <LogoutButton />
      </div>
	  
    </div>
  );
};

export default Sidebar;
