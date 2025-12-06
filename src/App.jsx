import './App.css'
import Button from "./components/Button.jsx";
import Product from "./components/Product.jsx";
import bag1 from "./assets/bag_1.png";
import bag2 from "./assets/bag_2.png";
import bag3 from "./assets/bag_3.png";
import bag4 from "./assets/bag_4.png";
import brand from "./assets/brand.png";
import our_story from "./assets/our_story.png";
import Tile from "./components/Tile.jsx";


function App() {
    return (
        <>
            <h1>Handbags & Purses</h1>
            <nav>
                <Button text="to the collection" disabled={false}/>
                <Button text="shop all bags" disabled={false}/>
                <Button text="pre-orders" disabled={true}/>
            </nav>
            <main>
                <Product label="Best seller" image={bag1} imageAlt="bag1" nameOfProduct="The handy bag"
                         price="400"></Product>
                <Product label="Best seller" image={bag2} imageAlt="bag2" nameOfProduct="The stylish bag"
                         price="250"></Product>
                <Product label="New collection" image={bag3} imageAlt="bag3" nameOfProduct="The simple bag"
                         price="300"></Product>
                <Product label="New collection" image={bag4} imageAlt="bag4" nameOfProduct="The trendy bag"
                         price="150"></Product>
            </main>
            <footer>
                <Tile title="The brand">
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aut consequuntur cum doloribus enim
                        error est ex id illo impedit, iusto libero maxime nihil possimus, praesentium, quasi quos
                        suscipit tempore velit?</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus at culpa delectus dignissimos
                        harum in, laboriosam, nisi placeat quis quo reprehenderit sunt tenetur.</p>
                </Tile>
                <Tile image={brand} imageAlt="brand"/>
                <Tile image={our_story} imageAlt="our_story"/>
                <Tile title="Our story">
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab ad cum dolor doloremque excepturi
                        hic iure laboriosam nihil, officiis optio perspiciatis provident quam quasi quidem quos suscipit
                        veniam. Ab atque, dicta dolor doloribus earum eligendi eveniet fugit iste labore necessitatibus
                        omnis praesentium, quod vel.
                    </p>
                </Tile>
            </footer>
        </>
    )
}

export default App
