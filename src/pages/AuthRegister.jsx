import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AuthRegister() {
    const navigate = useNavigate();
    //mendefinisikan nilai awal state
    const [isLoading, setIsLoading] = useState(false)
    const [ambatukan, setForm] = useState({
        email: "",
        password: "",
        name: "",
    })
    //menyimpan hasil input dari user ke dalam state
    const hadleChange = (e) => {
        setForm({
            ...ambatukan,
            [e.target.name]: e.target.value
        })
        //untuk ngecek secara live
        console.log(e.target.value)
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        axios.post("http://kanjengdhimas.cloud:3000/api/auth/register", ambatukan)
            .then((res) => {
                alert("DATA BERHASIL DISIMPAN!")
                setForm({
                    email: "",
                    password: "",
                    name: ""
                })
                navigate("/")
                console.log(res)
                setIsLoading(false)
            })
    }
    return (
        <>
            <form className="card" onSubmit={handleSubmit}>
                <div className="m-4">
                    <div className="form-floating mb-3">
                        <input type="text" name="name" onChange={hadleChange} className="form-control" id="floatingInputGroup1" placeholder="Name" required />
                        <label htmlFor="floatingInputGroup1">Name</label>
                    </div>
                    <div className="form-floating mb-3">
                        <input type="email" name="email" onChange={hadleChange} className="form-control" id="floatingInput" placeholder="Email" required />
                        <label htmlFor="floatingInput">Email</label>
                    </div>
                    <div className="form-floating mb-3">
                        <input type="password" name="password" onChange={hadleChange} className="form-control" id="floatingPassword" placeholder="Password" required />
                        <label htmlFor="floatingPassword">Password</label>
                    </div>
                    <button type="submit" className="btn btn-primary col-12 mt-4">
                        {isLoading ? <div><div className="spinner-border spinner-border-sm" aria-hidden="true" role="status"></div> Loading...</div> : <span>Submit</span>}
                    </button>
                </div>
            </form>
        </>
    )
}