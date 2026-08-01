import React from 'react'
import './ContactMassage.css';
import LocationMap from './LocationMap';
import MassageForm from './MassageForm';

const ContactMassage = () => {
  return (
    <>
    <div className="row Massage-container">
        <div className='col-md-4'>
         <LocationMap/>
        </div>
        <div className='col-md-6'>
          <MassageForm/>  
        </div>
    </div>
    </>
  )
}

export default ContactMassage