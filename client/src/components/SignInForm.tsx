import { TextField, Button, Alert, LinearProgress } from '@mui/material'
import {
	Controller,
	FieldValues,
	FormProvider,
	useForm,
	useFormContext,
	UseFormRegister,
} from 'react-hook-form'
// import { DevTool } from "@hookform/devtools";
import { useDispatch, useSelector } from 'react-redux'
import { login } from '@/redux/Features/auth/authSlice'
import {
	ChangeEvent,
	Dispatch,
	SetStateAction,
	useEffect,
	useState,
} from 'react'
import { AppDispatch } from '@/redux/store'
import { sendGAEvent } from '@next/third-parties/google'
import * as fbq from '../utils/fbTracker'
// import RegisterForm from './RegisterForm'
import { MuiOtpInput } from 'mui-one-time-password-input'
import MuiPhoneNumber from 'mui-phone-number'
import toast from 'react-hot-toast'
import axios from 'axios'
interface SignInProps {
	toggleForm: (val: string) => void
}

interface RegisterProps {
	// isPhoneVerified: Boolean
	// setIsPhoneVerified: Dispatch<SetStateAction<boolean>>
	setPhoneNumber: Dispatch<
		SetStateAction<
			string | ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
		>
	>
	phoneNumber: string | ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
	setOtp: Dispatch<SetStateAction<string>>
	otp: string
}
interface FormValues {
	firstName: string
	lastName: string
	email: string
	phone: string
	username: string
	password: string
	confirmpassword: string
	normError: string
	apiError: string
	otp: string
}

const SignInForm: React.FC<SignInProps> = ({ toggleForm }) => {
	const { isError, message, isLoading } = useSelector(
		(state: any) => state.auth
	)
	const form = useForm()
	const methods = useForm<FormValues>({
		defaultValues: {
			phone: '',
			otp: '',
		},
	})
	const dispatch = useDispatch<AppDispatch>()
	const { register, handleSubmit, formState, setError, clearErrors } = form
	const { errors } = formState
	// const [isPhoneVerified, setIsPhoneVerified] = useState(false)
	const [phoneNumber, setPhoneNumber] = useState<
		string | ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
	>('')
	const [otp, setOtp] = useState('')
	// console.log(phoneNumber)

	useEffect(() => {
		if (isError) {
			console.log(message)
			setError('apiError', { message: message })
		}
	}, [isError, message, setError])
	// console.log(phoneNumber)
	const onSubmit = (data: any | object) => {
		setPhoneNumber(phoneNumber)
		dispatch(login({ ...data, phoneNumber, otp }))
		// console.log('data', { ...data, phoneNumber, otp })
		sendGAEvent('event', 'login', { value: phoneNumber })
		fbq.event('login', { value: phoneNumber })
	}
	return (
		<>
			<div style={{ width: '100%', height: '20px' }}>
				{isLoading && <LinearProgress />}
			</div>
			<form
				noValidate
				className="w-full mt-0"
				onSubmit={(e) => {
					clearErrors()
					handleSubmit(onSubmit)(e)
				}}
				autoComplete="off"
			>
				<FormProvider {...methods}>
					<RegisterForm
						setPhoneNumber={setPhoneNumber}
						phoneNumber={phoneNumber}
						setOtp={setOtp}
						otp={otp}
					/>
				</FormProvider>

				{
					<button
						type="submit"
						className="w-full bg-primary py-2 text-white rounded-md"
						disabled={isLoading ? true : false}
					>
						LOGIN
					</button>
				}

				{errors.apiError && (
					<Alert severity="error" className="mt-2">
						{errors.apiError
							? String(errors.apiError?.message)
							: ''}
					</Alert>
				)}
			</form>
		</>
	)
}

const RegisterForm: React.FC<RegisterProps> = ({
	setPhoneNumber,
	phoneNumber,
	setOtp,
	otp,
}: RegisterProps) => {
	const {
		control,
		getValues,
		formState: { errors },
	} = useFormContext()
	const [isOtpSent, setIsOtpSent] = useState(false)
	const [error, setError] = useState('')
	// const [phone, setPhone] = useState<
	// 	string | ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
	// >('')
	const handleChange = (val: any) => {
		setOtp(val)
	}
	const sendPhoneOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault()
		setError('')
		toast('Sending OTP on SMS')
		try {
			const response = await axios.post('/api/generateWpOtp', {
				number: phoneNumber,
			})
			console.log(response)
			if (response.data.message) {
				toast.success(response.data.message)
				setIsOtpSent(true)
				setPhoneNumber(phoneNumber)
				sendGAEvent('event', 'send_phone_otp', {
					value: phoneNumber,
				})
				fbq.event('send_phone_otp', { value: phoneNumber })
			}
		} catch (error: any) {
			if (error.response.data.error) {
				toast.error(error.response.data.error)
			} else {
				toast.error(error)
			}
		}
	}
	function matchIsString(text: any) {
		const isString = typeof text === 'string'
		return isString
	}
	function matchIsNumeric(text: any) {
		console.log(text)
		const isNumber = typeof text === 'number'
		const isString = matchIsString(text)
		return (isNumber || (isString && text !== '')) && !isNaN(Number(text))
	}

	const validateChar = (value: any, index: any) => {
		console.log(value)
		return matchIsNumeric(value)
	}
	return (
		<>
			<Controller
				name="phone"
				control={control}
				rules={{ required: 'Phone Number is required' }}
				render={({ field }) => (
					<MuiPhoneNumber
						InputLabelProps={{ style: { fontFamily: 'Inter' } }}
						InputProps={{ style: { fontFamily: 'Inter' } }}
						sx={{ fontFamily: 'Inter' }}
						defaultCountry={'in'}
						{...field}
						variant={'outlined'}
						fullWidth
						label="Phone Number"
						error={!!errors.phone}
						helperText={
							errors.phone ? String(errors.phone?.message) : null
						}
						onChange={(val) =>
							// setPhone(val)
							setPhoneNumber(val)
						}
					/>
				)}
			/>

			<Button
				style={{ margin: '10px 0' }}
				variant="outlined"
				onClick={sendPhoneOtp}
				className="bg-[#24423A] text-white"
			>
				Send OTP
			</Button>
			<div style={{ width: '100%' }}>
				<MuiOtpInput
					display={'flex'}
					gap={1}
					length={6}
					value={otp}
					onChange={handleChange}
					validateChar={validateChar}
				/>
			</div>

			{error && <Alert severity="error">{error} </Alert>}
		</>
	)
}
export default SignInForm
