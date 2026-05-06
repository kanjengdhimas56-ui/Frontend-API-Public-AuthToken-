import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import axios from "axios";

export default function FormTambahCategories() {
    const token = localStorage.getItem("token");
    //mendefinisikan nilai awal state
    const [isLoading, setIsLoading] = useState(false)
    const [ambatukan, setForm] = useState({
        name: "",
        description: ""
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
        axios.post("http://kanjengdhimas.cloud:3000/api/categories", ambatukan, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })
            .then((res) => {
                alert("DATA BERHASIL DISIMPAN!")
                setForm({
                    name: "",
                    description: ""
                })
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
                        <input type="text" name="description" onChange={hadleChange} value={ambatukan.description} className="form-control" id="floatingInput" placeholder="Description" required />
                        <label htmlFor="floatingInput">Description</label>
                    </div>
                    <button type="submit" className="btn btn-primary col-12 mt-4">
                        {isLoading ? <div><div className="spinner-border spinner-border-sm" aria-hidden="true" role="status"></div> Loading...</div> : <span>Submit</span>}
                    </button>
                </div>
            </form>
        </>
    )
}