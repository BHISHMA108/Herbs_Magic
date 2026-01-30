import { adminProducttype } from '@/types/types'
import { TextField } from '@mui/material'
import axios from 'axios'
import React from 'react'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
interface StockOutProps {
	toggle: () => void
	product: adminProducttype
	refetch: () => void
}
const StockOut: React.FC<StockOutProps> = ({ product, toggle, refetch }) => {
	const [value, setValue] = React.useState<string>('')
	const { user } = useSelector((state: any) => state.auth)

	const handleStockOut = async () => {
		if (!value) {
			return toast.error('Please fill the input')
		}
		const config = {
			headers: {
				Authorization: `Bearer ${user}`,
			},
		}
		const response = await axios.post(
			'/api/stockOut',
			{ productID: product.productID, productCount: Number(value) },
			config
		)
		toast.success('Stocked Out Successfully')

		toggle()
		refetch()
	}
	return (
		<div className="flex flex-col gap-3">
			<div className="text-[30px] text-primary">STOCK OUT</div>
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
				placeholder="Enter stock out value here"
			/>
			<button
				className="bg-primary text-white rounded-lg py-1"
				onClick={handleStockOut}
			>
				Save
			</button>
		</div>
	)
}

export default StockOut
