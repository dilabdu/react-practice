import { useState } from "react";
import globalData from "./data";
import GalleryList from "./components/GalleryList";
import Title from "./components/Title";
import "./index.css";
function App() {
  // Button yaratish
  // let [counter, setCounter] = useState(0);

  // const increment = () => {
  //   console.log(counter);
  //   if (counter == 10) return;
  //   setCounter((prev) => {
  //     return prev + 1;
  //   });
  // };

  // const decrement = () => {
  //   if (counter == -10) return;
  //   setCounter((prev) => {
  //     return prev - 1;
  //   });
  // };

  const [gallery, setGallery] = useState(globalData);

  const addLike = (id) => {
    const updatedGallery = gallery.map((item) => {
      if (item.id == id) {
        return { ...item, like: item.like + 1 };
      } else {
        return item;
      }
    });
    setGallery(updatedGallery);
  };

  const addDislike = (id) => {
    const dislikeGallery = gallery.map((item) => {
      if (item.id == id) {
        return { ...item, dislike: item.dislike + 1 };
      } else {
        return item;
      }
    });
    setGallery(dislikeGallery);
  };

  const deleteItem = (id) => {
    setGallery((prev) => {
      return prev.filter((item) => item.id != id);
    });
  };

  return (
    <div>
      <Title text="My Gallery" />
      <h2 className="gallery_item">Gallery items: {gallery.length}</h2>
      <GalleryList
        gallery={gallery}
        addDislike={addDislike}
        addLike={addLike}
        deleteItem={deleteItem}
        setGallery={setGallery}
      />
    </div>
  );
}

export default App;
