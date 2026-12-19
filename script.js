

const root = document.getElementById("root");

const React = {
    createElement: function (tag, styles, children) {
        const element = document.createElement(tag);

        for (let style in styles) {
            element.style[style] = styles[style];
        }

        if (typeof children === 'object') {
            for (let item of children) {
                element.append(item);
            }
        } else {
            element.innerText = children;
        }

        return element;
    }
}

const ReactDOM = {
    render: function (root, children) {
        root.append(children);
    }
}


// const heading = document.createElement("h1");
// heading.textContent = "React";
// heading.style.color = "red";
// heading.style.fontSize = "25px";
// heading.style.fontFamily = "cursive";

// const heading2 = document.createElement("h2");
// heading2.textContent = "React Basic";
// heading2.style.color = "blue";
// heading2.style.fontSize = "20px";
// heading2.style.fontFamily = "cursive";


const heading = React.createElement('h1', { color: 'red', fontSize: "25px", fontFamily: 'cursive' }, "React");

const heading2 = React.createElement('h2', { color: 'green', fontSize: "20px", fontFamily: 'cursive' }, "React basic");

const li1 = React.createElement('li', {}, 'HTML');
const li2 = React.createElement('li', {}, 'CSS');
const li3 = React.createElement('li', {}, 'JavaScript');

const ul = React.createElement('ul', {}, [li1, li2, li3]);


ReactDOM.render(document.getElementById("root"), heading);
ReactDOM.render(document.getElementById("root"), heading2);
ReactDOM.render(document.getElementById("root"), ul);