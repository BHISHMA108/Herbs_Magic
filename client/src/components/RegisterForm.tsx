// import React, { SetStateAction, useEffect, useState } from 'react'
// import {
// 	Typography,
// 	TextField,
// 	Button,
// 	Stepper,
// 	Step,
// 	StepLabel,
// 	Alert,
// 	LinearProgress,
// } from '@mui/material'

// import MuiPhoneNumber from 'mui-phone-number'
// import {
// 	useForm,
// 	Controller,
// 	FormProvider,
// 	useFormContext,
// } from 'react-hook-form'
// import { MuiOtpInput } from 'mui-one-time-password-input'
// import validator from 'validator'
// import { toast } from 'react-hot-toast'
// import axios from 'axios'
// // import { DevTool } from "@hookform/devtools";
// import { useDispatch, useSelector } from 'react-redux'
// // import { register } from '../redux/Features/auth/authSlice'
// import { AppDispatch } from '@/redux/store'
// import { sendGAEvent } from '@next/third-parties/google'
// import * as fbq from '../utils/fbTracker'

// function getSteps() {
// 	return [
// 		'Basic Information',
// 		'Email Verification',
// 		'Phone Verification',
// 		'Username & Password',
// 	]
// }

// interface BasicFormProps {
// 	handleNext: (data: object) => void
// 	activeStep: number
// 	handleBack: () => void
// }

// const BasicForm: React.FC<BasicFormProps> = ({
// 	handleNext,
// 	activeStep,
// 	handleBack,
// }) => {
// 	const {
// 		control,
// 		formState: { errors },
// 	} = useFormContext()
// 	console.log(errors)
// 	return (
// 		<>
// 			<Controller
// 				control={control}
// 				name="firstName"
// 				rules={{ required: 'First name is required' }}
// 				render={({ field }) => (
// 					<TextField
// 						InputLabelProps={{ style: { fontFamily: 'Inter' } }}
// 						InputProps={{ style: { fontFamily: 'Inter' } }}
// 						sx={{ fontFamily: 'Inter' }}
// 						id="first-name"
// 						label="First Name"
// 						variant="outlined"
// 						placeholder="Enter Your First Name"
// 						fullWidth
// 						margin="normal"
// 						{...field}
// 						error={!!errors.firstName}
// 						helperText={
// 							errors.firstName
// 								? String(errors.firstName?.message)
// 								: null
// 						}
// 					/>
// 				)}
// 			/>

// 			<Controller
// 				control={control}
// 				name="lastName"
// 				rules={{ required: 'Last Name is required' }}
// 				render={({ field }) => (
// 					<TextField
// 						InputLabelProps={{ style: { fontFamily: 'Inter' } }}
// 						InputProps={{ style: { fontFamily: 'Inter' } }}
// 						sx={{ fontFamily: 'Inter' }}
// 						id="last-name"
// 						label="Last Name"
// 						variant="outlined"
// 						placeholder="Enter Your Last Name"
// 						fullWidth
// 						margin="normal"
// 						{...field}
// 						error={!!errors.lastName}
// 						helperText={
// 							errors.lastName
// 								? String(errors.lastName?.message)
// 								: null
// 						}
// 					/>
// 				)}
// 			/>
// 			<div style={{ display: 'flex', justifyContent: 'space-between' }}>
// 				<Button
// 					//    className={classNamees.button}
// 					disabled={activeStep === 0}
// 					onClick={handleBack}
// 				>
// 					back
// 				</Button>
// 				<Button
// 					//    className={classNamees.button}
// 					variant="contained"
// 					// color="primary"
// 					//    onClick={handleNext}
// 					type="submit"
// 					sx={{ background: '#24423A', fontFamily: 'Inter' }}
// 				>
// 					{activeStep === 4 - 1 ? 'Finish' : 'Next'}
// 				</Button>
// 			</div>
// 		</>
// 	)
// }
// const EmailVerification: React.FC<BasicFormProps> = ({
// 	handleNext,
// 	activeStep,
// 	handleBack,
// }) => {
// 	const {
// 		control,
// 		getValues,
// 		formState: { errors },
// 	} = useFormContext()
// 	const [isEmailVerified, setIsEmailVerified] = useState(false)
// 	const [otp, setOtp] = useState('')
// 	const [error, setError] = useState('')
// 	const [isOtpSent, setIsOtpSent] = useState(false)
// 	const handleChange = (val: SetStateAction<string>) => {
// 		setOtp(val)
// 	}
// 	function matchIsString(text: any) {
// 		const isString = typeof text === 'string'
// 		return isString
// 	}
// 	function matchIsNumeric(text: any) {
// 		console.log(text)
// 		const isNumber = typeof text === 'number'
// 		const isString = matchIsString(text)
// 		return (isNumber || (isString && text !== '')) && !isNaN(Number(text))
// 	}

