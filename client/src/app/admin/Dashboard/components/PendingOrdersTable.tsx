import * as React from 'react';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { Button, Grid, LinearProgress, Stack, TextField, } from '@mui/material';
import { useSelector } from 'react-redux';
import { useQuery } from 'react-query';
import axios from 'axios'
import { Ordertype } from '@/types/types';
import AddtoShippedForm from './AddtoShippedForm';
interface RowProps{
    d: Ordertype
    refetch : ()=> void
}

const  Row:React.FC<RowProps>=({d, refetch})=> {
    const [open, setOpen] = React.useState(false);

    return (
        <React.Fragment>
            <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
                <TableCell sx={{ border: 'none' }}>
                    <IconButton
                        aria-label="expand row"
                        size="small"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                    </IconButton>
                </TableCell>
                <TableCell component="th" scope="row" sx={{ border: 'none' }}>
                    {d.deliveryAddress.Name}
                </TableCell>
                <TableCell align="right" sx={{ border: 'none' }}>{d.deliveryDate?.split('T')[0] ?? 'N/A'}</TableCell>
                <TableCell align="right" sx={{ border: 'none' }}>{d.deliveryAddress.Phone}</TableCell>
                <TableCell align="right" sx={{ border: 'none' }}>{d.deliveryAddress.City}, {d.deliveryAddress.State}</TableCell>
                <AddtoShippedForm orderId={d.orderId} refetch={refetch}/>

            </TableRow>
            <TableRow>
                <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={8}>
                    <Collapse in={open} timeout="auto" unmountOnExit>
                        <Box sx={{ margin: 1 }}>
                            <Typography variant="h6" gutterBottom component="div">
                                Details
                            </Typography>
                            <Grid container spacing={2}  columns={24}>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Order Status</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.orderStatus}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Total Price</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>&#8377; &nbsp;{d.totalPrice}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Taxes</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>&#8377; &nbsp;{d.taxes}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Final Total Price</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>&#8377; &nbsp;{d.finalTotalPrice}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Order Date</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.orderDate}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Delivery Date</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.deliveryDate}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Delivery Id</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.deliveryId}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Cash On Delivery</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{JSON.stringify(d.COD)}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Customer Id</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.customerId}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Coupon Id</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.couponId}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Coupon Discount</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.couponDiscount}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Credit Points</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.creditPoints}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Order Id</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.orderId}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Payment Agent</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.paymentAgent}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Payment Date</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.paymentDate}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Payment Mode</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.paymentMode}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={4}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Tracking Id</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{d.trackingUrl}</Typography>
                                    </Stack>
                                </Grid>
                                <Grid item xs={12}>
                                    <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Order Details</Typography>

                                    <Grid container columns={4} spacing={2} >
                                        {d.orderDetails[0].map((o, index) => (
                                            <Grid item xs={2} key={index}>
                                                <Paper elevation={1} sx={{ padding: '8px', border: '1px solid #e0e0e0' }}>
                                                    <Stack direction={'column'}>
                                                        <Typography sx={{ fontSize: '12px', wordWrap:'anywhere' }}>{(o.product)?( o.product.productName) :""}</Typography> 
                                                        <Stack direction={'row'} alignItems={'center'}>
                                                            <Typography sx={{ fontSize: '15px' }}>Qty :&nbsp; </Typography>
                                                            <Typography sx={{ fontSize: '13px' }}> {o.productQuantity}</Typography>
                                                        </Stack>
                                                        {/* <Stack direction={'row'} alignItems={'center'}>
                                                            <Typography sx={{ fontSize: '15px' }}>Price :&nbsp; &#8377; &nbsp; </Typography>
                                                            <Typography sx={{ fontSize: '13px' }}>{o.price}</Typography>
                                                        </Stack>
                                                        <Stack direction={'row'} alignItems={'center'}>
                                                            <Typography sx={{ fontSize: '15px' }}>Final Price :&nbsp; &#8377; &nbsp; </Typography>
                                                            <Typography sx={{ fontSize: '13px' }}>{Math.round(o.finalPrice)}</Typography>
                                                        </Stack> */}
                                                    </Stack>
                                                </Paper>
                                            </Grid>
                                        ))}
                                    </Grid>
                                </Grid>
                                <Grid item xs={12}>
                                    <Stack direction='column' sx={{ fontFamily: 'Inter' }}>
                                        <Typography sx={{ fontWeight: 500, color: '#1DA772', fontFamily: 'Inter', fontSize: '16px' }}>Delivery Address</Typography>
                                        <Paper elevation={1} sx={{ padding: '8px', border: '1px solid #e0e0e0' }}>
                                            <>{d.deliveryAddress.Name}, {d.deliveryAddress.Phone} , {d.deliveryAddress.Pincode} , {d.deliveryAddress.Address} , {d.deliveryAddress.Locality}, {d.deliveryAddress.City}, {d.deliveryAddress.State} {d.deliveryAddress.Landmark ? `, Landmark - ${d.deliveryAddress.Landmark}` : ""} {d.deliveryAddress.AlternatePhone ? `, Alternate Phone - ${d.deliveryAddress.AlternatePhone}` : ""} </>
                                        </Paper>
                                        <Grid container columns={3}  sx={{ margin: '8px' }}>
                                            <Grid item xs={1}>
                                                <Typography sx={{ fontSize: '15px' }}>Name :&nbsp; {d.deliveryAddress.Name}</Typography>
                                            </Grid>
                                            <Grid item xs={1}>
                                                <Typography sx={{ fontSize: '15px' }}>Phone :&nbsp; {d.deliveryAddress.Phone}</Typography>
                                            </Grid>
                                            <Grid item xs={1}>
                                                <Typography sx={{ fontSize: '15px' }}>Pincode :&nbsp; {d.deliveryAddress.Pincode}</Typography>
                                            </Grid>
                                            <Grid item xs={1}>
                                                <Typography sx={{ fontSize: '15px' }}>City :&nbsp; {d.deliveryAddress.City}</Typography>
                                            </Grid>
                                            <Grid item xs={2}>
                                                <Typography sx={{ fontSize: '15px' }}>Address :&nbsp; {d.deliveryAddress.Address}</Typography>
                                            </Grid>
                                            <Grid item xs={2}>
                                                <Typography sx={{ fontSize: '15px' }}>Locality :&nbsp; {d.deliveryAddress.Locality}</Typography>
                                            </Grid>
                                            <Grid item xs={1}>
                                                <Typography sx={{ fontSize: '15px' }}>State :&nbsp; {d.deliveryAddress.State}</Typography>
                                            </Grid>
                                            <Grid item xs={1}>
                                                <Typography sx={{ fontSize: '15px' }}>Landmark :&nbsp; {d.deliveryAddress.Landmark}</Typography>
                                            </Grid>
                                            <Grid item xs={1}>
                                                <Typography sx={{ fontSize: '15px' }}>Alternate Phone :&nbsp; {d.deliveryAddress.AlternatePhone}</Typography>
                                            </Grid>
                                            


                                        </Grid>
                                    </Stack>
                                </Grid>




                            </Grid>
                        </Box>
                    </Collapse>
                </TableCell>
            </TableRow>
        </React.Fragment>
    );
}



