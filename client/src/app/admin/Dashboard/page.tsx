import React from 'react'
import DataPanels from './components/DataPanels'

const Dashboard = () => {
    return (
        <div>
            <div className='text-center pb-4 sticky top-[70px] z-[1] bg-bg-light w-full text-[30px] text-primary uppercase tracking-[0.8px]'>DASHBOARD</div>
            <DataPanels/>
        </div>
    )
}

export default Dashboard