// 	const validateChar = (value: any, index: any) => {
// 		console.log(value)
// 		return matchIsNumeric(value)
// 	}
// 	// Send OTP on Email
// 	const sendEmailOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
// 		let email = getValues().email
// 		console.log(email)
// 		e.preventDefault()
// 		setError('')
// 		let isEmail = validator.isEmail(email)
// 		if (!isEmail) {
// 			setError('Please enter valid email')
// 			return
// 		}
// 		toast('Sending OTP on email')
// 		const response = await axios.post('/api/sendEmailOTP', { email })
// 		if (response.data.message) {
// 			toast.success('OTP sent successfully on Mail')
// 			setIsOtpSent(true)
// 			sendGAEvent('event', 'send_email_otp', { value: email })
// 			fbq.event('send_email_otp', { value: email })
// 		} else if (response.data.error) {
// 			toast.error(response.data.error)
// 		}
// 	}

// 	// Verify Otp
// 	const verifyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
// 		e.preventDefault()
// 		if (otp.length < 6) {
// 			setError('Enter correct OTP')
// 		}
// 		setError('')
// 		toast('Verifying OTP')
// 		let obj = {
// 			email: getValues().email,
// 			otp: otp,
// 		}
// 		try {
// 			const response = await axios.post('/api/verifyEmailOTP', obj)
// 			if (response.data.message) {
// 				toast.success(response.data.message)
// 				setIsEmailVerified(true)
// 				sendGAEvent('event', 'email_verified', { value: obj.email })
// 				fbq.event('email_verified', { value: obj.email })
// 			}
// 		} catch (error: any) {
// 			toast.error(error.response.data.error)
// 		}
// 	}
// 	return (
// 		<>
// 			<Controller
// 				control={control}
// 				name="email"
// 				rules={{ required: 'Email is required' }}
// 				render={({ field }) => (
// 					<TextField
// 						InputLabelProps={{ style: { fontFamily: 'Inter' } }}
// 						InputProps={{ style: { fontFamily: 'Inter' } }}
// 						sx={{ fontFamily: 'Inter' }}
// 						type="email"
// 						id="email"
// 						label="E-mail"
// 						variant="outlined"
// 						placeholder="Enter Your E-mail Address"
// 						fullWidth
// 						margin="normal"
// 						{...field}
// 						error={!!errors.email}
// 						helperText={
// 							errors.email ? String(errors.email?.message) : null
// 						}
// 						// value={email}
// 						// onChange={(e)=> setEmail(e.target.value)}
// 					/>
// 				)}
// 			/>
// 			<Button
// 				style={{ margin: '10px 0' }}
// 				variant="outlined"
// 				onClick={sendEmailOtp}
// 				sx={{
// 					border: '1px solid #24423A',
// 					color: '#24423A',
// 					fontFamily: 'Inter',
// 				}}
// 			>
// 				Send OTP
// 			</Button>
// 			<div style={{ width: '100%' }}>
// 				<MuiOtpInput
// 					display={'flex'}
// 					gap={1}
// 					length={6}
// 					value={otp}
// 					onChange={handleChange}
// 					validateChar={validateChar}
// 				/>
// 			</div>
// 			<Button
// 				style={{ margin: '10px 0' }}
// 				variant="outlined"
// 				disabled={!isOtpSent}
// 				onClick={verifyEmail}
// 				sx={{
// 					border: '1px solid #24423A',
// 					color: '#24423A',
// 					fontFamily: 'Inter',
// 				}}
// 			>
// 				Verify OTP
// 			</Button>
// 			{error && <Alert severity="error">{error} </Alert>}

