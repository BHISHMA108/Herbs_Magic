import { adminProducttype } from '@/types/types'
import { TextField } from '@mui/material'
import axios from 'axios'
import React from 'react'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
interface StockInProps {
	toggle: () => void
	product: adminProducttype
	refetch: () => void
}
const StockIn: React.FC<StockInProps> = ({ product, toggle, refetch }) => {
	const [value, setValue] = React.useState<string>('')
	const { user } = useSelector((state: any) => state.auth)

	const handleStockIn = async () => {
		if (!value) {
			return toast.error('Please fill the input')
		}
		const config = {
			headers: {
				Authorization: `Bearer ${user}`,
			},
		}
		const response = await axios.post(
			'/api/stockIn',
			{ productID: product.productID, productCount: Number(value) },
			config
		)
		toast.success('Stocked In Successfully')
		toggle()
		refetch()
	}
	return (
		<div className="flex flex-col gap-3">
			<div className="text-[30px] text-primary">STOCK IN</div>
			<div className="flex justify-between">
				<div>Id: {product.productID}</div>
				<div>Count: {product.count?.count}</div>
			</div>
			<div>{product.productName}</div>
			<TextField
				type="number"
				value={value}
				onChange={(e) => setValue(e.target.value)}
				variant="filled"
				label="Count"
				placeholder="Enter stock in value here"
			/>
			<button
				className="bg-primary text-white rounded-lg py-1"
				onClick={handleStockIn}
			>
				Save
			</button>
		</div>
	)
}

export default StockIn
