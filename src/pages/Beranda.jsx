import { Link } from "react-router-dom";

export default function Beranda() {
    return (
        <>
            <div className="row" style={{ paddingLeft: "10%", paddingRight: "10%", marginTop: "50px" }}>
                <h1 className="col-8">Selamat Datang</h1>
                <div className="col-4" style={{ display: "flex", justifyContent: "flex-end", gap: "15px", marginBottom: "30px" }}>
                    {/* <div>
                    <span style={{ fontSize: "14px", color: "#555555" }}>Already have an account?</span>
                </div> */}
                    <Link
                        to="/login"
                        style={{
                            display: "flex", alignItems: "center", justifyContent: "center",
                            width: "120px", height: "42px", borderRadius: "8px",
                            textDecoration: "none", fontWeight: "500", fontSize: "15px", letterSpacing: "0.5px",
                            backgroundColor: "#ffffff", color: "#333333",
                            border: "1px solid #e5e7eb", boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
                        }}
                    >
                        Log In
                    </Link>
                    {/* <div>
                    <span style={{ fontSize: "14px", color: "#555555" }}>Don't have an account?</span>
                </div> */}
                    <Link
                        to="/register"
                        style={{
                            display: "flex", alignItems: "center", justifyContent: "center",
                            width: "120px", height: "42px", borderRadius: "8px",
                            textDecoration: "none", fontWeight: "500", fontSize: "15px", letterSpacing: "0.5px",
                            backgroundColor: "#111827", color: "#ffffff",
                            boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)"
                        }}
                    >
                        Register
                    </Link>
                </div>
            </div>
        </>
    )
}