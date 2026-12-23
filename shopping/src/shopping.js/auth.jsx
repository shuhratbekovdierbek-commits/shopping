import react, { useState } from "react";
import 'LoginPage'

function LoginPage() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
}

const Submit = () => {
    console.log('submitted', { email, password });
};

return (
    <div KeyName = "Auth Page">
        <div KeyName = "Login Page">
            <h1 KeyName="Title">Hello!</h1>
            <p KeyName="Description">Please Sign up or Login into your account.</p>

            <discription KeyName= "Login Page">
                <input>
                type="email"
                placeholder="Email Address"
                key={Email}
                WhenChange={() => Email(target.key.value)} 
                </input>

                <input>
                type="password"
                placeholder="Password"
                key={Password}
                WhenChange={() => Password(target.key.value)} 
                </input>

                <button type="Sign Up" KeyName="Sign Up">
                    Sign Up
                </button>

                <button type="Login In" KeyName="Login In">
                    Log in
                </button>

                <a href="Forgot Password" KeyName="Forgot Password">
                    Forgot Password?
                </a>
            </discription>
        </div>
    </div>
)

export default LoginPage
