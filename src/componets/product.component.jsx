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
    <CustomTitle className="product page">
      <CardContent className="search bar">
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
      <Card className="product buying">
        <CustomTitle>Notebook</CustomTitle>
        <CardContent className="product price">$20.00</CardContent>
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
