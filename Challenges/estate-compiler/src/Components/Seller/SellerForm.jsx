import React, { useActionState } from "react";
import SubmitButton from "../../components/SubmitButton";
import "./SellerForm.css";

const SellerForm = (props) => {
    const addHandler = props.addHandler;

    // React 19: useActionState for form handling
    const handleAddSeller = async (prevState, formData) => {
        const errors = {};
        const firstName = formData.get('firstName');
        const surname = formData.get('surname');
        const address = formData.get('address');
        const phone = formData.get('phone');
        const postcode = formData.get('postcode');

        if (!firstName) errors.firstName = true;
        if (!surname) errors.surname = true;
        if (!address) errors.address = true;
        if (!phone) errors.phone = true;
        if (!postcode) errors.postcode = true;

        if (Object.keys(errors).length > 0) {
            return { errors };
        }

        addHandler({
            firstName,
            surname,
            address,
            postcode,
            phone,
        });

        return { errors: {} };
    };

    const [state, formAction] = useActionState(handleAddSeller, { errors: {} });

    return (
        <form action={formAction}>
            <div className="row">
                <div className="form-group col-md-6">
                    <label htmlFor="sellerFirstName">First Name</label>
                    <input type="text" className="form-control" id="sellerFirstName" name="firstName" required/>
                    {state.errors.firstName ?
                        <div className="text-danger"><i className="bi bi-exclamation-circle"/>First Name cannot
                            be blank</div> : ""}
                </div>
                <div className="form-group col-md-6">
                    <label htmlFor="sellerSurname">Surname</label>
                    <input type="text" className="form-control" id="sellerSurname" name="surname" required/>
                    {state.errors.surname ?
                        <div className="text-danger"><i className="bi bi-exclamation-circle"/>Surname cannot be
                            blank</div> : ""}
                </div>
            </div>
            <div className="form-group">
                <label htmlFor="sellerAddress">Address</label>
                <input type="text" className="form-control" id="sellerAddress" name="address" required/>
                {state.errors.address ?
                    <div className="text-danger"><i className="bi bi-exclamation-circle"/>Address cannot be
                        blank</div> : ""}
            </div>
            <div className="row">
                <div className="form-group col-md-6">
                    <label htmlFor="sellerPostcode">Postcode</label>
                    <input type="text" className="form-control" id="sellerPostcode" name="postcode" required/>
                    {state.errors.postcode ?
                        <div className="text-danger"><i className="bi bi-exclamation-circle"/>
                            Postcode cannot be blank</div> : ""}
                </div>
                <div className="form-group col-md-6">
                    <label htmlFor="sellerPhone">Phone</label>
                    <input type="text" className="form-control" id="sellerPhone" name="phone" required/>
                    {state.errors.phone ?
                        <div className="text-danger"><i className="bi bi-exclamation-circle"/>Phone cannot be blank
                        </div> : ""}
                </div>
            </div>
            <div className="text-end">
                <SubmitButton><i className="bi bi-person-add"/>&nbsp;Add New Seller</SubmitButton>
            </div>
        </form>
    );
};
export default SellerForm;