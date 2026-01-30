'use client'
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import PendingOrdersTable from './PendingOrdersTable';
import ShippedOrdersTable from './ShippedOrdersTable';
import CompletedOrdersTable from './CompletedOrdersTable ';
interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}
const DataPanels  = () =>{
    const [value, setValue] = React.useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
      setValue(newValue);
    };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example" centered >
          <Tab sx={{textTransform:'capitalize',fontSize:'16px', fontFamily:'Inter'}} label="Pending" {...a11yProps(0)} />
          <Tab sx={{textTransform:'capitalize',fontSize:'16px', fontFamily:'Inter'}} label="Shipped" {...a11yProps(1)} />
          <Tab sx={{textTransform:'capitalize',fontSize:'16px', fontFamily:'Inter'}} label="Completed" {...a11yProps(2)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <PendingOrdersTable />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <ShippedOrdersTable/>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
         <CompletedOrdersTable /> 
      </CustomTabPanel>
    </Box>
  );
}
export default DataPanels