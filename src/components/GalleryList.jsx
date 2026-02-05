import GalleryItem from "./GalleryItem";
import globalData from "../data";
import "../index.css";
function GalleryList({ gallery, addDislike, addLike, deleteItem, setGallery }) {
  if (!Array.isArray(gallery)) {
    return <h1>Ma'lumotlar topilmadi!</h1>;
  }
  const reload = () => {
    setGallery(globalData);
  };

  if (!gallery.length) {
    return (
      <>
        <h1 className="title_info">
          Hozircha hech qanday rasmlar mavjud emas !
        </h1>
        <button className="reload" onClick={reload}>
          Qaytarish
        </button>
      </>
    );
  }
  return (
    <ul style={{ listStyle: "none", display: "flex", gap: "20px" }}>
      {gallery.map((item) => {
        return (
          <GalleryItem
            key={item.id}
            item={item}
            addLike={addLike}
            addDislike={addDislike}
            deleteItem={deleteItem}
          />
        );
      })}
    </ul>
  );
}

export default GalleryList;
