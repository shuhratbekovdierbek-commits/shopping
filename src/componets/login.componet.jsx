import react, { useState } from "react";

function Login() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();


const Submit = () => {
    console.log('submitted', { email, password });
};

return (
    <div >
      <h1> </h1>
        <div>
            <h1></h1>
            <h1 ClassName="Title">Welcome!</h1>
            <p ClassName="Description">Sign in or Login in to get started!</p>

            <discription ClassName= "Login Page">
                <input
                type="email"
                placeholder="Email Address"
                onChange={() => setEmail(target.key.value)}  >
                </input>

                <input
                type="password"
                placeholder="Password"
                onChange={() => setPassword(target.key.value)}  >
                </input>

                <button type="Sign Up">
                    Sign Up
                </button>

                <button type="Login In" >
                    Log in
                </button>

                <a href="Forgot Password">
                    Forgot Password?
                </a>
            </discription>
        </div>
    </div>
)
}
export default Login