import react, { useState } from "react";

function LoginPage() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();


const Submit = () => {
    console.log('submitted', { email, password });
};

return (
    <div >
      <h1>Auth Page </h1>
        <div>
            <h1> Login Page </h1>
            <h1 KeyName="Title">Hello!</h1>
            <p KeyName="Description">Please Sign up or Login into your account.</p>

            <discription KeyName= "Login Page">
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
export default LoginPage