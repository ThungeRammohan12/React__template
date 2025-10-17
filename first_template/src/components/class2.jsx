import React from "react";
class Content extends React.Component{
    render(){
        return <div style={{
            display:"flex",
            flexDirection:"row",
            justifyContent:"center"
        }}>
            <div>
                <h3>NEW PRODUCT</h3>
                <h1>The Twist of Healthy Yogurt</h1>
                <p>This website template has been designed by freewebsitetemplates.com for you, for free. You can replace all this text with your own text.</p>
            </div>
            <div>
                <img src="https://sample-website-pi.vercel.app/images/yogurt.jpg" alt="" />
            </div>

        </div>
    }
}
export default Content;