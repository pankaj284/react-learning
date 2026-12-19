

const element = React.createElement('h1', {
    id: "heading", className: "headings", style: {
        backgroundColor: "aqua",
        fontFamily: "cursive",
        color: "blue"
    }
}, "Hello Pankaj Naik!");

// ReactDOM.render(element, document.getElementById("root"));

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(element);