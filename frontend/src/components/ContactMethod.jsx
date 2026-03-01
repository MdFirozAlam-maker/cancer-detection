import PhoneImg from "../assets/phone.svg?react";

function ContactMethod({phone, name}) {
    return (
        <a href={`tel:${phone}`} target="_blank" className="flex flex-col items-center gap-2 group text-gray-600 p-4 border rounded-lg hover:shadow-lg transition">
            <div className="flex gap-3 text-2xl items-center">
               <PhoneImg className="w-6 h-6"/>
                <span>Phone</span>
            </div>
            <span className="text-gray-400 text-3xl transition group-hover:text-black text-center">
                {name}
            </span>
        </a>
    )
}

export default ContactMethod;