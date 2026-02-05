import "../index.css";
function Title({ text }) {
  if (!text) {
    return <h1>Hech qanday Ma'ulomot uzatilmayapti! </h1>;
  }

  return <h1 className="title_text">{text}</h1>;
}

export default Title;
