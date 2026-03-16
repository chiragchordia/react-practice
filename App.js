{
  /* <div id="parent">
    <div id="child">
        <h1>child</h1>
    </div>
</div> */
}

const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", { id: "heading" }, "This is child"),
    React.createElement("h2", { id: "heading" }, "This is 2nd child"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", { id: "heading" }, "This is child"),
    React.createElement("h2", { id: "heading" }, "This is 2nd child"),
  ]),
]);

// const head = React.createElement("h1", { id: "heading" }, "Hello world");

// console.log(head);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
