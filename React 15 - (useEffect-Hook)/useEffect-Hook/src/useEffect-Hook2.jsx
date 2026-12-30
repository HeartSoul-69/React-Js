import { useEffect,useState } from "react";

function Effect_Hook2 () {
    const [width, setWidth] = useState(window.innerWidth);
    const [height, setHeight] = useState(window.innerHeight);

    function handleResize () {
        setHeight(window.innerHeight);
        setWidth(window.innerWidth);
    }

    useEffect(() => {
        window.addEventListener("resize", handleResize);
        console.log("Resize Activate")

        //Cleanup Code
        return () => {
        window.removeEventListener("resize" , handleResize);
        console.log("Rsize Deactivated")
        }
    },[])

    useEffect(() => {
        document.title = `Hook ki Game h : ${width} x ${height}` 
    }, [height,width])

    return(
        <>
            <div>
                <h2>Window Width : {width}</h2>
                <h2>Window Height : {height}</h2>
            </div>
        </>
    )
}

export default Effect_Hook2;