// 			<div style={{ display: 'flex', justifyContent: 'space-between' }}>
// 				<Button
// 					//    className={classNamees.button}
// 					disabled={activeStep === 0}
// 					onClick={handleBack}
// 				>
// 					back
// 				</Button>
// 				<Button
// 					//    className={classNamees.button}
// 					disabled={!isEmailVerified}
// 					variant="contained"
// 					color="primary"
// 					// onClick={handleNext}
// 					type="submit"
// 					className=" bg-[#24423A]"
// 					sx={{ background: '#24423A', fontFamily: 'Inter' }}
// 				>
// 					{activeStep === 4 - 1 ? 'Finish' : 'Next'}
// 				</Button>
// 			</div>
// 		</>
// 	)
// }
// const PhoneVerification: React.FC<BasicFormProps> = ({
// 	handleNext,
// 	activeStep,
// 	handleBack,
// }) => {
// 	const {
// 		control,
// 		getValues,
// 		formState: { errors },
// 	} = useFormContext()
// 	const [otp, setOtp] = useState()
// 	const [isOtpSent, setIsOtpSent] = useState(false)
// 	const [error, setError] = useState('')
// 	// const [phone, setPhone] = useState("");
// 	const [isPhoneVerified, setIsPhoneVerified] = useState(false)
// 	const handleChange = (val: any) => {
// 		setOtp(val)
// 	}
// 	const sendPhoneOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
// 		e.preventDefault()
// 		setError('')
// 		toast('Sending OTP on SMS')
// 		try {
// 			const response = await axios.post('/api/generateWpOtp', {
// 				number: getValues().phone,
// 			})
// 			console.log(response)
// 			if (response.data.message) {
// 				toast.success(response.data.message)
// 				setIsOtpSent(true)
// 				sendGAEvent('event', 'send_phone_otp', {
// 					value: getValues().phone,
// 				})
// 				fbq.event('send_phone_otp', { value: getValues().phone })
// 			}
// 		} catch (error: any) {
// 			if (error.response.data.error) {
// 				toast.error(error.response.data.error)
// 			} else {
// 				toast.error(error)
// 			}
// 		}
// 	}
// 	const verifyPhone = async (e: React.MouseEvent<HTMLButtonElement>) => {
// 		e.preventDefault()
// 		setError('')
// 		toast('Verifying OTP')
// 		try {
// 			let obj = {
// 				number: getValues().phone,
// 				otp: Number(otp),
// 			}
// 			const response = await axios.post('/api/verifyWpOtp', obj)
// 			if (response.data.message) {
// 				toast.success(response.data.message)
// 				setIsPhoneVerified(true)
// 				sendGAEvent('event', 'phone_verified', {
// 					value: getValues().phone,
// 				})
// 				fbq.event('phone_verified', { value: getValues().phone })
// 			}
// 		} catch (error: any) {
// 			if (error.response.data.error) {
// 				toast.error(error.response.data.error)
// 			} else {
// 				toast.error(error)
// 			}
// 		}
// 	}
// 	function matchIsString(text: any) {
// 		const isString = typeof text === 'string'
// 		return isString
// 	}
// 	function matchIsNumeric(text: any) {
// 		console.log(text)
// 		const isNumber = typeof text === 'number'
// 		const isString = matchIsString(text)
// 		return (isNumber || (isString && text !== '')) && !isNaN(Number(text))
// 	}

