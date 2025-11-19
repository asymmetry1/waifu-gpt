import { assets } from '../../assets/assets';
import { Bgimg } from '../../components/image-container/image-container';
import './signInPage.css'
import { SignIn } from '@clerk/clerk-react'

const SignInPage = () => {
  return (
    <div>
      <div className='signInPage'>
        <SignIn path="/sign-in" signUpUrl='/sign-up'forceRedirectUrl="/dashboard" />
      </div>
      <Bgimg imageSrc={assets.bg} />
    </div>
  );
}

export default SignInPage;