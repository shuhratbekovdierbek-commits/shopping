import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from '@mui/material/Button';
import Input from '@mui/material/Input';
import { CustomTitle } from "../components/CustomButtomComponent";
import { useState } from "react";

export function LoginPage() {

    const [username, setUsername] = useState()  
    const [password, setPassword] = useState()
    const [error, setError] = useState()

    async function authorizeuser(){

        const response = await fetch('https://fakestoreapi.com/auth/login', {
            method: "POST",
            headers: {
                "content-type":"application/json",
                "Accept":"application/json"
            },
            body: JSON.stringify({username, password})
        })

        if(!response.ok && response.status == 401) {
            setError("Username or password is wrong")
        }

        
        setError("")
        const data = await response.json()

        localStorage.setItem('shop_token', data?.token)
        
        
    }




	return (
		<Card className="h-screen flex flex-col items-center justify-center ">
			<CardContent className=" border-2 border-gray-500 ">
				<CardContent>
					<CustomTitle text="Login Page" size={"20px"} textColor={"blue"} background={'orange'}  p={'10px'} radius={"10px"}></CustomTitle>
				</CardContent>
				<CardContent className="flex flex-col items-start gap-2.5">
					<CustomTitle text="Enter you details please" size={"15px"} textColor={"orange"} background={'gray'}  p={'10px'} radius={"10px"}></CustomTitle>
					<Input onChange={(input)=>setUsername(input.target.value)} type="text" placeholder="username" />
					<Input onChange={(input)=>setPassword(input.target.value)} type="password" placeholder="password" />
					<Button onClick={()=>{authorizeuser()}} variant="contained"> Submit </Button>
                    {error ? <CustomTitle text={error} textColor={"red"}></CustomTitle>:""}
				</CardContent>
			</CardContent>
		</Card>
	);
}