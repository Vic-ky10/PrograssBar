import React from "react";

function Stylecard() {
  let styles = {
    backgroundColor: "lightgray",
    padding: "15px",
    borderRadius: "8px",
    color: "black",
  };

  return (
    <div style={styles}>
      <h1>StyleCard</h1>
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Itaque,
        deserunt consequuntur. Consequatur sequi perspiciatis dolor quidem velit
        quae mollitia enim voluptate assumenda quasi minus hic, architecto
        deserunt error voluptas sapiente!
      </p>
    </div>
  );
}

export default Stylecard;
