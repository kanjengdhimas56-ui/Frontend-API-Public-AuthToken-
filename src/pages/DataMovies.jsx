import { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";


export default function DataMovies() {
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState([]);
    const navigate = useNavigate();

    const getData = () => {
        setIsLoading(true)
        axios.get("http://kanjengdhimas.cloud:3000/api/movies")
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
        getData()
    }, [])
    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Yakin mau hapus?");
        if (confirmDelete) {
            setIsLoading(true);
            axios.delete("http://kanjengdhimas.cloud:3000/api/movies/" + id)
                .then((res) => {
                    alert("hapus data dengan id, " + id + " berhasil");
                    console.log(res)
                    getData();
                    setIsLoading(false);
                })
                .catch((err) => {
                    console.log(err);
                });
        }
    }
    const handleEdit = (id) => {
        setIsLoading(true);
        axios.get("http://kanjengdhimas.cloud:3000/api/movies/" + id)
            .then((response) => {
                navigate("/movies/edit/" + id);
            })
            .catch((err) => {
                alert("Gagal memuat data!");
                setIsLoading(false);
            });
    }
    useEffect(() => {
        setIsLoading(true);
        axios.get("http://kanjengdhimas.cloud:3000/api/movies")
            .then((response) => {
                console.log("response", response.data);
                setData(response.data);
                setIsLoading(false);
            })
            .catch((err) => {
                console.log(err);
            });
    }, [])
    return (
        <div className="card">
            <div className="m-4">
                <table className="table">
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Title</th>
                            <th scope="col">Year</th>
                            <th scope="col">Category ID</th>
                            <th scope="col">User ID</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ?
                            (<tr>
                                <td colSpan="5" align="center"><div className="spinner-border spinner-border-sm" aria-hidden="true" role="status"></div> <b style={{ color: "crimson" }}>Kamu nungguin ya...</b></td>
                            </tr>)
                            :
                            (data.map(x => (
                                <tr>
                                    <td>{x.id}</td>
                                    <td>{x.title}</td>
                                    <td>{x.year}</td>
                                    <td>{x.categoryId}</td>
                                    <td>{x.userId}</td>
                                    <td>
                                        <button className="btn btn-warning" onClick={() => handleEdit(x.id)}>Edit</button>
                                        <br />
                                        <button className="btn btn-danger" onClick={() => handleDelete(x.id)}>Delete</button>
                                    </td>
                                </tr>
                            )))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}