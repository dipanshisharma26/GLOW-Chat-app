import MessageContainer from "../../components/messages/MessageContainer";
import Sidebar from "../../components/sidebar/Sidebar";

const Home = () => {
	return (
		<div className='flex sm:h-[450px] md:h-[550px] rounded-lg overflow-hidden 
            bg-[#0ff]/20 border border-[#0ff]/50 backdrop-blur-lg 
            shadow-[0_0_20px_#0ff]'>
			<Sidebar />
			<MessageContainer />
		</div>
	);
};
export default Home;
