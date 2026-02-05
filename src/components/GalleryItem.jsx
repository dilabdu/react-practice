import { useState } from "react";
import "../index.css";
function GalleryItem({ item, addLike, addDislike, deleteItem }) {
  const [show, setShow] = useState(false);
  return (
    <li style={{ width: "100%" }}>
      <img className="img_item" src={item.imageURL} alt={item.title} />
      <h3 className="title">{item.title}</h3>
      <div>
        <p>
          <>
            {show ? (
              <>{item.description}</>
            ) : (
              <> {item.description.slice(0, 30)}...</>
            )}
          </>
          <button onClick={() => setShow(!show)} className="show-btn">
            {show ? "show less" : "show more"}
          </button>
        </p>
      </div>

      <div className="buttons-wrapper">
        <button className="btn" onClick={() => addLike(item.id)}>
          <b>{item.like}</b>👍
        </button>
        <button className="btn" onClick={() => addDislike(item.id)}>
          <b>{item.dislike}</b>👎
        </button>
        <button onClick={() => deleteItem(item.id)}>🗑️</button>
      </div>
    </li>
  );
}
export default GalleryItem;
