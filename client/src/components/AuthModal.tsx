import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import useAuthModal from '@/hooks/useAuthModal';
import Modal from './Modal';
import PhoneNumberInput from './PhoneNumberInput';
import OTPInput from './OTPInput';
const AuthModal = () => {
    const router = useRouter();
    const { onClose, isOpen } = useAuthModal();
    const { user } = useSelector((state: any) => state.auth);
    const [step, setStep] = useState<'phone' | 'otp'>('phone');
    const [phoneNumber, setPhoneNumber] = useState<string>('');

    useEffect(() => {
        if (user) {
            router.refresh();
            onClose();
        }
    }, [user, router, onClose]);

    return (
        <Modal isOpen={isOpen} onChange={onClose}>
            {step === 'phone' ? (
                <PhoneNumberInput
                    onNext={(phone) => {
                        setPhoneNumber(phone);
                        setStep('otp');
                    }}
                />
            ) : (
              <OTPInput 
              phoneNumber={phoneNumber} 
              onBack={() => setStep('phone')} 
          />
            )}
        </Modal>
    );
};

export default AuthModal;
