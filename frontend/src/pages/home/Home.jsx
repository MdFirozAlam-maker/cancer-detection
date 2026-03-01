import HomeChild from "../../components/HomeChild.jsx";
import Button from "../../components/Button.jsx";
import Heading1 from "../../components/headings/Heading1.jsx";
import {useNavigate} from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    return (
        <HomeChild className="flex flex-col gap-8 items-center justify-center text-center">
            <Heading1 text="Take your Cancer Detection Test Now!" className="animate-pulse" />
            <p className="text-lg md:text-xl max-w-2xl leading-relaxed">
                Cancer refers to the uncontrolled growth of abnormal cells in the body. <br /> Machine learning and neural networks can analyze medical images to identify suspicious patterns, aiding in early detection.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-5 items-center w-full">
                <Button text="Take a test" onClick={() => navigate("/take-a-test")} className="w-full sm:w-auto hover:scale-105 transform transition"/>
                <Button text="How it works?" filled={false} onClick={() => navigate("/how-it-works")} className="w-full sm:w-auto hover:scale-105 transform transition"/>
            </div>
        </HomeChild>
    )
}

export default Home;