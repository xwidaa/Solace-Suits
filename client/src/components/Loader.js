import React from "react";
import HashLoader from "react-spinners/BeatLoader";
function Loader() {
    let [loading, setloading] = useState(true);
    let [color, setColor] = useState("#ffffff");
    const override = css`
        display: "block",
        margin: "0 auto",
        borderColor: "red",
      `;
  return (
    <div style={{marginTop:'500px'}}>
        <div className="sweet-loading text-center">
            <BeatLoader color='#000' loading={loading} css='' size={80}  />

        </div>
    </div>
  );
}

export default Loader;