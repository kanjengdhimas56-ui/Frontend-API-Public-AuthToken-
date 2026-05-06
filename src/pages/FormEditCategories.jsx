import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function FormEditCategories() {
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
    const getData = () => {
        setIsLoading(true)
        axios.get("http://kanjengdhimas.cloud:3000/api/categories")
            .then(res => {
                setData(res.data)
                setIsLoading(false)
            })
            .catch(error => {
                // console.error("Gagal ambil data:", error)
                alert("Gagal memuat data!")
            })
        // .finally(() => {
        //     setIsLoading(false)
        // })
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
    useEffect(() => {
        setIsLoading(true);
        axios.get("http://kanjengdhimas.cloud:3000/api/categories/")
            .then((response) => {
                setForm(response.data[0]);
                setIsLoading(false);
            })
            .catch((err) => {
                console.log(err);
            });
    }, [])
    return (
        <>
            <form className="card" onSubmit={handleSubmit}>
                <div className="m-4">
                    <div className="form-floating mb-3">
                        <input type="text" name="name" onChange={hadleChange} value={ambatukan.name} className="form-control" id="floatingInputGroup1" placeholder="Name" required />
                        <label htmlFor="floatingInputGroup1">Name</label>
                    </div>
                    {/* <div className="form-floating mb-3">
                        <input type="text" name="email_siswa" onChange={hadleChange} value={ambatukan.email_siswa} className="form-control" id="floatingInput" placeholder="name@example.com" required />
                        <label htmlFor="floatingInput">Email Siswa</label>
                    </div> */}
                    <div className="form-floating">
                        <textarea name="description" onChange={hadleChange} value={ambatukan.description} className="form-control" placeholder="Description" style={{ height: "100px" }} id="floatingTextarea" required></textarea>
                        <label htmlFor="floatingTextarea">Description</label>
                    </div>
                    <button type="submit" className="btn btn-primary col-12 mt-4">
                        {isLoading ? <div><div className="spinner-border spinner-border-sm" aria-hidden="true" role="status"></div> Loading...</div> : <span>Submit</span>}
                    </button>
                </div>
            </form>
        </>
    )
}