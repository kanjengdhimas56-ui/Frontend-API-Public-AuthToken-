import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import axios from "axios";

export default function FormEditMovies() {
    const token = localStorage.getItem("token");
    //mendefinisikan nilai awal state
    const [isLoading, setIsLoading] = useState(false)
    const [ambatukan, setForm] = useState({
        title: "",
        year: "",
        categoryId: "" || null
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
        axios.post("http://kanjengdhimas.cloud:3000/api/movies", ambatukan, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })
            .then((res) => {
                alert("DATA BERHASIL DISIMPAN!")
                setForm({
                    title: "",
                    year: "",
                    categoryId: "" || null
                })
                console.log(res)
                setIsLoading(false)
            })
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
    useEffect(() => {
        setIsLoading(true);
        axios.get("http://kanjengdhimas.cloud:3000/api/categories/" + id, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })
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
                        <input type="text" name="title" onChange={hadleChange} value={ambatukan.title} className="form-control" id="floatingInputGroup1" placeholder="Title" required />
                        <label htmlFor="floatingInputGroup1">Title</label>
                    </div>
                    <div className="form-floating mb-3">
                        <input type="text" name="year" onChange={hadleChange} value={ambatukan.year} className="form-control" id="floatingInput" placeholder="Year" required />
                        <label htmlFor="floatingInput">Year</label>
                    </div>
                    <div className="form-floating mb-3">
                        <input type="text" name="categoryId" onChange={hadleChange} value={ambatukan.categoryId} className="form-control" id="floatingInput" placeholder="CategoryID" required />
                        <label htmlFor="floatingInput">Category ID</label>
                    </div>
                    <button type="submit" className="btn btn-primary col-12 mt-4">
                        {isLoading ? <div><div className="spinner-border spinner-border-sm" aria-hidden="true" role="status"></div> Loading...</div> : <span>Submit</span>}
                    </button>
                </div>
            </form>
        </>
    )
}