export default function PendingOrdersTable() {
    const { user } = useSelector((state:any) => state.auth);

    const { data, isLoading, refetch , isFetching} = useQuery<Ordertype[]>(
        ["sales/pending"],
        async () => {
            let res = await axios.get("/api/sales/created", {
                headers: {
                    Authorization: `Bearer ${user}`,
                },
            });
            return res.data.reverse()
        },
    )
    return (
        <> 
        <div className='h-[4px] mb-3'>
        {isLoading || isFetching && <LinearProgress/>}
        </div>
        {data && data.length === 0 && <div>No Pending orders</div>}
            {data && data.length > 0 && (
                <TableContainer component={Paper} sx={{ maxWidth: '90%', width: '1540px', margin: '0 auto', }} >
                    <Table sx={{ minWidth: 650 }} size='small' aria-label="simple table">
                        <TableHead sx={{ background: '#000' }}>
                            <TableRow>
                                <TableCell />
                                <TableCell sx={{ color: '#fff', fontSize: '16px', fontFamily: 'Inter' }}>Name</TableCell>
                                <TableCell sx={{ color: '#fff', fontSize: '16px', fontFamily: 'Inter' }} align='right'>Delivery Date</TableCell>
                                <TableCell sx={{ color: '#fff', fontSize: '16px', fontFamily: 'Inter' }} align="right">Contact</TableCell>
                                <TableCell sx={{ color: '#fff', fontSize: '16px', fontFamily: 'Inter' }} align="right">Address</TableCell>
                                <TableCell sx={{ color: '#fff', fontSize: '16px', fontFamily: 'Inter' }} align="right">Tracking Id</TableCell>
                                <TableCell sx={{ color: '#fff', fontSize: '16px', fontFamily: 'Inter' }} align="right">Courier Partner</TableCell>
                                <TableCell sx={{ color: '#fff', fontSize: '16px', fontFamily: 'Inter' }} align="right"></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {data.map((d, index:number) => (
                                <Row key={index} d={d}  refetch={refetch}/>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </>
    );
}