// 	const validateChar = (value: any, index: any) => {
// 		console.log(value)
// 		return matchIsNumeric(value)
// 	}
// 	return (
// 		<>
// 			<Controller
// 				name="phone"
// 				control={control}
// 				rules={{ required: 'Phone Number is required' }}
// 				render={({ field }) => (
// 					<MuiPhoneNumber
// 						InputLabelProps={{ style: { fontFamily: 'Inter' } }}
// 						InputProps={{ style: { fontFamily: 'Inter' } }}
// 						sx={{ fontFamily: 'Inter' }}
// 						defaultCountry={'in'}
// 						{...field}
// 						variant={'outlined'}
// 						fullWidth
// 						label="Phone Number"
// 						error={!!errors.phone}
// 						helperText={
// 							errors.phone ? String(errors.phone?.message) : null
// 						}
// 					/>
// 				)}
// 			/>

// 			<Button
// 				style={{ margin: '10px 0' }}
// 				variant="outlined"
// 				onClick={sendPhoneOtp}
// 				className="bg-[#24423A]"
// 			>
// 				Send OTP
// 			</Button>
// 			<div style={{ width: '100%' }}>
// 				<MuiOtpInput
// 					display={'flex'}
// 					gap={1}
// 					length={6}
// 					value={otp}
// 					onChange={handleChange}
// 					validateChar={validateChar}
// 				/>
// 			</div>
// 			<Button
// 				style={{ margin: '10px 0' }}
// 				variant="outlined"
// 				disabled={!isOtpSent}
// 				onClick={verifyPhone}
// 				className=" bg-[#24423A]"
// 			>
// 				Verify OTP
// 			</Button>
// 			{error && <Alert severity="error">{error} </Alert>}

// 			<div style={{ display: 'flex', justifyContent: 'space-between' }}>
// 				<Button
// 					//    className={classNamees.button}
// 					disabled={activeStep === 0}
// 					onClick={handleBack}
// 				>
// 					back
// 				</Button>
// 				<Button
// 					//    className={classNamees.button}
// 					variant="contained"
// 					color="primary"
// 					disabled={!isPhoneVerified}
// 					// onClick={handleNext}
// 					type="submit"
// 					className=" bg-[#24423A]"
// 				>
// 					{activeStep === 4 - 1 ? 'Finish' : 'Next'}
// 				</Button>
// 			</div>
// 		</>
// 	)
// }
// const UsernamePassword: React.FC<BasicFormProps> = ({
// 	handleNext,
// 	activeStep,
// 	handleBack,
// }) => {
// 	const {
// 		control,
// 		formState: { errors },
// 	} = useFormContext()

// 	return (
// 		<>
// 			<Controller
// 				control={control}
// 				name="username"
// 				rules={{ required: 'Username is required' }}
// 				render={({ field }) => (
// 					<TextField
// 						InputLabelProps={{ style: { fontFamily: 'Inter' } }}
// 						InputProps={{ style: { fontFamily: 'Inter' } }}
// 						sx={{ fontFamily: 'Inter' }}
// 						id="username"
// 						label="Username"
// 						variant="outlined"
// 						placeholder="Enter a Username"
// 						fullWidth
// 						margin="normal"
// 						{...field}
// 						error={!!errors.username}
// 						helperText={
// 							errors.username
// 								? String(errors.username?.message)
// 								: null
// 						}
// 					/>
// 				)}
// 			/>
// 			<Controller
// 				control={control}
// 				name="password"
// 				rules={{ required: 'Password is required' }}
// 				render={({ field }) => (
// 					<TextField
// 						InputLabelProps={{ style: { fontFamily: 'Inter' } }}
// 						InputProps={{ style: { fontFamily: 'Inter' } }}
// 						sx={{ fontFamily: 'Inter' }}
// 						type="password"
// 						id="password"
// 						label="Password"
// 						variant="outlined"
// 						placeholder="Enter Your Password"
// 						fullWidth
// 						margin="normal"
// 						{...field}
// 						error={!!errors.password}
// 						helperText={
// 							errors.password
// 								? String(errors.password?.message)
// 								: null
// 						}
// 					/>
// 				)}
// 			/>
// 			<Controller
// 				control={control}
// 				name="confirmpassword"
// 				rules={{ required: 'Password confirmation is required' }}
// 				render={({ field }) => (
// 					<TextField
// 						InputLabelProps={{ style: { fontFamily: 'Inter' } }}
// 						InputProps={{ style: { fontFamily: 'Inter' } }}
// 						sx={{ fontFamily: 'Inter' }}
// 						type="password"
// 						id="confirmpassword"
// 						label="Confirm Password"
// 						variant="outlined"
// 						placeholder="Confirm Your Password"
// 						fullWidth
// 						margin="normal"
// 						{...field}
// 						error={!!errors.confirmpassword}
// 						helperText={
// 							errors.confirmpassword
// 								? String(errors.confirmpassword?.message)
// 								: null
// 						}
// 					/>
// 				)}
// 			/>

