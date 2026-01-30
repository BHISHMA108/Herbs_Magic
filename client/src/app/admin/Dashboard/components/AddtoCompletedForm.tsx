import { TableCell, Button, TextField,  MenuItem, Menu } from '@mui/material'
import React from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useSelector } from 'react-redux'
import Modal from '@/components/Modal'

interface AddtoCompletedFormProps {
    orderId: string
    refetch: () => void
}

const AddtoDeliveredForm: React.FC<AddtoCompletedFormProps> = ({ orderId, refetch }) => {
    const { handleSubmit, register, formState: { errors }, getValues } = useForm({
        defaultValues: {
            trackingId: '',
            courierPartner: ''
        }
    });
    const [open, setOpen] = React.useState(false);

    const { user } = useSelector((state: any) => state.auth)
    const onSubmit = async (data1: any) => {
        const config = {
            headers: {
                Authorization: `Bearer ${user}`,
            },
        };

        const response = await axios.post('/api/sales/delivered', { ...data1, orderId }, config)
        refetch();
        setOpen(false)
    }
    return (
        <>
        <Modal
            isOpen={open}
            onChange={()=> setOpen(false)}
        >
            <div className='flex flex-col gap-3'>
                <h2 id="parent-modal-title">Confirmation</h2>
                <h3 id="parent-modal-description">
                    Move this order to Delivered Orders?
                </h3>
                <br />
                <p>Tracking Id - {getValues('trackingId')}</p>
                <p>Courier partner - {getValues('courierPartner')}</p>
                <Button onClick={handleSubmit(onSubmit)} variant='contained' sx={{ fontFamily: 'Inter', textTransform: 'capitalize', margin: '20px  0' }} fullWidth >Move to Delivered Orders</Button>
                <Button variant='outlined' onClick={()=>setOpen(false)}>Cancel</Button>
            </div>
        </Modal>
            <TableCell align="right" sx={{ border: 'none' }}>
                <TextField size='small'
                    {...register('trackingId', { required: 'Tracking Id is required' })}
                    error={!!errors.trackingId}
                    helperText={errors.trackingId?.message}
                />
            </TableCell>
            <TableCell align="right" sx={{ border: 'none' }}>
                <TextField select size='small' {...register('courierPartner', { required: 'Courier Partner is required' })}
                    error={!!errors.courierPartner}
                    defaultValue={'Xpressbees'}
                    fullWidth
                    sx={{ textAlign: 'center' }}
                    helperText={errors.courierPartner?.message} >
                    <MenuItem value={'Xpressbees'}>Xpressbees</MenuItem>
                    <MenuItem value={'ShipRocket'}>ShipRocket</MenuItem>
                </TextField>
            </TableCell>
            <TableCell align='right' sx={{ border: 'none' }}>
                <Button variant='contained' sx={{ fontFamily: 'Inter', textTransform: 'capitalize' }} onClick={()=>setOpen(true)}>Complete</Button>
            </TableCell>

        </>
    )
}

export default AddtoDeliveredForm

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    boxShadow: 24,
    borderRadius: '10px',
    pt: 2,
    px: 4,
    pb: 3,
};