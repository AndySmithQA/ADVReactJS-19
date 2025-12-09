import React, { useActionState } from "react";
import SubmitButton from "../../components/SubmitButton";

const BookingForm = (props) => {
    const addHandler = props.addHandler;
    const buyers = props.buyers;

    // React 19: useActionState for booking form
    const handleBooking = async (prevState, formData) => {
        const viewingDate = new Date(formData.get('viewingDate'));
        const timeslot = formData.get('timeslot');
        const buyerId = formData.get('buyer');

        viewingDate.setHours(timeslot);
        addHandler(buyerId, viewingDate);

        return { submitted: true };
    };

    const [state, formAction] = useActionState(handleBooking, { submitted: false });

    return (
        <form action={formAction}>
            <div className="row">
                <div className="col-md-6 form-group">
                    <label htmlFor="viewingDate">Date</label>
                    <input type="date" id="viewingDate" className="form-control" name="viewingDate"
                           defaultValue={(new Date()).toISOString().substring(0, 10)}
                           min={(new Date()).toISOString().substring(0, 10)} required/>
                </div>
                <div className="col-md-6 form-group">
                    <label htmlFor="timeSlot">Time Slot</label>
                    <select className="form-select" id="timeSlot" name="timeslot" required>
                        <option value="8">08:00</option>
                        <option value="9">09:00</option>
                        <option value="10">10:00</option>
                        <option value="11">11:00</option>
                        <option value="12">12:00</option>
                        <option value="13">13:00</option>
                        <option value="14">14:00</option>
                        <option value="15">15:00</option>
                        <option value="16">16:00</option>
                        <option value="17">17:00</option>
                    </select>
                </div>
            </div>
            <div className="row">
                <div className="col">
                    <label htmlFor="buyer">Buyer</label>
                    <select className="form-select" name="buyer" required>
                        <option value="">Select a Buyer</option>
                        {buyers.map(buyer => (
                            <option key={buyer.id} value={buyer.id}>
                                REF:{buyer.id} {buyer.firstName} {buyer.surname} (Address: {buyer.address})
                            </option>
                        ))}
                    </select>
                </div>
            </div>
            <div className="text-end">
                <SubmitButton className="btn btn-primary"><i className="bi bi-alarm-fill"/>&nbsp;Make Booking</SubmitButton>
            </div>
        </form>
    );
};
export default BookingForm;