// 			<div style={{ display: 'flex', justifyContent: 'space-between' }}>
// 				<Button
// 					//    className={classNamees.button}
// 					disabled={activeStep === 0}
// 					onClick={handleBack}
// 				>
// 					back
// 				</Button>
// 				<Button
// 					//    className={classNamees.button}
// 					variant="contained"
// 					// color="primary"
// 					// onClick={handleFinish}
// 					type="submit"
// 					sx={{ background: '#24423A' }}
// 					className=" bg-[#24423A]"
// 				>
// 					{activeStep === 4 - 1 ? 'Finish' : 'Next'}
// 				</Button>
// 			</div>
// 		</>
// 	)
// }

// function getStepContent(
// 	step: number,
// 	handleNext: (data: any) => void,
// 	handleBack: () => void
// ) {
// 	switch (step) {
// 		case 0:
// 			return (
// 				<BasicForm
// 					handleNext={handleNext}
// 					activeStep={step}
// 					handleBack={handleBack}
// 				/>
// 			)

// 		case 1:
// 			return (
// 				<EmailVerification
// 					handleNext={handleNext}
// 					activeStep={step}
// 					handleBack={handleBack}
// 				/>
// 			)
// 		case 2:
// 			return (
// 				<PhoneVerification
// 					handleNext={handleNext}
// 					activeStep={step}
// 					handleBack={handleBack}
// 				/>
// 			)
// 		case 3:
// 			return (
// 				<UsernamePassword
// 					handleNext={handleNext}
// 					activeStep={step}
// 					handleBack={handleBack}
// 				/>
// 			)
// 		default:
// 			return 'unknown step'
// 	}
// }

// interface RegisterFormProps {
// 	toggleForm: (val: string) => void
// }

// interface FormValues {
// 	firstName: string
// 	lastName: string
// 	email: string
// 	phone: string
// 	username: string
// 	password: string
// 	confirmpassword: string
// 	normError: string
// 	apiError: string
// }

// const RegisterForm: React.FC<RegisterFormProps> = ({ toggleForm }) => {
// 	const { isError, message, isLoading } = useSelector(
// 		(state: any) => state.auth
// 	)
// 	const dispatch = useDispatch<AppDispatch>()
// 	const methods = useForm<FormValues>({
// 		defaultValues: {
// 			firstName: '',
// 			lastName: '',
// 			email: '',
// 			phone: '',
// 			username: '',
// 			password: '',
// 			confirmpassword: '',
// 		},
// 	})
// 	const { getValues } = useFormContext()

// 	useEffect(() => {
// 		if (isError) {
// 			methods.setError('apiError', { message: message })
// 		}
// 	}, [message, isError, methods])

// 	const [activeStep, setActiveStep] = useState(0)
// 	const [skippedSteps, setSkippedSteps] = useState([])
// 	const steps = getSteps()
// 	const isStepOptional = (step: any) => {
// 		return false
// 	}
// 	const isStepFalied = () => {
// 		return Boolean(Object.keys(methods.formState.errors).length)
// 	}
// 	const isStepSkipped = (step: never) => {
// 		return skippedSteps.includes(step)
// 	}

