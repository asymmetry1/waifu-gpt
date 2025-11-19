import './homepage.css';
import { assets } from '../../assets/assets';
import { Bgimg } from '../../components/image-container/image-container';
import { Link } from 'react-router';

const Homepage = () => {
  return (
    <div className='homepage'>
      <div>
        <Bgimg imageSrc={assets.bg} altText="background" />
        <div className='wtext'>
          <h1>welcome to waifu-gpt</h1>
          <Link to="/dashboard" className='start'>Start Chatting</Link>
        </div>
      </div>
    </div>
  );
}

export default Homepage;
