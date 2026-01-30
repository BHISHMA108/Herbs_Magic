import useAuthModal from '@/hooks/useAuthModal';
import React from 'react'
import { AiOutlineClose } from 'react-icons/ai';
interface ModalProps {
    isOpen: boolean;
    onChange: () => void;
    children: React.ReactNode
}


const Modal: React.FC<ModalProps> = ({ isOpen, onChange, children }) => {
    if (typeof window !== 'undefined') {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'scroll';
        }
    }

    return (
        <div id='modal' className={`${isOpen ? 'flex' : 'hidden'} fixed top-0 left-0  bottom-0 right-0 backdrop-blur-sm bg-white/30 justify-center items-center z-[2003] bg-[url('/images/modal background.svg')]`}>
            <div className='relative w-full max-w-[600px] h-min max-h-[90%] overflow-auto rounded-md border-[0px] mx-4 md:mx-0'>
                <button className='absolute top-2 right-2 cursor-pointer rounded-full mr-2 mt-2 box-border flex items-center justify-center z-[101]' onClick={onChange}>
                    <AiOutlineClose size={25} />
                </button>
                {children}
            </div>
        </div>
    );
};

export default Modal;
