import './dashboardPage.css'
import { assets } from '../../assets/assets';
import { Bgimg, Waifuimg } from '../../components/image-container/image-container';
import Sidebar from '../../components/sidebar/sidebar';
import Textbox from '../../components/text-box/text-box';
import NewPrompt from '../../components/newPrompt/newPrompt';
import { Link } from 'react-router';

const DashboardPage = () => {
  return (
    <div className='dashboardPage'>
      <Sidebar />
      <div>
        <Bgimg imageSrc={assets.bg} altText="background" />
        <Waifuimg imageSrc={assets.waifu}/>
        <div className='cards'>
          <div className='card'>
            <span>
              <Link to="/dashboard/chats/12314">Create a New Chat</Link>
            </span>
          </div>
          <div className='card'>
            <span>Analyze Image</span>
          </div>
          <div className='card'>
            <span>Something Interesting</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;