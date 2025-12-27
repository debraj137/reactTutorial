import { useState } from "react";

function FormComponent() {
    const [nameValue, setNameValue] = useState("");
    const [emailValue, setEmailValue] = useState("");
    const [formData, setFormData] = useState({
        name:'',
        email:''
    })
    function handleInputChange(e) {
        console.log(e);
        const { value } = e.target;
        setNameValue(value);
    }

    function handleSubmit(event){
        event.preventDefault();
        console.log(nameValue, emailValue);
        console.log('formData', formData)
    }
    function handleEmailChange(event){
        setEmailValue(event.target.value);
    }

    function handleOnChange(event){
        console.log(event.target.name);
        const {name, value} = event.target;
        setFormData({
            ...formData,
            [name] : value
        })
    }
    return (
        <div>
            <h1>Form</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" value={formData.name} name="name" id="name" placeholder="Enter your name" onChange={handleOnChange} />
                <input type="email" name="email" id="email" value={formData.email} placeholder="Enter your email"
                onChange={handleOnChange}/>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default FormComponent;