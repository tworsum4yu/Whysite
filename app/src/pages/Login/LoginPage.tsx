import { useState } from "react";
import "../../css/LoginPage.css"
import { useNavigate } from "react-router";

function LoginPage() {

    const [credentials, setCredentials] = useState({username: "", password: ""});

    const navigate = useNavigate();

    const handleLogin = () => {
        navigate("/home");
    }

    return (
        <>
            <div className="loginpage">
                <div className="form">
                    <div>
                        <h1>Login</h1>
                        <p>Please enter your credentials below</p>
                    </div>
                    <label>Username</label>
                    <div className="InputBox">
                        <input 
                            value={credentials.username} 
                            onChange={ (e) => 
                                setCredentials({username: e.target.value, password: credentials.password})
                            } 
                            type="text" 
                            id="username" 
                            name="username"
                        />  
                    </div>
                    <label>Password</label>
                    <div className="InputBox">
                        <input 
                            value={credentials.password}
                            onChange={ (e) => 
                                setCredentials({username: credentials.username, password: e.target.value})
                            } 
                            type="text" 
                            id="password" 
                            name="password" 
                        />
                    </div>
                    <div className="Button">
                        <button onClick={() => navigate("/signup")}>Sign up</button>
                        <button onClick={handleLogin}>Submit</button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default LoginPage;