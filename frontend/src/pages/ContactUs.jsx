import HomeChild from "../components/HomeChild.jsx";
import Heading1 from "../components/headings/Heading1.jsx";
import ContactMethod from "../components/ContactMethod.jsx";

function ContactUs() {
    return (
        <HomeChild className="flex flex-col gap-8 items-center justify-center text-center px-8">
            <Heading1 text="Contact Us" />
            <p className="text-lg">
                If you have any questions or need assistance, feel free to reach out using
                one of the methods below. We're here to help!
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <ContactMethod phone="9958244537" name="Md Firoz Alam" />
                <ContactMethod phone="9958244537" name="Alternate" />
                <div className="p-4 border rounded-lg hover:shadow-lg transition flex flex-col items-center justify-center">
                    <div className="text-2xl font-semibold">Email</div>
                    <a href="mailto:ifirozalam0786@gmail.com" className="text-blue-600 underline break-all text-center">
                        ifirozalam0786@gmail.com
                    </a>
                </div>
            </div>
            <p className="mt-10 text-sm text-gray-500">
                We're available 24/7 - feel free to reach out anytime for support or inquiries.
            </p>
        </HomeChild>
    );
}

export default ContactUs;
