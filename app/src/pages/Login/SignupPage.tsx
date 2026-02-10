import { useState } from "react";
import { useNavigate } from "react-router";
import "../../css/LoginPage.css"

function SignupPage () {

    const [credentials, setCredentials] = useState({username: "", password: "", email: ""});
    const [pCheck, setPCheck] = useState("");

    const [err, setErr] = useState(false);

    const navigate = useNavigate();

    const handleSignup = () => {
        if(pCheck != credentials.password) {
            setErr(true);
            setPCheck("");
            setCredentials({username: credentials.username, password: "", email: credentials.email});
        }
        else {
            navigate("/login");
        }
    }

    return (
        <>
            <div className="form">
                {err && (
                    <p id="pError" v-if={err == true}>Passwords don't match, try again</p>
                )}
                <div>
                    <h1>Sign Up</h1>
                    <p>Please enter your credentials below</p>
                </div>
                <label>Username</label>
                <div className="InputBox">
                    <input 
                        value={credentials.username} 
                        onChange={ (e) => 
                            setCredentials({username: e.target.value, password: credentials.password, email: credentials.email})
                        } 
                        type="text" 
                        id="username" 
                        name="username"
                    />  
                </div>
                <label>Email</label>
                <div className="InputBox">
                    <input 
                        value={credentials.email} 
                        onChange={ (e) => 
                            setCredentials({username: credentials.username, password: credentials.password, email: e.target.value})
                        } 
                        type="text" 
                        id="email" 
                        name="email"
                    />  
                </div>
                <label>Password</label>
                <div className="InputBox">
                    <input 
                        value={credentials.password}
                        onChange={ (e) => 
                            setCredentials({username: credentials.username, password: e.target.value, email: credentials.email})
                        } 
                        type="text" 
                        id="password" 
                        name="password" 
                    />
                </div>
                <label>Confirm Password</label>
                <div className="InputBox">
                    <input
                        value={pCheck}
                        onChange={ (e) => 
                            setPCheck(e.target.value)
                        } 
                        type="text" 
                    />
                </div>
                <div className="Button" id="submit">
                    <button onClick={handleSignup}>Confirm</button> 
                </div>
            </div>
        </>
    )

}

export default SignupPage;