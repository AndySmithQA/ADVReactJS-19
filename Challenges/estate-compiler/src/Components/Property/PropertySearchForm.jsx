import React, { useActionState, useRef } from "react";
import SubmitButton from "../../components/SubmitButton";
import "./PropertyForm.css";

const PropertySearchForm = (props) => {

    const searchHandler = props.searchHandler;
    const formRef = useRef();

    // React 19: useActionState for search form
    const handleSearch = async (prevState, formData) => {
        searchHandler({
            type: formData.get('type'),
            bedroom: formData.get('bedroom'),
            bathroom: formData.get('bathroom'),
            garden: formData.get('garden'),
            price: formData.get('price'),
        });
        return { submitted: true };
    };

    const [state, formAction] = useActionState(handleSearch, { submitted: false });

    const doReset = () => {
        if (formRef.current) {
            formRef.current.reset();
        }
    };

    return (<form ref={formRef} action={formAction}>
        <div className="row">
            <div className="form-group col">
                <label htmlFor="propertyType">Type</label>
                <select className="form-select" name="type">
                    <option value="ANY">Any</option>
                    <option value="DETACHED">Detached</option>
                    <option value="SEMI">Semi</option>
                    <option value="APARTMENT">Apartment</option>
                </select>
            </div>
            <div className="form-group col">
                <label htmlFor="propertyPrice">Price</label>
                <select className="form-select" name="price">
                    <option value="0">Any</option>
                    <option value="50000">Up to 50000</option>
                    <option value="100000">Up to 100000</option>
                    <option value="200000">Up to 200000</option>
                    <option value="300000">Up to 300000</option>
                    <option value="400000">Up to 400000</option>
                </select>
            </div>
            <div className="form-group col">
                <label htmlFor="numberOfBedrooms">Bedrooms</label>
                <select className="form-select" name="bedroom">
                    <option value="0">Any</option>
                    <option value="1">Minimum 1</option>
                    <option value="2">Minimum 2</option>
                    <option value="3">Minimum 3</option>
                    <option value="4">Minimum 4</option>
                    <option value="5">Minimum 5</option>
                </select>
            </div>
            <div className="form-group col">
                <label htmlFor="numberOfBathrooms">Bathrooms</label>
                <select className="form-select" name="bathroom">
                    <option value="0">Any</option>
                    <option value="1">Minimum 1</option>
                    <option value="2">Minimum 2</option>
                    <option value="3">Minimum 3</option>
                </select>
            </div>
            <div className="form-group col">
                <label htmlFor="numberOfGardens">Garden</label>
                <select className="form-select" name="garden">
                    <option value="0">Any</option>
                    <option value="1">Yes</option>
                    <option value="0">No</option>
                </select>
            </div>
        </div>
        <div className="text-end">
            <button type="button" className="btn btn-warning" onClick={doReset}>
                <i className="bi bi-arrow-left-circle"></i>&nbsp;Clear
            </button>
            &nbsp;
            <SubmitButton className="btn btn-primary"><i className="bi bi-search"></i>&nbsp;Find Properties</SubmitButton>
        </div>
    </form>);
};

export default PropertySearchForm;