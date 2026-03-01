import Page from "../../components/Page.jsx";
import Heading1 from "../../components/headings/Heading1.jsx";
import HomeChild from "../../components/HomeChild.jsx";

function HowItWorks() {
    return (
        <HomeChild className="flex flex-col gap-6 items-center justify-center text-center px-8">
            <Heading1 text="How It Works" />
            <p className="text-lg">
                This application allows users to upload medical images which are then
                processed by a deep learning model running on a Flask backend. The
                model analyses the image and returns a prediction indicating the
                likelihood of cancer. Results are stored in a secure database and
                can be viewed or shared by the user.
            </p>
            <p className="text-lg">
                In practice you would replace the supplied example model with one trained
                on the specific cancer type you wish to detect. The frontend is
                completely independent of the model; it simply passes files and
                displays the response.
            </p>
            <p className="text-lg">
                Early detection is critical—this tool is intended as a demonstration
                and should not be used for clinical diagnosis.
            </p>
        </HomeChild>
    );
}

export default HowItWorks;
