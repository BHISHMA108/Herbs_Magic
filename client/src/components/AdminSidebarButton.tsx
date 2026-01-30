import React from 'react'
import AdminSidebar from './AdminSidebar'

const AdminSideBarButton = () => {
    const [showSideBar, setShowSideBar] = React.useState<true | false>(false)
 
    return (
        <>
        <div className='flex justify-center items-center w-[40px] h-[40px]  ml-4 cursor-pointer' onClick={()=> setShowSideBar(!showSideBar)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none" >
                <circle cx="20" cy="20" r="20" fill="FFFFFF"/>
                <line x1="12.7073" y1="13.6342" x2="26.9785" y2="13.6342" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
                <line x1="12.7073" y1="19.8411" x2="26.9785" y2="19.8411" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
                <line x1="12.7073" y1="26.048" x2="26.9785" y2="26.048" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
            </svg>
        </div>
        <AdminSidebar show={showSideBar} toggleSideBar={setShowSideBar}/>
        </>
    )
}

export default AdminSideBarButton