// 	const handleNext = (data: {
// 		password: string
// 		confirmpassword?: string
// 	}) => {
// 		console.log(data)
// 		sendGAEvent('event', 'user_register', { value: getValues().email })
// 		fbq.event('user_register', { value: getValues().email })
// 		if (activeStep === steps.length - 1) {
// 			console.log(data)
// 			let { password, confirmpassword } = data
// 			if (password !== confirmpassword) {
// 				methods.setError('normError', {
// 					message: 'Confirm password does not match',
// 				})
// 				return
// 			}
// 			// let isStrong = validator.isStrongPassword(password);
// 			// console.log(isStrong);
// 			// if (!isStrong) {
// 			//    methods.setError('normError', {
// 			//       type: 'manual',
// 			//       message: "Password not strong enough! Choose a strong password",
// 			//    });
// 			//    return;
// 			// }
// 			// console.log("everything passed");
// 			delete data.confirmpassword
// 			console.log(data)
// 			dispatch(register(data))
// 		} else {
// 			setActiveStep(activeStep + 1)
// 			setSkippedSteps(
// 				skippedSteps.filter((skipItem) => skipItem !== activeStep)
// 			)
// 		}
// 	}

// 	const handleBack = () => {
// 		setActiveStep(activeStep - 1)
// 	}

// 	return (
// 		<div>
// 			<div style={{ width: '100%', height: '10px' }}>
// 				{isLoading && <LinearProgress />}
// 			</div>
// 			{/* <Stepper alternativeLabel activeStep={activeStep}>
//             {steps.map((step, index) => {
//                const labelProps = {};
//                const stepProps = {};
//                if (isStepOptional(index)) {
//                   labelProps.optional = (
//                      <Typography
//                         variant="caption"
//                         align="center"
//                         style={{ display: "block" }}
//                      >
//                         optional
//                      </Typography>
//                   );
//                }
//                if (isStepFalied() && activeStep === index) {
//                   labelProps.error = true;
//                }
//                if (isStepSkipped(index)) {
//                   stepProps.completed = false;
//                }
//                return (
//                   <Step {...stepProps} key={index}>
//                      <StepLabel {...labelProps}>{step} </StepLabel>
//                   </Step>
//                );
//             })}
//          </Stepper> */}

// 			{activeStep === steps.length ? (
// 				<Typography variant="h3" align="center">
// 					Thank You
// 				</Typography>
// 			) : (
// 				<>
// 					<FormProvider {...methods}>
// 						<form
// 							style={{ marginTop: 0 }}
// 							noValidate
// 							onSubmit={(e) => {
// 								methods.clearErrors()
// 								methods.handleSubmit(handleNext)(e)
// 							}}
// 							autoComplete="off"
// 						>
// 							{getStepContent(activeStep, handleNext, handleBack)}
// 						</form>
// 						{methods.formState.errors.normError && (
// 							<Alert
// 								style={{ margin: '10px 0' }}
// 								severity="warning"
// 							>
// 								{methods.formState.errors.normError?.message}
// 							</Alert>
// 						)}
// 						{methods.formState.errors.apiError && (
// 							<Alert
// 								style={{ margin: '10px 0' }}
// 								severity="error"
// 							>
// 								{methods.formState.errors.apiError?.message}
// 							</Alert>
// 						)}
// 						{/* <DevTool control={methods.control} /> */}
// 					</FormProvider>
// 					{/* <hr
//                   style={{
//                      border: "2px solid rgba(0, 0, 0, 0.10)",
//                      width: "100%",
//                      margin: "10px 0",
//                   }}
//                /> */}
// 					<div className="text-[#24423A] mt-[20px] font-normal">
// 						Already have an account?{' '}
// 						<span
// 							onClick={() => {
// 								toggleForm('signIn')
// 							}}
// 							className="underline font-bold cursor-pointer"
// 						>
// 							Login
// 						</span>
// 					</div>
// 				</>
// 			)}
// 		</div>
// 	)
// }

// export default RegisterForm
