import { Link } from "react-router-dom";

const Home = () => (
  <div className="container mt-4 text-center">
    <h1>Welcome to FlipClone</h1>
    <p>Shop products like Flipkart!</p>
    <Link className="btn btn-primary" to="/products">Shop Now</Link>
  </div>
);

export default Home;
