import React, { useActionState } from "react";
import { useParams } from "react-router-dom";
import SubmitButton from "../../components/SubmitButton";

const SellerPropertyForm = (props) => {
    const { sellerId } = useParams();
    const addHandler = props.addHandler;

    // React 19: useActionState for form handling
    const handleAddProperty = async (prevState, formData) => {
        const errors = {};
        const address = formData.get('address');
        const postcode = formData.get('postcode');
        const price = formData.get('price');

        if (!address) errors.address = true;
        if (!postcode) errors.postcode = true;
        if (!price) errors.price = true;

        if (Object.keys(errors).length > 0) {
            return { errors };
        }

        const newProperty = {
            "address": address,
            "postcode": postcode,
            "type": formData.get('type'),
            "price": Number(price),
            "bedrooms": Number(formData.get('bedrooms')),
            "bathrooms": Number(formData.get('bathrooms')),
            "garden": formData.get('garden'),
            "seller": { "id": sellerId },
            "status": "FORSALE"
        };
        addHandler(newProperty);
        return { errors: {} };
    };

    const [state, formAction] = useActionState(handleAddProperty, { errors: {} });

    return (
        <form action={formAction}>
            <div className="row">
                <div className="form-group col">
                    <label htmlFor="propertyType">Type</label>
                    <select className="form-select" name="type">
                        <option value="DETACHED">Detached</option>
                        <option value="SEMI">Semi</option>
                        <option value="APARTMENT">Apartment</option>
                    </select>
                </div>
                <div className="form-group col">
                    <label htmlFor="propertyPrice">Price</label>
                    <input type="text" className="form-control" id="propertyPrice" name="price" required/>
                    {state.errors.price ?
                        <div className="text-danger"><i className="bi bi-exclamation-circle"></i>&nbsp;Price cannot be
                            blank</div> : ""}
                </div>

                <div className="form-group col">
                    <label htmlFor="numberOfBedrooms">Bedrooms</label>
                    <select className="form-select" name="bedrooms">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                </div>
                <div className="form-group col">
                    <label htmlFor="numberOfBathrooms">Bathrooms</label>
                    <select className="form-select" name="bathrooms">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                </div>
                <div className="form-group col">
                    <label htmlFor="numberOfGardens">Garden</label>
                    <select className="form-select" name="garden">
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                    </select>
                </div>
            </div>
            <div className="form-group">
                <label htmlFor="propertyAddress">Address</label>
                <input type="text" className="form-control" id="propertyAddress" name="address" required/>
                {state.errors.address ?
                    <div className="text-danger"><i className="bi bi-exclamation-circle"></i>&nbsp;Address cannot be
                        blank</div> : ""}
            </div>
            <div className="row">
                <div className="form-group col-md-6">
                    <label htmlFor="propertyPostcode">Postcode</label>
                    <input type="text" className="form-control" id="propertyPostcode" name="postcode" required/>
                    {state.errors.postcode ?
                        <div className="text-danger"><i className="bi bi-exclamation-circle"></i>&nbsp;Postcode cannot be blank</div> : ""}
                </div>
            </div>
            <div className="text-end">
                <SubmitButton><i className="bi bi-house-add"/>&nbsp;Add New Property</SubmitButton>
            </div>
        </form>
    );
};

export default SellerPropertyForm;