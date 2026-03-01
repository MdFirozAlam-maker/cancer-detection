function HomeChild({children, className}) {
    return (
        <div className={`px-6 sm:px-16 lg:px-64 py-6 grow min-h-screen flex flex-col ${className}`}>
            {children}
        </div>
    )
}

export default HomeChild;