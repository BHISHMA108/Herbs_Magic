import './NewSignIn.css'

import { useState } from 'react'
import SignInForm from './SignInForm'

// import { ThemeProvider } from "@emotion/react";
// import theme from "./theme";
// import RegisterForm from "./RegisterForm";

const NewSignIn = () => {
	const [activeForm, setActiveFrom] = useState('signIn')
	return (
		// <div className="new-sign-in-div">
		<div className="new-sign-in">
			<div className="new-sign-in-header" style={{ width: '100%' }}>
				<h1 className="font-semibold text-[25px] text-[#24423A] uppercase">
					{activeForm === 'signIn' ? 'LOGIN' : 'SIGN UP'}
				</h1>
			</div>
			{activeForm === 'signIn' ? (
				<SignInForm toggleForm={setActiveFrom} />
			) : (
				<>
					{/* <ThemeProvider> */}
					{/* <RegisterForm toggleForm={setActiveFrom} /> */}
					{/* </ThemeProvider> */}
				</>
			)}
		</div>
		// </div>
	)
}

export default NewSignIn
