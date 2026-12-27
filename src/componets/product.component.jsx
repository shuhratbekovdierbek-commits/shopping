import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from '@mui/material/Button';
import Input from '@mui/material/Input';
import { CustomTitle } from "../components/CustomButtomComponent";
import { useState } from "react";

function Product() {
  const [text, setText] = useState();
  const [search, setSearch] = useState("");

  const itemName = "Notebook";
  const showItem = itemName.toBuy()

  return (
    <CustomTitle className="product page" size={"20px"} textColor={"blue"} background={'orange'}  p={'10px'} radius={"10px"}>
      <CardContent className="border-2 border-gray-500">
        <Input
          type="Notebook"
          placeholder="Notebook"
          key={setText}
          onChange={search[text.value]}
        />
        <Button type="button">
          Search
        </Button>
      </CardContent>

      {showItem}
      <Card className="product buying" size={"15px"} textColor={"orange"} background={'gray'}  p={'10px'} radius={"10px"}>
        <CustomTitle>Notebook</CustomTitle>
        <CardContent className="product price" size={"15px"} textColor={"green"}  p={'10px'} radius={"10px"}>$20.00</CardContent>
        <CustomTitle>A simple Notebook</CustomTitle>
        <Button
          type="button"
          className="buy"
          onClick={() => alert("Added to cart!")}
        > Buy Now
        </Button>
      </Card>
    </CustomTitle>
  );
}

export default Product;
