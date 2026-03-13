import { useState } from "react";
import Header from "./components/Header";
import "remixicon/fonts/remixicon.css";
import Navbar from "./components/Navbar";
import "./App.css";
import ProductDetails from "./components/ProductDetails";
import ReviewSection from "./components/ReviewSection";

const App = () => {
    const [reviews, setReviews] = useState([
        {
            key: "default-00",
            name: "John Doe",
            profileImgUrl: "./images/people/user.jpg",
            email: null,
            rating: 4,
            reviewTitle: "Comfort Meets Style: The Perfect Sofa!",
            review: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quidem excepturi id architecto numquam repudiandae expedita blanditiis vitae, consectetur labore vel aut, a accusamus optio molestiae nam eaque nobis quasi aliquam!",
            newsletterSubscribed: null,
            tnc: null,
        },
        {
            key: "default-01",
            name: "Jane Doe",
            profileImgUrl: "./images/people/user.jpg",
            email: null,
            rating: 5,
            reviewTitle: "Ideal for Family Gatherings",
            review: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto quo repellat quam qui! Fuga, est.",
            newsletterSubscribed: null,
            tnc: null,
        },
    ]);

    return (
        <div className="xl:container px-2 xl:px-5 mx-auto">
            <Header />
            <Navbar />
            <ProductDetails reviewCount={reviews.length} />
            <ReviewSection reviews={reviews} setReviews={setReviews} />
        </div>
    );
};

export default App;