
function EventLab() {

  function sayHello() {
    console.log("Hello!");
  }
const names = ["Brownies", "Rolls", "Cookies"];
  return (
    <div>
      <h1>Event Warm-up</h1>

      <button onClick={sayHello}>
        Say hello
      </button>
<button onClick={() => console.log("Added")}>
  Add
</button>

{names.map((name) => (
  <button key={name} onClick={() => console.log("Chosen:", name)}>
    {name}
  </button>
))}

    </div>
  );
}

export default EventLab;
