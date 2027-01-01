import Card from "@mui/material/Card";
import { CustomTitle } from "../../auth/components/CustomButtomComponent";
import { useEffect, useState } from "react";
import CardContent from "@mui/material/CardContent";

const more_products = [
  {
    item: 1,
    title: "Notebook",
    price: 20.00,
    category: "accessorie.",
    description: "Its a Notebook where you can write anything inside.",
  },
  {
    item: 2,
    title: "Backpack",
    price: 60.00,
    category: "accessorie.",
    description: "Its a backback where you can put stuff inside, and its water proof.",
  },
];

function ProductsPage() {
  const [products, setProducts] = useState(more_products);
  const [error, setError] = useState("");
  const [SelectProduct, setSelectProduct] = useState("");


  useEffect(() => {
    const fetchProducts = async () => {
      await fetch("https://fakestoreapi.com")
        .then((response) => response.json())
        .then((data) => setProducts([more_products, data]))
        .catch((err) => setError(err));
    };
    fetchProducts();
  }, []);


  console.log(products)
  return (
		<Card>
			<CustomTitle text={"Welcome to Products page"} background={"lightblue"} size={"21px"} p={"20px"}></CustomTitle>

            <CardContent>
                <CustomTitle>Products</CustomTitle>
                    <CardContent>
                        {products ?products.map(product=>(
                            <Card>
                                <CustomTitle text={product.title}></CustomTitle>
                            </Card>
                        )): ""}
                    </CardContent>

            </CardContent>
		</Card>
	);
}

	if (SelectProduct) {
		return (
			<Card>
				<CustomTitle text={SelectProduct.title} background={"lightgrey"} size={"20px"} border={"20px"}></CustomTitle>
				<CardContent>
					<p>Price:{SelectProduct.price}</p>
					<p>Category:{SelectProduct.category}</p>
					<p>description:{SelectProduct.description}</p>
          <p>title:{SelectProduct.title}</p>
					<button onClick={() => setSelectProduct()}>Go Back</button>
				</CardContent>
			</Card>
		);
	}   


export default ProductsPage;
