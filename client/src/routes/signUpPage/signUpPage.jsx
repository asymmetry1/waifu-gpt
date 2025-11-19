import './signUpPage.css'
import { SignUp } from '@clerk/clerk-react'
import { Bgimg } from '../../components/image-container/image-container'
import { assets } from '../../assets/assets'

const SignUPPage = () => {
  return (
    <div>
      <div className='signUpPage'>
        <SignUp path="/sign-up" signInUrl='sign-in'/>
      </div>
      <Bgimg imageSrc={assets.bg} />
    </div>
  )
}

export default SignUPPage